import { useState, useEffect } from 'react';
import { Outlet, Link, useLocation, ScrollRestoration } from 'react-router';
import { useQueryClient } from '@tanstack/react-query';
import Sidebar from '@/components/Sidebar';
import FloatingGlassTokens from '@/components/FloatingGlassTokens';
import ConsentBanner from '@/components/ConsentBanner';
import { useAuth } from '@/contexts/AuthContext';
import { useTheme } from '@/contexts/ThemeContext';
import { ShieldCheck, Plus, Sun, Moon, LogIn, ArrowRight, Menu, X, LayoutDashboard, Building2, Mail } from 'lucide-react';

import LoadingScreen from '@/components/LoadingScreen';
import { dataStore } from '@/services/dataStore';

const PUBLIC_ROUTES = [
  '/',
  '/login',
  '/about',
  '/contact',
  '/pricing',
  '/privacy-policy',
  '/terms-and-conditions',
  '/refund-policy',
];

const PUBLIC_NAV_ITEMS = [
  { label: 'Home', path: '/', exact: true },
  { label: 'About', path: '/about' },
  { label: 'Companies', path: '/companies' },
  { label: 'OA Papers', path: '/questions' },
  { label: 'Jobs', path: '/jobs' },
  { label: 'Pricing', path: '/pricing' },
  { label: 'Contact', path: '/contact' },
];

