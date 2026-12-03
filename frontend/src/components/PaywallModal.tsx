import { useState, useEffect } from 'react';
import { Lock, CheckCircle2, ShieldCheck, X, CreditCard, ArrowRight, Sparkles } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { analyticsService } from '@/services/analytics.service';
import {
  PAYWALL_PRICING_TIERS,
  type PaywallOptionType,
  type PaywallPricingTier,
} from '@/constants/pricingData';
import { useToast } from '@/contexts/ToastContext';
import PaymentResultModal, { type PaymentResultData } from '@/components/PaymentResultModal';

export type { PaywallOptionType };

interface PaywallModalProps {
  isOpen: boolean;
  onClose: () => void;
  examId: string;
  examName: string;
  companyName: string;
  userEmail?: string;
  onUnlocked: () => void;
}

export default function PaywallModal({
  isOpen,
  onClose,
  examId,
  examName,
  companyName,
  userEmail,
  onUnlocked,
}: PaywallModalProps) {
  const [selectedOption, setSelectedOption] = useState<PaywallOptionType>('MONTHLY');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [paymentResult, setPaymentResult] = useState<PaymentResultData | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    if (isOpen) {
      analyticsService.trackMilestone('paywall_viewed', { examId, companyName });
    }
  }, [isOpen, examId, companyName]);

  if (!isOpen) return null;

  const currentTier =
    PAYWALL_PRICING_TIERS.find((t) => t.id === selectedOption) || PAYWALL_PRICING_TIERS[1];

  const handleCheckout = async (option: PaywallOptionType) => {
    const email = userEmail?.trim();
    if (!email) {
      toast.error('Please log in with your email account first so your unlocked papers are permanently linked to your account.');
      window.location.href = '/login?redirectTo=' + encodeURIComponent(window.location.pathname);
      return;
    }

    setIsProcessing(true);
    analyticsService.trackMilestone('checkout_started', { examId, companyName, option, amountINR: PAYWALL_PRICING_TIERS.find((t) => t.id === option)?.amountINR });

    const tier = PAYWALL_PRICING_TIERS.find((t) => t.id === option) || PAYWALL_PRICING_TIERS[1];
    const amountINR = tier.amountINR;
    const itemType = tier.itemType;
    const description =
      option === 'SINGLE'
        ? `Single Paper: ${examName}`
        : tier.defaultDescription;

    try {
      // Get session token for secure server order creation [P1-04]
      const { data: sessionData } = await supabase.auth.getSession();
      const token = sessionData?.session?.access_token;
      const orderHeaders: Record<string, string> = { 'Content-Type': 'application/json' };
      if (token) orderHeaders['Authorization'] = `Bearer ${token}`;

      // 1. Create order on backend
      const res = await fetch('/api/create-order', {
        method: 'POST',
        headers: orderHeaders,
        body: JSON.stringify({
          amount: amountINR,
          itemType,
          examId: itemType === 'SINGLE_PAPER' ? examId : undefined,
          userEmail: email,
        }),
      });

      const orderData = await res.json();
      if (!res.ok) {
        const errorMsg = orderData.detail ? `${orderData.error || 'Failed to create order'} (${orderData.detail})` : (orderData.error || 'Failed to create order');
        throw new Error(errorMsg);
      }

      // 2. Open Razorpay checkout if key is configured
      const razorpayKey = import.meta.env.VITE_RAZORPAY_KEY_ID;
      if (razorpayKey && (window as any).Razorpay) {
        let paymentHandled = false;

        const options = {
          key: razorpayKey,
          amount: orderData.amount,
          currency: orderData.currency || 'INR',
          name: 'MockFolder',
          description,
          order_id: orderData.orderId,
          prefill: { email },
          modal: {
            confirm_close: true,
            ondismiss: () => {
              setIsProcessing(false);
              if (!paymentHandled) {
                paymentHandled = true;
                setPaymentResult({
                  status: 'failed',
                  planName: description,
                  amount: amountINR,
                  orderId: orderData.orderId,
                  userEmail: email,
                  errorMessage: 'Payment was cancelled before completion. No money was deducted from your account.',
                  onRetry: () => {
                    setPaymentResult(null);
                    handleCheckout(option);
                  },
                  onClose: () => setPaymentResult(null),
                });
              }
            },
          },
          handler: async (response: any) => {
            paymentHandled = true;
            // Apple-style immediate processing sheet
            setPaymentResult({
              status: 'processing',
              planName: description,
              amount: amountINR,
              orderId: response.razorpay_order_id,
              paymentId: response.razorpay_payment_id,
              userEmail: email,
              onClose: () => setPaymentResult(null),
            });

            // 3. Verify payment server-side with session JWT
            const { data: sessionData } = await supabase.auth.getSession();
            const token = sessionData?.session?.access_token;
            const headers: Record<string, string> = { 'Content-Type': 'application/json' };
            if (token) headers['Authorization'] = `Bearer ${token}`;

            const verifyRes = await fetch('/api/verify-payment', {
              method: 'POST',
              headers,
              body: JSON.stringify({
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_signature: response.razorpay_signature,
                userEmail: email,
                itemType,
                examId: itemType === 'SINGLE_PAPER' ? examId : undefined,
                amount: amountINR,
              }),
            });

            if (!verifyRes.ok) {
              const vd = await verifyRes.json().catch(() => ({}));
              setIsProcessing(false);
              setPaymentResult({
                status: 'failed',
                planName: description,
                amount: amountINR,
                orderId: response.razorpay_order_id,
                paymentId: response.razorpay_payment_id,
                userEmail: email,
                errorMessage: vd.error || 'Payment signature verification failed. Please contact support.',
                onRetry: () => {
                  setPaymentResult(null);
                  handleCheckout(option);
                },
                onClose: () => setPaymentResult(null),
              });
              return;
            }

            // 4. Verification successful on Supabase database
            setIsProcessing(false);
            setPaymentResult({
              status: 'success',
              planName: description,
              amount: amountINR,
              orderId: response.razorpay_order_id,
              paymentId: response.razorpay_payment_id,
              userEmail: email,
              onClose: () => {
                setPaymentResult(null);
                onUnlocked();
                onClose();
              },
            });
          },
        };
        const rzp = new (window as any).Razorpay(options);

        rzp.on('payment.failed', function (failureRes: any) {
          paymentHandled = true;
          setIsProcessing(false);
          setPaymentResult({
            status: 'failed',
            planName: description,
            amount: amountINR,
            orderId: orderData.orderId,
            paymentId: failureRes.error?.metadata?.payment_id,
            userEmail: email,
            errorMessage: failureRes.error?.description || 'Your payment was declined or cancelled. No funds were debited.',
            onRetry: () => {
              setPaymentResult(null);
              handleCheckout(option);
            },
            onClose: () => setPaymentResult(null),
          });
        });

        rzp.open();
      } else {
        // Dev/staging fallback — shown only when Razorpay key is NOT configured
        setPaymentResult({
          status: 'failed',
          planName: description,
          amount: amountINR,
          userEmail: email,
          errorMessage: `[Preview Mode] Order created: ${orderData.orderId}`,
          onClose: () => setPaymentResult(null),
        });
        setIsProcessing(false);
      }
    } catch (err: any) {
      setPaymentResult({
        status: 'failed',
        planName: description,
        amount: amountINR,
        userEmail: email,
        errorMessage: err.message || 'Payment initiation failed. Please try again.',
        onRetry: () => {
          setPaymentResult(null);
          handleCheckout(option);
        },
        onClose: () => setPaymentResult(null),
      });
      setIsProcessing(false);
    }
  };

  const getTierBorderClass = (tier: PaywallPricingTier, isSelected: boolean) => {
    if (!isSelected) {
      return 'bg-[#F8F9FA]/60 dark:bg-[#0C0C0C]/60 border-[#E9ECEF] dark:border-[#242424] hover:border-[#121417] dark:hover:border-[#444444]';
    }

    switch (tier.themeColor) {
      case 'emerald':
        return 'bg-[#FD4A32]/10 border-[#FD4A32] dark:border-[#FD4A32] shadow-sm ring-1 ring-[#FD4A32]/30';
      case 'purple':
        return 'bg-purple-500/10 border-purple-600 shadow-sm ring-1 ring-purple-500/30';
      case 'blue':
        return 'bg-blue-500/10 border-blue-600 shadow-sm ring-1 ring-blue-500/30';
      case 'amber':
        return 'bg-amber-500/10 border-amber-500 shadow-sm ring-1 ring-amber-500/30';
    }
  };

  const getTierCheckboxClass = (tier: PaywallPricingTier, isSelected: boolean) => {
    if (!isSelected) return 'border-[#868E96] dark:border-[#555555]';
    switch (tier.themeColor) {
      case 'emerald':
        return 'border-[#FD4A32] bg-[#FD4A32] dark:border-[#FD4A32] dark:bg-[#FD4A32] text-black';
      case 'purple':
        return 'border-purple-600 bg-purple-600 text-white';
      case 'blue':
        return 'border-blue-600 bg-blue-600 text-white';
      case 'amber':
        return 'border-amber-500 bg-amber-500 text-black';
    }
  };

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-xl bg-white dark:bg-[#141414] border border-[#E9ECEF] dark:border-[#242424] rounded-xl p-6 sm:p-8 shadow-2xl space-y-5 text-[#121417] dark:text-[#FFFFFF] max-h-[92vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-md text-[#868E96] dark:text-[#555555] hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Lock Security Badge */}
        <div className="space-y-2 text-center">
          <div className="w-12 h-12 rounded-md bg-[#FD4A32]/10 text-[#FD4A32] dark:bg-[#FD4A32]/10 dark:text-[#FD4A32] flex items-center justify-center mx-auto shadow-xs">
            <Lock className="w-6 h-6 animate-pulse" />
          </div>
          <span className="inline-block px-3 py-0.5 rounded-md bg-[#FD4A32]/10 border border-[#FD4A32]/20 text-[#FD4A32] dark:text-[#FD4A32] text-[10px] font-display font-bold uppercase tracking-wider">
            Premium Placement Drive Content
          </span>
          <h2 className="font-display text-2xl font-extrabold tracking-tight">
            Unlock Official Placement Papers
          </h2>
          <p className="text-xs text-[#868E96] dark:text-[#555555] max-w-md mx-auto">
            Access locked placement drive papers for{' '}
            <strong className="text-[#121417] dark:text-[#FFFFFF]">{companyName} – {examName}</strong>. Choose your pass duration:
          </p>
        </div>

        {/* Payment Success State */}
        {paymentSuccess ? (
          <div className="p-6 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-center space-y-3 animate-fadeIn">
            <CheckCircle2 className="w-12 h-12 text-[#FD4A32] dark:text-[#FD4A32] mx-auto animate-bounce" />
            <h3 className="font-extrabold text-base text-[#FD4A32] dark:text-[#FD4A32]">
              Payment Verified &amp; Unlocked!
            </h3>
            <p className="text-xs text-[#868E96] dark:text-[#555555]">
              Granting verified access to official placement paper archive...
            </p>
          </div>
        ) : (
          /* Purchasing Options Grid (Generated from pricingData constants) */
          <div className="space-y-3">
            {PAYWALL_PRICING_TIERS.map((tier) => {
              const isSelected = selectedOption === tier.id;
              const resolvedSubtitle =
                tier.id === 'SINGLE'
                  ? `Unlocks ALL tabs & sections for ${companyName} – ${examName}`
                  : tier.subtitle;

              return (
                <div
                  key={tier.id}
                  onClick={() => setSelectedOption(tier.id)}
                  className={`p-4 rounded-lg border transition-all cursor-pointer relative space-y-1 ${getTierBorderClass(
                    tier,
                    isSelected
                  )}`}
                >
                  {tier.badge && (
                    <div className="absolute -top-2.5 right-4 px-2.5 py-0.5 rounded-md bg-[#121417] dark:bg-white text-white dark:text-black text-[9px] font-display font-bold uppercase tracking-wider shadow-xs flex items-center gap-1">
                      <Sparkles className="w-3 h-3 text-amber-400" />
                      <span>{tier.badge}</span>
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <div
                        className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${getTierCheckboxClass(
                          tier,
                          isSelected
                        )}`}
                      >
                        {isSelected && <div className="w-1.5 h-1.5 rounded-full bg-current" />}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display font-bold text-sm text-[#121417] dark:text-[#FFFFFF] truncate">
                          {tier.title}
                        </h3>
                        <span className="text-[11px] text-[#868E96] dark:text-[#555555] font-sans block truncate">
                          {resolvedSubtitle}
                        </span>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="font-display font-extrabold text-lg text-[#121417] dark:text-[#FFFFFF]">
                        {tier.priceDisplay}
                      </span>
                      <span className="text-[10px] font-bold text-[#868E96] dark:text-[#555555] block font-display">
                        {tier.durationLabel}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}

            {/* Checkout Action Button */}
            <button
              disabled={isProcessing}
              onClick={() => handleCheckout(selectedOption)}
              className="w-full py-3.5 rounded-md text-xs font-display font-bold uppercase tracking-wider shadow-xs transition-all flex items-center justify-center gap-2 bg-[#FD4A32] dark:bg-[#FD4A32] hover:bg-[#E0351D] text-black mt-4 cursor-pointer disabled:opacity-50"
            >
              {isProcessing ? (
                <>
                  <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                  <span>Connecting Secure Checkout (UPI / Razorpay)...</span>
                </>
              ) : (
                <>
                  <CreditCard className="w-4 h-4" />
                  <span>
                    Pay {currentTier.priceDisplay} &amp; Unlock Instantly
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            {/* Security Guarantee Note */}
            <div className="flex items-center justify-center gap-2 text-[10px] font-semibold text-[#868E96] dark:text-[#555555] pt-1">
              <ShieldCheck className="w-3.5 h-3.5 text-[#FD4A32] dark:text-[#FD4A32]" />
              <span>256-bit Encrypted Checkout • Instant Document Access Guarantee</span>
            </div>
          </div>
        )}
      </div>

      {/* Apple-grade payment result popup */}
      {paymentResult && <PaymentResultModal {...paymentResult} />}
    </div>
  );
}