export default function RootLayout() {
  const location = useLocation();
  const { user, role, isAdmin, isTpoAdmin, isAuthenticated, isLoading } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const queryClient = useQueryClient();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [mobilePubMenuOpen, setMobilePubMenuOpen] = useState(false);

  useEffect(() => {
    setMobilePubMenuOpen(false);
  }, [location.pathname]);

  // Instant Real-Time Data Synchronization Engine across all Tabs, Pages, and Roles
  useEffect(() => {
    dataStore.initRealtimeSync();

    let debounceTimer: ReturnType<typeof setTimeout> | null = null;
    const handleStoreUpdate = () => {
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        queryClient.invalidateQueries({ queryKey: ['live-companies'] });
        queryClient.invalidateQueries({ queryKey: ['live-all-exams'] });
        queryClient.invalidateQueries({ queryKey: ['live-exams'] });
        queryClient.invalidateQueries({ queryKey: ['live-experiences'] });
        queryClient.invalidateQueries({ queryKey: ['live-questions'] });
        queryClient.invalidateQueries({ queryKey: ['live-resources'] });
        queryClient.invalidateQueries({ queryKey: ['company'] });
        queryClient.invalidateQueries({ queryKey: ['admin-stats'] });
      }, 250);
    };

    window.addEventListener('prepunite_datastore_updated', handleStoreUpdate);

    return () => {
      if (debounceTimer) clearTimeout(debounceTimer);
      window.removeEventListener('prepunite_datastore_updated', handleStoreUpdate);
      dataStore.destroyRealtimeSync();
    };
  }, [queryClient]);

  const currentPath = location.pathname.replace(/\/+$/, '') || '/';
  const isPublicRoute = PUBLIC_ROUTES.includes(currentPath);

  // While checking Supabase session, render the animated orange light logo loading screen
  if (isLoading) {
    return <LoadingScreen fullScreen size="md" />;
  }

  if (isPublicRoute) {
    return (
      <div className="min-h-screen bg-white dark:bg-[#000000] text-[#121417] dark:text-[#FFFFFF] flex flex-col font-sans selection:bg-[#FD4A32] selection:text-white transition-colors">
        <ScrollRestoration />
        <ConsentBanner />

        {/* ── PREMIUM PUBLIC NAVBAR ── */}
        <header className="pub-nav">
          <div className="pub-nav-inner">
            {/* Brand */}
            <Link to="/" className="pub-nav-brand">
              <img
                src="/favicon.svg"
                alt="MockFolder Logo"
                width={32}
                height={32}
                className="pub-nav-logo-img w-8 h-8 rounded-full object-contain shrink-0"
              />
              <div className="pub-nav-brand-text">
                <span className="pub-nav-brand-name">
                  Mock<span>folder</span>
                </span>
                <span className="pub-nav-brand-sub">Placement Intelligence Operating System</span>
              </div>
            </Link>

            {/* Nav Links */}
            <nav className="pub-nav-links">
              {PUBLIC_NAV_ITEMS.map((item) => {
                const isActive = item.exact
                  ? currentPath === item.path
                  : currentPath === item.path || currentPath.startsWith(item.path + '/');
                return (
                  <Link
                    key={item.label}
                    to={item.path}
                    className={`pub-nav-link ${isActive ? 'active' : ''}`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right actions */}
            <div className="pub-nav-right">
              <button
                type="button"
                onClick={toggleTheme}
                className="pub-nav-theme-btn"
                title="Toggle Theme"
              >
                {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
              </button>

              {isAuthenticated && user ? (
                <Link
                  to={(role === 'TPO_ADMIN' || isTpoAdmin) && !isAdmin ? "/tpo" : "/dashboard"}
                  className="pub-nav-cta"
                >
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  <span>{(role === 'TPO_ADMIN' || isTpoAdmin) && !isAdmin ? "TPO Dashboard" : "Dashboard"}</span>
                  <ArrowRight className="w-3 h-3" />
                </Link>
              ) : (
                <Link to="/login" className="pub-nav-cta">
                  <LogIn className="w-3.5 h-3.5" />
                  <span>Sign In</span>
                </Link>
              )}

              <button
                type="button"
                onClick={() => setMobilePubMenuOpen((v) => !v)}
                className="pub-nav-mobile-btn md:hidden"
                aria-label={mobilePubMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={mobilePubMenuOpen}
              >
                {mobilePubMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {mobilePubMenuOpen && (
            <nav className="pub-nav-mobile-drawer md:hidden" aria-label="Mobile Navigation">
              <div className="pub-nav-mobile-grid">
                {PUBLIC_NAV_ITEMS.map((item) => {
                  const isActive = item.exact
                    ? currentPath === item.path
                    : currentPath === item.path || currentPath.startsWith(item.path + '/');
                  return (
                    <Link
                      key={item.label}
                      to={item.path}
                      onClick={() => setMobilePubMenuOpen(false)}
                      className={`pub-nav-mobile-link ${isActive ? 'active' : ''}`}
                    >
                      {item.label}
                    </Link>
                  );
                })}
                <Link
                  to="/technical"
                  onClick={() => setMobilePubMenuOpen(false)}
                  className="pub-nav-mobile-link"
                >
                  Coding &amp; DSA
                </Link>
                <Link
                  to="/student/exams"
                  onClick={() => setMobilePubMenuOpen(false)}
                  className="pub-nav-mobile-link"
                >
                  Mock Exams
                </Link>
                <Link
                  to="/aptitude/arithmetic-aptitude"
                  onClick={() => setMobilePubMenuOpen(false)}
                  className="pub-nav-mobile-link"
                >
                  Aptitude Practice
                </Link>
                <Link
                  to="/interview-prep"
                  onClick={() => setMobilePubMenuOpen(false)}
                  className="pub-nav-mobile-link"
                >
                  Interview Prep
                </Link>
              </div>
            </nav>
          )}
        </header>

        {/* PUBLIC CONTENT AREA — no padding for home page full bleed */}
        <main className="flex-1 w-full">
          <Outlet />
        </main>

        {/* ── PREMIUM DARK FOOTER ── */}
        <footer className="pub-footer">
          {/* 3D Floating Glass Tokens & Code Particles (Raycast / Figma Style) */}
          <div className="opacity-45 pointer-events-none">
            <FloatingGlassTokens />
          </div>

          <div className="pub-footer-inner">
            {/* Brand column */}
            <div className="pub-footer-brand">
              <Link to="/" className="pub-footer-logo">
                <img
                src="/favicon.svg"
                alt="MockFolder Logo"
                width={28}
                height={28}
                className="pub-footer-logo-img w-7 h-7 rounded-full object-contain shrink-0"
              />
                <span className="pub-footer-logo-name">Mock<span>folder</span></span>
              </Link>
              <p className="pub-footer-tagline">
                India's placement intelligence platform for engineering students preparing for top campus recruiters.
              </p>
              <div className="pub-footer-social">
                <a href="https://instagram.com/mockfolder" target="_blank" rel="noopener noreferrer" className="pub-footer-social-btn" title="Follow @mockfolder on Instagram" aria-label="Follow @mockfolder on Instagram">
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
                <a href="mailto:mockfolder@gmail.com" className="pub-footer-social-btn" title="Email MockFolder Support" aria-label="Email MockFolder Support">
                  <Mail className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Platform links */}
            <div className="pub-footer-col">
              <div className="pub-footer-col-title">Platform</div>
              <div className="pub-footer-col-links">
                <Link to="/companies" className="pub-footer-col-link">Company Blueprints</Link>
                <Link to="/questions" className="pub-footer-col-link">OA Exam Papers</Link>
                <Link to="/student/exams" className="pub-footer-col-link">Proctored Mock Exams</Link>
                <Link to="/technical" className="pub-footer-col-link">Coding &amp; DSA Hub</Link>
                <Link to="/aptitude/arithmetic-aptitude" className="pub-footer-col-link">Aptitude Practice</Link>
                <Link to="/interview-prep" className="pub-footer-col-link">Interview Prep</Link>
                <Link to="/jobs" className="pub-footer-col-link">Fresher Jobs</Link>
                <Link to="/experiences" className="pub-footer-col-link">Interview Experiences</Link>
              </div>
            </div>

            {/* Company links */}
            <div className="pub-footer-col">
              <div className="pub-footer-col-title">Company</div>
              <div className="pub-footer-col-links">
                <Link to="/pricing" className="pub-footer-col-link">Pricing &amp; Plans</Link>
                <Link to="/about" className="pub-footer-col-link">About Us</Link>
                <Link to="/contact" className="pub-footer-col-link">Campus / TPO Onboarding</Link>
                <Link to="/contact" className="pub-footer-col-link">Contact Support</Link>
                <Link to="/login" className="pub-footer-col-link">Sign In</Link>
              </div>
            </div>

            {/* Legal links */}
            <div className="pub-footer-col">
              <div className="pub-footer-col-title">Legal</div>
              <div className="pub-footer-col-links">
                <Link to="/privacy-policy" className="pub-footer-col-link">Privacy Policy</Link>
                <Link to="/terms-and-conditions" className="pub-footer-col-link">Terms & Conditions</Link>
                <Link to="/refund-policy" className="pub-footer-col-link">Refund Policy</Link>
              </div>
            </div>
          </div>

          {/* DPDP Act 2023 — Grievance Officer notice (Section 13) */}
          <div className="pub-footer-inner border-t border-[#E9ECEF] dark:border-[#17181F] pt-4 mt-2">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 w-full">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 text-[#FD4A32] shrink-0" />
                <div>
                  <p className="text-[10px] font-display font-bold text-[#121417] dark:text-white uppercase tracking-wider">
                    Grievance Officer — DPDP Act, 2023 (Section 13)
                  </p>
                  <p className="text-[10px] text-[#495057] dark:text-[#A1A1AA] font-sans">
                    For data access, correction, erasure, or privacy complaints — response within 7 working days
                  </p>
                </div>
              </div>
              <a
                href="mailto:mockfolder@gmail.com"
                className="shrink-0 text-[10px] font-bold text-[#FD4A32] hover:text-[#e03e28] underline transition-colors"
              >
                mockfolder@gmail.com
              </a>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="pub-footer-bottom">
            <p className="pub-footer-copy">© 2026 MockFolder · Placement Intelligence Operating System</p>
            <div className="pub-footer-legal">
              <Link to="/privacy-policy">Privacy Policy</Link>
              <Link to="/terms-and-conditions">Terms of Service</Link>
              <Link to="/refund-policy">Refund Policy</Link>
            </div>
          </div>
        </footer>
      </div>
    );
  }

  // INTERNAL APP WORKSPACE LAYOUT (WITH RESPONSIVE SIDEBAR)
  return (
    <div className="min-h-screen bg-white dark:bg-[#000000] text-[#121417] dark:text-[#FFFFFF] flex flex-col md:flex-row font-sans selection:bg-[#FD4A32] selection:text-white transition-colors">
      <ScrollRestoration />
      <ConsentBanner />
      {/* Mobile Workspace Top Header Bar (< md) */}
      <div className="md:hidden flex items-center justify-between px-4 py-3 border-b border-[#E9ECEF] dark:border-[#17181F] bg-[#F8F9FA] dark:bg-[#08080B] sticky top-0 z-30">
        <button
          onClick={() => setSidebarOpen(true)}
          className="p-1.5 -ml-1.5 rounded-md hover:bg-black/5 dark:hover:bg-white/5 text-[#121417] dark:text-white cursor-pointer"
          title="Open Navigation"
        >
          <Menu className="w-5 h-5" />
        </button>
        <Link to="/" className="flex items-center gap-2">
          <img src="/favicon.svg" alt="MockFolder Logo" className="w-6 h-6 rounded-full" />
          <span className="font-display font-extrabold text-sm tracking-tight text-[#121417] dark:text-white">
            Mock<span className="text-[#FD4A32]">Folder</span>
          </span>
        </Link>
        <button
          type="button"
          onClick={toggleTheme}
          className="p-1.5 text-[#868E96] dark:text-[#555555] hover:text-[#121417] dark:hover:text-white rounded-md cursor-pointer"
          title="Toggle Theme"
        >
          {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>

      {/* Workspace Sidebar (Desktop persistent, Mobile drawer) */}
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {/* Main Workspace Content Area */}
      <div className="flex-1 flex flex-col min-w-0 bg-white dark:bg-[#000000]">
        {/* Top Admin Header Bar when Admin is Logged In */}
        {isAdmin && (
          <div className="bg-[#121417] dark:bg-[#08080B] text-white py-2 px-6 border-b border-[#242424] dark:border-[#17181F] text-xs font-semibold flex items-center justify-between gap-4 shadow-sm sticky top-0 z-30">
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span className="font-display font-bold uppercase tracking-wider text-[10px]">
                Admin Console Active — {user?.email}
              </span>
            </div>

            <div className="flex items-center gap-3 text-xs">
              <Link to="/admin" className="hover:text-emerald-300 font-display font-bold flex items-center gap-1">
                <Plus className="w-3.5 h-3.5" /> Dashboard
              </Link>
              <Link to="/admin/colleges" className="hover:text-emerald-300 font-display font-bold flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5 text-orange-400" /> Colleges &amp; TPOs
              </Link>
              <Link to="/admin/bulk-import" className="hover:text-emerald-300 font-display font-bold flex items-center gap-1">
                <Plus className="w-3.5 h-3.5" /> Bulk Import
              </Link>
            </div>
          </div>
        )}

        {/* Top TPO Header Bar when TPO Coordinator is Logged In */}
        {(role === 'TPO_ADMIN' || isTpoAdmin) && !isAdmin && (
          <div className="bg-[#18120c] dark:bg-[#120d08] text-amber-200 py-2 px-6 border-b border-amber-500/30 text-xs font-semibold flex items-center justify-between gap-4 shadow-sm sticky top-0 z-30">
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-[#FD4A32]" />
              <span className="font-display font-bold uppercase tracking-wider text-[10px]">
                TPO Coordinator Active — {user?.collegeName || 'Institutional Campus'} ({user?.email})
              </span>
            </div>

            <div className="flex items-center gap-3 text-xs">
              <Link
                to="/tpo"
                className="px-3 py-1 rounded bg-[#FD4A32] hover:bg-[#e03e28] text-white text-[10px] font-display font-extrabold uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-xs"
              >
                <span>Launch TPO Portal</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
          </div>
        )}

        <main className="flex-1 p-4 sm:p-6 lg:p-8 w-full min-w-0">
          <Outlet />
        </main>
        
        <footer className="border-t border-[#E9ECEF] dark:border-[#17181F] bg-[#F8F9FA] dark:bg-[#08080B] py-4 px-8 text-xs text-[#868E96] dark:text-[#555555] flex flex-col sm:flex-row items-center justify-between gap-4 transition-colors">
          <p>© 2026 MockFolder · Placement Intelligence Operating System.</p>
          <div className="flex flex-wrap items-center gap-4 font-semibold text-[#495057] dark:text-[#999999]">
            <Link to="/about" className="hover:text-[#FD4A32] dark:hover:text-[#FD4A32]">About Us</Link>
            <Link to="/contact" className="hover:text-[#FD4A32] dark:hover:text-[#FD4A32]">Contact Us</Link>
            <Link to="/pricing" className="hover:text-[#FD4A32] dark:hover:text-[#FD4A32]">Pricing</Link>
            <Link to="/privacy-policy" className="hover:text-[#FD4A32] dark:hover:text-[#FD4A32]">Privacy Policy</Link>
            <Link to="/terms-and-conditions" className="hover:text-[#FD4A32] dark:hover:text-[#FD4A32]">Terms & Conditions</Link>
            <Link to="/refund-policy" className="hover:text-[#FD4A32] dark:hover:text-[#FD4A32]">Refund Policy</Link>
          </div>
        </footer>
      </div>
    </div>
  );
}

