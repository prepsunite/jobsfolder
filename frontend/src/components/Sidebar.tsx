import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { useAuth, isSuperAdminEmail } from '@/contexts/AuthContext';
import { supabase } from '@/lib/supabase';
import { tpoService } from '@/services/tpo.service';
import {
  Building2,
  BookOpen,
  Layers,
  ShieldCheck,
  User,
  LogOut,
  ChevronRight,
  ChevronDown,
  Calculator,
  BarChart3,
  Brain,
  MessageSquare,
  Compass,
  KeyRound,
  Zap,
  Info,
  Mail,
  GitMerge,
  Terminal,
  X,
  LayoutDashboard,
  Users,
  FileText,
  Settings,
  GraduationCap,
  MessageSquareQuote,
  Code2,
  Cpu,
  HelpCircle,
  Briefcase,
  Flame,
  Database,
  PanelLeftClose,
  PanelLeftOpen,
  Sparkles,
  CreditCard,
} from 'lucide-react';

function getInitials(name?: string | null, email?: string | null): string {
  if (name && name.trim()) {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.trim().slice(0, 2).toUpperCase();
  }
  if (email && email.trim()) {
    return email.trim().slice(0, 2).toUpperCase();
  }
  return 'U';
}

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
  collegeName?: string;
  collegeCode?: string;
}

export default function Sidebar({ isOpen = false, onClose, collegeName, collegeCode }: SidebarProps) {
  const location = useLocation();
  const { user, role, isTpoAdmin, logout } = useAuth();
  const isAdmin = isSuperAdminEmail(user?.email);
  const isTpoRoute = location.pathname.startsWith('/tpo');
  const isTpo = (role === 'TPO_ADMIN' || isTpoAdmin) || (isAdmin && isTpoRoute);

  const displayCollegeName = collegeName || (collegeCode ? `${collegeCode}` : '') || user?.collegeName || 'Institutional';

  // Desktop Collapsible State (persisted in localStorage)
  const [isCollapsed, setIsCollapsed] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('prepunite_sidebar_collapsed') === 'true';
    }
    return false;
  });

  const toggleCollapsed = () => {
    setIsCollapsed(prev => {
      const next = !prev;
      if (typeof window !== 'undefined') {
        localStorage.setItem('prepunite_sidebar_collapsed', String(next));
      }
      return next;
    });
  };

  // Keyboard shortcut Ctrl+[ to toggle sidebar collapse
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === '[') {
        e.preventDefault();
        toggleCollapsed();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const [isAptitudeExpanded, setIsAptitudeExpanded] = useState(() => location.pathname.startsWith('/aptitude'));
  const [isTechnicalExpanded, setIsTechnicalExpanded] = useState(() => location.pathname.startsWith('/technical'));
  const [isInterviewExpanded, setIsInterviewExpanded] = useState(() => location.pathname.startsWith('/interview-prep'));

  // ChatGPT-style Bottom Profile Menu State
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent | TouchEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setIsProfileMenuOpen(false);
      }
    };
    if (isProfileMenuOpen) {
      document.addEventListener('mousedown', handleOutsideClick);
      document.addEventListener('touchstart', handleOutsideClick);
    }
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
    };
  }, [isProfileMenuOpen]);

  // Close profile menu when navigating
  useEffect(() => {
    setIsProfileMenuOpen(false);
  }, [location.pathname]);

  // Live Subscription & Pass Info for User Subtitle
  const { data: subData } = useQuery({
    queryKey: ['profile-user-subscription', user?.email, user?.collegeId],
    queryFn: async () => {
      if (!user?.email) return { isPro: false, planName: 'Free' };
      const cleanEmail = user.email.trim().toLowerCase();
      try {
        const liveInfo = await tpoService.verifyStudentEntitlementLive(cleanEmail);
        if (liveInfo?.isEntitled) {
          return {
            isPro: true,
            planName: liveInfo.collegeName ? 'Campus Pro' : 'Campus Pro Pass',
          };
        }
        const { data } = await supabase
          .from('user_subscriptions')
          .select('*')
          .eq('user_email', cleanEmail)
          .eq('status', 'ACTIVE')
          .gt('expires_at', new Date().toISOString())
          .not('payment_id', 'ilike', 'B2B_CAMPUS_%')
          .order('expires_at', { ascending: false })
          .limit(1)
          .maybeSingle();

        if (data) {
          return { isPro: true, planName: data.plan_name || 'Pro Pass' };
        }
      } catch {}
      return { isPro: false, planName: 'Free' };
    },
    enabled: !!user?.email,
    staleTime: 5 * 60 * 1000,
  });

  const planSubtitle = isAdmin
    ? 'Administrator'
    : (role === 'TPO_ADMIN' || isTpoAdmin)
    ? user?.collegeName ? `${user.collegeName} (TPO)` : 'TPO Coordinator'
    : subData?.isPro
    ? (subData.planName || 'Pro Pass')
    : 'Free';

  // Automatically expand corresponding category when route changes
  useEffect(() => {
    if (location.pathname.startsWith('/aptitude')) setIsAptitudeExpanded(true);
    if (location.pathname.startsWith('/technical')) setIsTechnicalExpanded(true);
    if (location.pathname.startsWith('/interview-prep')) setIsInterviewExpanded(true);
  }, [location.pathname]);

  // TPO Institutional Modules (Strictly for College Placement Officers)
  const tpoNavLinks = [
    { name: 'Dashboard Overview', href: '/tpo', icon: LayoutDashboard, exact: true },
    { name: 'Students & Batches', href: '/tpo/students', icon: Users },
    { name: 'Mock Exams (CRT)', href: '/tpo/exams', icon: FileText },
    { name: 'Placement Analytics', href: '/tpo/analytics', icon: BarChart3 },
    { name: 'College Settings', href: '/tpo/settings', icon: Settings },
  ];

  // Consumer Student Navigation (Pricing & Passes now lives in the ChatGPT-style Profile Menu)
  const navLinks = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Mock Exams', href: '/student/exams', icon: GraduationCap, badge: isAdmin ? 'STUDIO' : 'CRT' },
    { name: 'Companies & Exams', href: '/companies', icon: Building2 },
    { name: 'Exam Papers', href: '/questions', icon: BookOpen },
    { name: 'Experiences', href: '/experiences', icon: Layers },
    { name: 'Jobs & Internships', href: '/jobs', icon: Briefcase },
  ];

  const aptitudeCategories = [
    { name: 'Arithmetic Aptitude', slug: 'arithmetic-aptitude', icon: Calculator },
    { name: 'Data Interpretation', slug: 'data-interpretation', icon: BarChart3 },
    { name: 'Logical Reasoning', slug: 'logical-reasoning', icon: Brain },
    { name: 'Verbal Reasoning', slug: 'verbal-reasoning', icon: GitMerge },
    { name: 'Verbal Ability', slug: 'verbal-ability', icon: MessageSquare },
    { name: 'Nonverbal Reasoning', slug: 'nonverbal-reasoning', icon: Compass },
    // Temporarily hidden from navigation until questions are seeded (see docs/future.md)
    // { name: 'Technical Aptitude', slug: 'technical-aptitude', icon: Terminal },
  ];

  const technicalTracks = [
    { name: 'Programming 150', href: '/technical?track=programming-150', track: 'programming-150', icon: Code2, badge: '150' },
    { name: 'Campus DSA Roadmap', href: '/technical?track=campus-dsa', track: 'campus-dsa', icon: Flame, badge: 'LeetCode' },
    { name: 'SQL Query Lab', href: '/technical?track=sql', track: 'sql', icon: Database, badge: 'SQL' },
    { name: 'Technical MCQs', href: '/technical?track=mcqs', track: 'mcqs', icon: HelpCircle, badge: 'OA' },
  ];

  const interviewCategories = [
    { name: 'Core CS Subjects', href: '/interview-prep?category=core-cs', category: 'core-cs', icon: Cpu, badge: 'High-Yield' },
    { name: 'HR & Behavioral', href: '/interview-prep?category=hr', category: 'hr', icon: Briefcase, badge: 'STAR' },
    { name: 'Project Defense', href: '/interview-prep?category=project', category: 'project', icon: ShieldCheck, badge: 'Viva' },
  ];

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-black/60 backdrop-blur-xs z-40 md:hidden animate-fadeIn"
          aria-hidden="true"
        />
      )}

      {/* Main Sidebar */}
      <aside
        className={`bg-white dark:bg-[#08080B] border-r border-slate-300 dark:border-[#17181F] shadow-2xs flex flex-col justify-between h-screen fixed md:sticky top-0 left-0 shrink-0 z-50 md:z-40 transition-all duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        } ${
          isCollapsed ? 'w-64 md:w-16' : 'w-64 md:w-64'
        }`}
      >
        {/* Top Header & Brand */}
        <div className={`overflow-y-auto custom-scrollbar flex-1 overflow-x-hidden ${isCollapsed ? 'p-2 space-y-3' : 'p-4 space-y-4'}`}>
          {/* Brand Logo with Mobile Close Button & Desktop Collapse Toggle */}
          {isCollapsed ? (
            <div className="flex flex-col items-center gap-2 pt-1 pb-1">
              <Link
                to={isTpo ? "/tpo" : "/"}
                onClick={onClose}
                className="p-1 rounded-full hover:scale-105 transition-transform"
                title="MockFolder Home"
              >
                <img
                  src="/favicon.svg"
                  alt="MockFolder Logo"
                  className="w-8 h-8 rounded-full object-contain shrink-0"
                />
              </Link>
              <button
                type="button"
                onClick={toggleCollapsed}
                className="hidden md:flex items-center justify-center p-1.5 rounded-lg text-[#868E96] dark:text-[#555555] hover:text-[#121417] dark:hover:text-white hover:bg-black/5 dark:hover:bg-[#13141A] transition-colors cursor-pointer"
                title="Expand Sidebar (Ctrl+[)"
                aria-label="Expand Sidebar"
              >
                <PanelLeftOpen className="w-4 h-4 text-[#FD4A32]" />
              </button>
            </div>
          ) : (
            <div className="flex items-center justify-between">
              <Link to={isTpo ? "/tpo" : "/"} onClick={onClose} className="flex items-center gap-2.5 group">
                <img
                  src="/favicon.svg"
                  alt="MockFolder Logo"
                  className="w-8 h-8 rounded-full object-contain shrink-0 transition-transform group-hover:scale-105"
                />
                <div className="flex flex-col">
                  <span className="font-display font-extrabold text-base tracking-tight text-[#121417] dark:text-[#FFFFFF]">
                    Mock<span className="text-[#FD4A32]">Folder</span>
                  </span>
                  <span className="text-[8px] font-bold text-[#868E96] dark:text-[#555555] uppercase tracking-wider">
                    {isAdmin
                      ? (isTpoRoute ? `${displayCollegeName} CRT` : 'Admin Portal')
                      : (role === 'TPO_ADMIN' || isTpoAdmin)
                      ? `${displayCollegeName} CRT`
                      : role === 'USER'
                      ? 'Student Workspace'
                      : 'Guest Mode'}
                  </span>
                </div>
              </Link>

              <div className="flex items-center gap-1">
                {/* Desktop Collapse Button */}
                <button
                  type="button"
                  onClick={toggleCollapsed}
                  className="hidden md:flex items-center justify-center p-1.5 rounded-md text-[#868E96] dark:text-[#555555] hover:text-[#121417] dark:hover:text-white hover:bg-black/5 dark:hover:bg-[#13141A] transition-colors cursor-pointer"
                  title="Collapse Sidebar (Ctrl+[)"
                  aria-label="Collapse Sidebar"
                >
                  <PanelLeftClose className="w-4 h-4" />
                </button>

                {/* Mobile close button */}
                <button
                  onClick={onClose}
                  className="p-1.5 rounded-md text-[#868E96] dark:text-[#555555] hover:bg-black/5 dark:hover:bg-[#13141A] md:hidden cursor-pointer"
                  title="Close Navigation"
                  aria-label="Close Navigation"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
          )}

          {/* Status Indicator */}
          {isCollapsed ? (
            <div
              className="flex items-center justify-center py-1"
              title={
                isAdmin
                  ? (isTpoRoute ? 'TPO Portal (Admin View)' : 'Admin Active')
                  : (role === 'TPO_ADMIN' || isTpoAdmin)
                  ? 'TPO Coordinator'
                  : role === 'USER'
                  ? 'Student Mode'
                  : 'Guest Preview'
              }
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  isAdmin
                    ? 'bg-purple-500 animate-pulse'
                    : (role === 'TPO_ADMIN' || isTpoAdmin)
                    ? 'bg-amber-500 animate-pulse'
                    : role === 'USER'
                    ? 'bg-emerald-500'
                    : 'bg-[#FD4A32]'
                }`}
              />
            </div>
          ) : (
            <div className="p-2 rounded-md bg-slate-50 dark:bg-[#0D0E12] border border-slate-300 dark:border-[#17181F] text-xs flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span
                  className={`w-1.5 h-1.5 rounded-full ${
                    isAdmin
                      ? 'bg-purple-500 animate-pulse'
                      : (role === 'TPO_ADMIN' || isTpoAdmin)
                      ? 'bg-amber-500 animate-pulse'
                      : role === 'USER'
                      ? 'bg-emerald-500'
                      : 'bg-[#FD4A32]'
                  }`}
                />
                <span className="font-display font-bold text-[#121417] dark:text-[#FFFFFF] uppercase tracking-wider text-[10px]">
                  {isAdmin
                    ? (isTpoRoute ? 'TPO Portal (Admin View)' : 'Admin Active')
                    : (role === 'TPO_ADMIN' || isTpoAdmin)
                    ? 'TPO Coordinator'
                    : role === 'USER'
                    ? 'Student Mode'
                    : 'Guest Preview'}
                </span>
              </div>
              <span className="text-[9px] font-bold text-[#868E96] dark:text-[#555555] uppercase">
                {(role === 'TPO_ADMIN' || isTpoAdmin || isTpoRoute) ? 'TPO' : '2026'}
              </span>
            </div>
          )}

          {/* CONDITIONAL NAVIGATION: TPO Coordinators vs Students/Admins */}
          {isTpo ? (
            /* TPO INSTITUTIONAL WORKSPACE MODULES (Strictly for College Placement Officers) */
            isCollapsed ? (
              <div className="space-y-1">
                {tpoNavLinks.map((link) => {
                  const Icon = link.icon;
                  const isActive = link.exact
                    ? location.pathname === link.href
                    : location.pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.name}
                      to={link.href}
                      onClick={onClose}
                      title={link.name}
                      className={`group flex items-center justify-center w-10 h-10 mx-auto rounded-lg text-xs font-semibold transition-all ${
                        isActive
                          ? 'bg-black text-white dark:bg-[#FD4A32]/12 dark:text-white border border-black dark:border-[#FD4A32]/35 shadow-xs dark:shadow-[0_0_12px_rgba(253,74,50,0.12)]'
                          : 'text-[#495057] dark:text-[#A1A1AA] hover:text-[#121417] dark:hover:text-[#FFFFFF] hover:bg-black/5 dark:hover:bg-[#13141A] border border-transparent'
                      }`}
                    >
                      <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-[#FD4A32]' : 'text-neutral-500 dark:text-neutral-400'} transition-transform group-hover:scale-110`} />
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-4">
                <nav className="space-y-1">
                  <span className="text-[9px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider block px-2.5 mb-1 font-display">
                    Placement Modules
                  </span>
                  {tpoNavLinks.map((link) => {
                    const Icon = link.icon;
                    const isActive = link.exact
                      ? location.pathname === link.href
                      : location.pathname.startsWith(link.href);
                    return (
                      <Link
                        key={link.name}
                        to={link.href}
                        onClick={onClose}
                        className={`group flex items-center justify-between px-3 py-2.5 rounded-md text-xs font-semibold transition-all ${
                          isActive
                            ? 'bg-black text-white dark:bg-[#FD4A32]/12 dark:text-white border border-black dark:border-[#FD4A32]/35 shadow-xs font-bold dark:shadow-[0_0_12px_rgba(253,74,50,0.12)]'
                            : 'text-[#495057] dark:text-[#A1A1AA] hover:text-[#121417] dark:hover:text-[#FFFFFF] hover:bg-black/5 dark:hover:bg-[#13141A] border border-transparent'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-[#FD4A32]' : 'text-neutral-500 dark:text-neutral-400'} transition-transform group-hover:scale-110`} />
                          <span>{link.name}</span>
                        </div>
                        {isActive && <ChevronRight className="w-3 h-3 text-[#FD4A32]" />}
                      </Link>
                    );
                  })}
                </nav>

                {/* College Info & Capacity Badge */}
                <div className="p-3 rounded-lg bg-slate-50 dark:bg-[#0D0E12] border border-slate-300 dark:border-[#17181F] space-y-2 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[9px] font-bold uppercase text-[#868E96] dark:text-[#555555]">
                      Institutional CRT
                    </span>
                    <span className="text-[8px] font-black uppercase px-1.5 py-0.5 rounded bg-amber-100 dark:bg-amber-950/60 text-amber-700 dark:text-amber-400">
                      Authorized
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-[#FD4A32] shrink-0" />
                    <span className="font-bold text-[#121417] dark:text-white truncate">
                      {displayCollegeName}
                    </span>
                  </div>
                </div>

                {/* Support & Platform Links for Placement Officers */}
                <div className="pt-2 border-t border-slate-200 dark:border-[#17181F] space-y-0.5">
                  <span className="text-[9px] font-bold text-[#868E96] dark:text-[#555555] uppercase tracking-wider block px-2.5 mb-1 font-display">
                    Platform &amp; Help
                  </span>
                  <Link
                    to="/about"
                    onClick={onClose}
                    className="flex items-center gap-2.5 px-3 py-1.5 rounded-md text-xs font-semibold text-[#495057] dark:text-[#999999] hover:text-[#121417] dark:hover:text-[#FFFFFF] hover:bg-white dark:hover:bg-[#141414]"
                  >
                    <Info className="w-3.5 h-3.5 text-[#868E96]" />
                    <span>About MockFolder</span>
                  </Link>
                  <Link
                    to="/contact"
                    onClick={onClose}
                    className="flex items-center gap-2.5 px-3 py-1.5 rounded-md text-xs font-semibold text-[#495057] dark:text-[#999999] hover:text-[#121417] dark:hover:text-[#FFFFFF] hover:bg-white dark:hover:bg-[#141414]"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#868E96]" />
                    <span>Contact Support</span>
                  </Link>
                </div>

                {/* Admin Quick Return for Super Admins */}
                {isAdmin && (
                  <div className="pt-2 border-t border-slate-200 dark:border-[#17181F] space-y-1">
                    <span className="text-[9px] font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider block px-2.5 mb-1 font-display">
                      Control Center
                    </span>
                    <Link
                      to="/admin"
                      onClick={onClose}
                      className="flex items-center justify-between px-3 py-2 rounded-md text-xs font-semibold bg-purple-900/10 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border border-purple-500/30"
                    >
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                        <span>Admin Console</span>
                      </div>
                      <span className="text-[8px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300">
                        Core
                      </span>
                    </Link>
                    <Link
                      to="/admin/colleges"
                      onClick={onClose}
                      className="flex items-center justify-between px-3 py-2 rounded-md text-xs font-semibold bg-orange-500/10 dark:bg-orange-500/20 text-[#FD4A32] border border-orange-500/30"
                    >
                      <div className="flex items-center gap-2">
                        <Building2 className="w-3.5 h-3.5 text-[#FD4A32]" />
                        <span>Colleges &amp; TPOs</span>
                      </div>
                      <span className="text-[8px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded bg-orange-100 dark:bg-orange-950/60 text-[#FD4A32]">
                        B2B
                      </span>
                    </Link>
                  </div>
                )}
              </div>
            )
          ) : (
            /* STUDENT & PLATFORM ADMIN WORKSPACE */
            isCollapsed ? (
              /* COLLAPSED RAIL: Clean Icon-Only Navigation */
              <div className="space-y-2">
                {/* Main Consumer Links */}
                <nav className="space-y-1">
                  {navLinks.map((link) => {
                    const Icon = link.icon;
                    const isActive = location.pathname.startsWith(link.href);
                    return (
                      <Link
                        key={link.name}
                        to={link.href}
                        onClick={onClose}
                        title={link.name}
                        className={`group flex items-center justify-center w-10 h-10 mx-auto rounded-lg text-xs font-semibold transition-all relative ${
                          isActive
                            ? 'bg-black text-white dark:bg-[#FD4A32]/12 dark:text-white border border-black dark:border-[#FD4A32]/35 shadow-xs dark:shadow-[0_0_12px_rgba(253,74,50,0.12)]'
                            : 'text-[#495057] dark:text-[#A1A1AA] hover:text-[#121417] dark:hover:text-[#FFFFFF] hover:bg-black/5 dark:hover:bg-[#13141A] border border-transparent'
                        }`}
                      >
                        <Icon className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${isActive ? 'text-[#FD4A32]' : 'text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white'}`} />
                        {'badge' in link && (link as any).badge && (
                          <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-[#FD4A32]" />
                        )}
                      </Link>
                    );
                  })}
                </nav>

                {/* Aptitude Rail Icon */}
                <div className="pt-2 border-t border-slate-200 dark:border-[#17181F]">
                  <Link
                    to="/aptitude/arithmetic-aptitude"
                    onClick={onClose}
                    title="Aptitude & Reasoning"
                    className={`group flex items-center justify-center w-10 h-10 mx-auto rounded-lg text-xs font-semibold transition-all ${
                      location.pathname.startsWith('/aptitude')
                        ? 'bg-black text-white dark:bg-[#FD4A32]/12 dark:text-white border border-black dark:border-[#FD4A32]/35 shadow-xs dark:shadow-[0_0_12px_rgba(253,74,50,0.12)]'
                        : 'text-[#495057] dark:text-[#A1A1AA] hover:text-[#121417] dark:hover:text-[#FFFFFF] hover:bg-black/5 dark:hover:bg-[#13141A] border border-transparent'
                    }`}
                  >
                    <Calculator className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${location.pathname.startsWith('/aptitude') ? 'text-[#FD4A32]' : 'text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white'}`} />
                  </Link>
                </div>

                {/* Technical & Coding Tracks Rail Icons */}
                <div className="pt-2 border-t border-slate-200 dark:border-[#17181F] space-y-1">
                  {technicalTracks.map((item) => {
                    const ItemIcon = item.icon;
                    const currentTrackParam = new URLSearchParams(location.search).get('track');
                    const isItemActive =
                      location.pathname === '/technical' &&
                      (currentTrackParam === item.track || (!currentTrackParam && item.track === 'programming-150'));
                    return (
                      <Link
                        key={item.name}
                        to={item.href}
                        onClick={onClose}
                        title={`Technical: ${item.name}`}
                        className={`group flex items-center justify-center w-10 h-10 mx-auto rounded-lg text-xs font-semibold transition-all ${
                          isItemActive
                            ? 'bg-black text-white dark:bg-[#FD4A32]/12 dark:text-white border border-black dark:border-[#FD4A32]/35 shadow-xs dark:shadow-[0_0_12px_rgba(253,74,50,0.12)]'
                            : 'text-[#495057] dark:text-[#A1A1AA] hover:text-[#121417] dark:hover:text-[#FFFFFF] hover:bg-black/5 dark:hover:bg-[#13141A] border border-transparent'
                        }`}
                      >
                        <ItemIcon className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${isItemActive ? 'text-[#FD4A32]' : 'text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white'}`} />
                      </Link>
                    );
                  })}
                </div>

                {/* Interview Prep Categories Rail Icons */}
                <div className="pt-2 border-t border-slate-200 dark:border-[#17181F] space-y-1">
                  {interviewCategories.map((item) => {
                    const ItemIcon = item.icon;
                    const isItemActive =
                      location.pathname === '/interview-prep' &&
                      (location.search.includes(item.category) || (!location.search && item.category === 'core-cs'));
                    return (
                      <Link
                        key={item.name}
                        to={item.href}
                        onClick={onClose}
                        title={`Interview: ${item.name}`}
                        className={`group flex items-center justify-center w-10 h-10 mx-auto rounded-lg text-xs font-semibold transition-all ${
                          isItemActive
                            ? 'bg-black text-white dark:bg-[#FD4A32]/12 dark:text-white border border-black dark:border-[#FD4A32]/35 shadow-xs dark:shadow-[0_0_12px_rgba(253,74,50,0.12)]'
                            : 'text-[#495057] dark:text-[#A1A1AA] hover:text-[#121417] dark:hover:text-[#FFFFFF] hover:bg-black/5 dark:hover:bg-[#13141A] border border-transparent'
                        }`}
                      >
                        <ItemIcon className={`w-4 h-4 shrink-0 transition-transform group-hover:scale-110 ${isItemActive ? 'text-[#FD4A32]' : 'text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white'}`} />
                      </Link>
                    );
                  })}
                </div>

                {/* Admin Rail Icons */}
                {isAdmin && (
                  <div className="pt-2 border-t border-slate-200 dark:border-[#17181F] space-y-1">
                    <Link
                      to="/admin"
                      onClick={onClose}
                      title="Admin Console"
                      className={`group flex items-center justify-center w-10 h-10 mx-auto rounded-lg text-xs font-semibold transition-all ${
                        location.pathname === '/admin'
                          ? 'bg-purple-900/20 text-purple-400 border border-purple-500/40'
                          : 'text-[#868E96] hover:text-purple-400 hover:bg-purple-900/10'
                      }`}
                    >
                      <ShieldCheck className="w-4 h-4 text-purple-500" />
                    </Link>
                    <Link
                      to="/admin/colleges"
                      onClick={onClose}
                      title="Colleges & TPOs"
                      className={`group flex items-center justify-center w-10 h-10 mx-auto rounded-lg text-xs font-semibold transition-all ${
                        location.pathname.startsWith('/admin/colleges')
                          ? 'bg-black text-white dark:bg-[#FD4A32]/12 dark:text-white border border-black dark:border-[#FD4A32]/35 shadow-xs dark:shadow-[0_0_12px_rgba(253,74,50,0.12)]'
                          : 'text-[#868E96] hover:text-[#FD4A32] hover:bg-orange-500/10'
                      }`}
                    >
                      <Building2 className="w-4 h-4 text-[#FD4A32]" />
                    </Link>
                    <Link
                      to="/admin/bulk-import"
                      onClick={onClose}
                      title="Bulk Importer"
                      className={`group flex items-center justify-center w-10 h-10 mx-auto rounded-lg text-xs font-semibold transition-all ${
                        location.pathname.startsWith('/admin/bulk-import')
                          ? 'bg-purple-900/20 text-purple-400 border border-purple-500/40'
                          : 'text-[#868E96] hover:text-purple-400 hover:bg-purple-900/10'
                      }`}
                    >
                      <BookOpen className="w-4 h-4 text-purple-400" />
                    </Link>
                    <Link
                      to="/admin/technical"
                      onClick={onClose}
                      title="Technical Hub Admin"
                      className={`group flex items-center justify-center w-10 h-10 mx-auto rounded-lg text-xs font-semibold transition-all ${
                        location.pathname.startsWith('/admin/technical')
                          ? 'bg-indigo-900/20 text-indigo-400 border border-indigo-500/40'
                          : 'text-[#868E96] hover:text-indigo-400 hover:bg-indigo-900/10'
                      }`}
                    >
                      <Code2 className="w-4 h-4 text-indigo-400" />
                    </Link>
                    <Link
                      to="/admin/interview"
                      onClick={onClose}
                      title="Interview Prep Admin"
                      className={`group flex items-center justify-center w-10 h-10 mx-auto rounded-lg text-xs font-semibold transition-all ${
                        location.pathname.startsWith('/admin/interview')
                          ? 'bg-teal-900/20 text-teal-400 border border-teal-500/40'
                          : 'text-[#868E96] hover:text-teal-400 hover:bg-teal-900/10'
                      }`}
                    >
                      <MessageSquareQuote className="w-4 h-4 text-teal-400" />
                    </Link>
                    <Link
                      to="/admin/jobs"
                      onClick={onClose}
                      title="Jobs Board"
                      className={`group flex items-center justify-center w-10 h-10 mx-auto rounded-lg text-xs font-semibold transition-all ${
                        location.pathname.startsWith('/admin/jobs')
                          ? 'bg-green-900/20 text-green-400 border border-green-500/40'
                          : 'text-[#868E96] hover:text-green-400 hover:bg-green-900/10'
                      }`}
                    >
                      <Briefcase className="w-4 h-4 text-green-400" />
                    </Link>
                    <Link
                      to="/student/exams?tab=blueprints"
                      onClick={onClose}
                      title="Mock Exam Blueprints & Patterns"
                      className={`group flex items-center justify-center w-10 h-10 mx-auto rounded-lg text-xs font-semibold transition-all ${
                        location.pathname === '/student/exams' && (!location.search || location.search.includes('tab=blueprints'))
                          ? 'bg-blue-900/20 text-blue-400 border border-blue-500/40'
                          : 'text-[#868E96] hover:text-blue-400 hover:bg-blue-900/10'
                      }`}
                    >
                      <Layers className="w-4 h-4 text-blue-400" />
                    </Link>
                    <Link
                      to="/student/exams?tab=bank"
                      onClick={onClose}
                      title="Question Bank Workspace (500 Qs/Topic)"
                      className={`group flex items-center justify-center w-10 h-10 mx-auto rounded-lg text-xs font-semibold transition-all ${
                        location.pathname === '/student/exams' && location.search.includes('tab=bank')
                          ? 'bg-emerald-900/20 text-emerald-400 border border-emerald-500/40'
                          : 'text-[#868E96] hover:text-emerald-400 hover:bg-emerald-900/10'
                      }`}
                    >
                      <Database className="w-4 h-4 text-emerald-400" />
                    </Link>
                  </div>
                )}
              </div>
            ) : (
              /* EXPANDED FULL SIDEBAR NAVIGATION */
              <>
                {/* Main Navigation Links */}
                <nav className="space-y-0.5">
                  <span className="text-[10px] font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider block px-2.5 mb-1 font-display">
                    Menu
                  </span>
                  {navLinks.map((link) => {
                    const Icon = link.icon;
                    const isActive = location.pathname.startsWith(link.href);
                    return (
                      <Link
                        key={link.name}
                        to={link.href}
                        onClick={onClose}
                        className={`group flex items-center justify-between px-3 py-2 rounded-md text-xs font-semibold transition-all ${
                          isActive
                            ? 'bg-black text-white dark:bg-[#FD4A32]/12 dark:text-white border border-black dark:border-[#FD4A32]/35 shadow-xs font-bold dark:shadow-[0_0_12px_rgba(253,74,50,0.12)]'
                            : 'text-[#495057] dark:text-[#A1A1AA] hover:text-[#121417] dark:hover:text-[#FFFFFF] hover:bg-black/5 dark:hover:bg-[#13141A] border border-transparent'
                        }`}
                      >
                        <div className="flex items-center gap-2.5">
                          <Icon className={`w-3.5 h-3.5 shrink-0 transition-transform group-hover:scale-110 ${isActive ? 'text-[#FD4A32]' : 'text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white'}`} />
                          <span>{link.name}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          {'badge' in link && (link as any).badge && (
                            <span className={`text-[9px] font-black uppercase tracking-wider px-1.5 py-0.2 rounded-full border ${
                              isActive
                                ? 'bg-[#FD4A32]/15 text-[#FD4A32] border-[#FD4A32]/30'
                                : 'bg-[#FD4A32]/10 text-[#FD4A32] border border-[#FD4A32]/20'
                            }`}>
                              {(link as any).badge}
                            </span>
                          )}
                          {isActive && <ChevronRight className="w-3 h-3 text-[#FD4A32]" />}
                        </div>
                      </Link>
                    );
                  })}
                </nav>

                {/* Collapsible Aptitude Categories */}
                <div className="pt-2.5 pb-1 border-t border-slate-200 dark:border-[#17181F]">
                  <button
                    type="button"
                    onClick={() => setIsAptitudeExpanded(!isAptitudeExpanded)}
                    className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[11px] font-bold text-neutral-700 dark:text-neutral-200 hover:text-[#121417] dark:hover:text-[#FFFFFF] hover:bg-black/5 dark:hover:bg-[#13141A] transition-colors cursor-pointer group font-display uppercase tracking-wider"
                  >
                    <span>Aptitude &amp; Reasoning</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isAptitudeExpanded ? 'rotate-180 text-[#FD4A32]' : 'text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white'
                      }`}
                    />
                  </button>

                  {isAptitudeExpanded && (
                    <div className="space-y-0.5 pt-1.5 animate-fadeIn">
                      {aptitudeCategories.map((cat) => {
                        const CatIcon = cat.icon;
                        const isCatActive = location.pathname.startsWith(`/aptitude/${cat.slug}`);
                        return (
                          <Link
                            key={cat.name}
                            to={`/aptitude/${cat.slug}`}
                            onClick={onClose}
                            className={`group flex items-center justify-between px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                              isCatActive
                                ? 'bg-black text-white dark:bg-[#FD4A32]/12 dark:text-white border border-black dark:border-[#FD4A32]/35 shadow-xs font-bold dark:shadow-[0_0_12px_rgba(253,74,50,0.12)]'
                                : 'text-[#495057] dark:text-[#A1A1AA] hover:text-[#121417] dark:hover:text-[#FFFFFF] hover:bg-black/5 dark:hover:bg-[#13141A] border border-transparent'
                            }`}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <CatIcon className={`w-3.5 h-3.5 shrink-0 transition-transform group-hover:scale-110 ${isCatActive ? 'text-[#FD4A32]' : 'text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white'}`} />
                              <span className="truncate">{cat.name}</span>
                            </div>
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Collapsible Technical & Coding */}
                <div className="pt-2.5 pb-1 border-t border-slate-200 dark:border-[#17181F]">
                  <button
                    type="button"
                    onClick={() => setIsTechnicalExpanded(!isTechnicalExpanded)}
                    className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[11px] font-bold text-neutral-700 dark:text-neutral-200 hover:text-[#121417] dark:hover:text-[#FFFFFF] hover:bg-black/5 dark:hover:bg-[#13141A] transition-colors cursor-pointer group font-display uppercase tracking-wider"
                  >
                    <span>Technical &amp; Coding</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isTechnicalExpanded ? 'rotate-180 text-[#FD4A32]' : 'text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white'
                      }`}
                    />
                  </button>

                  {isTechnicalExpanded && (
                    <div className="space-y-0.5 pt-1.5 animate-fadeIn">
                      {technicalTracks.map((item) => {
                        const ItemIcon = item.icon;
                        const currentTrackParam = new URLSearchParams(location.search).get('track');
                        const isItemActive =
                          location.pathname === '/technical' &&
                          (currentTrackParam === item.track || (!currentTrackParam && item.track === 'programming-150'));
                        return (
                          <Link
                            key={item.name}
                            to={item.href}
                            onClick={onClose}
                            className={`group flex items-center justify-between px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                              isItemActive
                                ? 'bg-black text-white dark:bg-[#FD4A32]/12 dark:text-white border border-black dark:border-[#FD4A32]/35 shadow-xs font-bold dark:shadow-[0_0_12px_rgba(253,74,50,0.12)]'
                                : 'text-[#495057] dark:text-[#A1A1AA] hover:text-[#121417] dark:hover:text-[#FFFFFF] hover:bg-black/5 dark:hover:bg-[#13141A] border border-transparent'
                            }`}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <ItemIcon className={`w-3.5 h-3.5 shrink-0 transition-transform group-hover:scale-110 ${isItemActive ? 'text-[#FD4A32]' : 'text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white'}`} />
                              <span className="truncate">{item.name}</span>
                            </div>
                            {item.badge && (
                              <span className={`text-[8px] font-extrabold uppercase tracking-wider px-1.5 py-0.2 rounded shrink-0 border ${
                                isItemActive
                                  ? 'bg-[#FD4A32]/15 text-[#FD4A32] border-[#FD4A32]/30'
                                  : 'bg-[#FD4A32]/10 text-[#FD4A32] border-transparent'
                              }`}>
                                {item.badge}
                              </span>
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Collapsible Interview Preparation */}
                <div className="pt-2.5 pb-1 border-t border-slate-200 dark:border-[#17181F]">
                  <button
                    type="button"
                    onClick={() => setIsInterviewExpanded(!isInterviewExpanded)}
                    className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-lg text-[11px] font-bold text-neutral-700 dark:text-neutral-200 hover:text-[#121417] dark:hover:text-[#FFFFFF] hover:bg-black/5 dark:hover:bg-[#13141A] transition-colors cursor-pointer group font-display uppercase tracking-wider"
                  >
                    <span>Interview Preparation</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isInterviewExpanded ? 'rotate-180 text-[#FD4A32]' : 'text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white'
                      }`}
                    />
                  </button>

                  {isInterviewExpanded && (
                    <div className="space-y-0.5 pt-1.5 animate-fadeIn">
                      {interviewCategories.map((item) => {
                        const ItemIcon = item.icon;
                        const isItemActive =
                          location.pathname === '/interview-prep' &&
                          (location.search.includes(item.category) || (!location.search && item.category === 'core-cs'));
                        return (
                          <Link
                            key={item.name}
                            to={item.href}
                            onClick={onClose}
                            className={`group flex items-center justify-between px-3 py-1.5 rounded-md text-xs font-semibold transition-all ${
                              isItemActive
                                ? 'bg-black text-white dark:bg-[#FD4A32]/12 dark:text-white border border-black dark:border-[#FD4A32]/35 shadow-xs font-bold dark:shadow-[0_0_12px_rgba(253,74,50,0.12)]'
                                : 'text-[#495057] dark:text-[#A1A1AA] hover:text-[#121417] dark:hover:text-[#FFFFFF] hover:bg-black/5 dark:hover:bg-[#13141A] border border-transparent'
                            }`}
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <ItemIcon className={`w-3.5 h-3.5 shrink-0 transition-transform group-hover:scale-110 ${isItemActive ? 'text-[#FD4A32]' : 'text-neutral-500 dark:text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white'}`} />
                              <span className="truncate">{item.name}</span>
                            </div>
                            {item.badge && (
                              <span className={`text-[8px] font-extrabold uppercase tracking-wider px-1.5 py-0.2 rounded shrink-0 border ${
                                isItemActive
                                  ? 'bg-[#FD4A32]/15 text-[#FD4A32] border-[#FD4A32]/30'
                                  : 'bg-[#FD4A32]/10 text-[#FD4A32] border-transparent'
                              }`}>
                                {item.badge}
                              </span>
                            )}
                          </Link>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Admin Control Panel Section */}
                {isAdmin && (
                  <div className="pt-3 border-t border-slate-200 dark:border-[#17181F] space-y-1">
                    <span className="text-[10px] font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider block px-2.5 mb-1 font-display">
                      Control Center
                    </span>
                    <Link
                      to="/admin"
                      onClick={onClose}
                      className={`flex items-center justify-between px-3 py-2 rounded-md text-xs font-semibold transition-all ${
                        location.pathname === '/admin'
                          ? 'bg-purple-900/10 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border border-purple-500/30'
                          : 'text-[#495057] dark:text-[#A1A1AA] hover:text-[#121417] dark:hover:text-[#FFFFFF] hover:bg-black/5 dark:hover:bg-[#13141A] border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <ShieldCheck className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                        <span>Admin Console</span>
                      </div>
                      <span className="text-[8px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300">
                        Core
                      </span>
                    </Link>

                    <Link
                      to="/admin/colleges"
                      onClick={onClose}
                      className={`flex items-center justify-between px-3 py-2 rounded-md text-xs font-semibold transition-all ${
                        location.pathname.startsWith('/admin/colleges')
                          ? 'bg-black text-white dark:bg-[#FD4A32]/12 dark:text-white border border-black dark:border-[#FD4A32]/35 shadow-xs dark:shadow-[0_0_12px_rgba(253,74,50,0.12)] font-bold'
                          : 'text-[#495057] dark:text-[#A1A1AA] hover:text-[#121417] dark:hover:text-[#FFFFFF] hover:bg-black/5 dark:hover:bg-[#13141A] border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Building2 className="w-3.5 h-3.5 text-[#FD4A32]" />
                        <span>Colleges &amp; TPOs</span>
                      </div>
                      <span className="text-[8px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded bg-orange-100 dark:bg-orange-950/60 text-[#FD4A32]">
                        B2B
                      </span>
                    </Link>

                    <Link
                      to="/admin/bulk-import"
                      onClick={onClose}
                      className={`flex items-center justify-between px-3 py-2 rounded-md text-xs font-semibold transition-all ${
                        location.pathname.startsWith('/admin/bulk-import')
                          ? 'bg-purple-900/10 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 border border-purple-500/30'
                          : 'text-[#495057] dark:text-[#A1A1AA] hover:text-[#121417] dark:hover:text-[#FFFFFF] hover:bg-black/5 dark:hover:bg-[#13141A] border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <BookOpen className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
                        <span>Bulk Importer</span>
                      </div>
                      <span className="text-[8px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300">
                        Import
                      </span>
                    </Link>

                    <Link
                      to="/admin/technical"
                      onClick={onClose}
                      className={`flex items-center justify-between px-3 py-2 rounded-md text-xs font-semibold transition-all ${
                        location.pathname.startsWith('/admin/technical')
                          ? 'bg-indigo-900/10 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 border border-indigo-500/30'
                          : 'text-[#495057] dark:text-[#A1A1AA] hover:text-[#121417] dark:hover:text-[#FFFFFF] hover:bg-black/5 dark:hover:bg-[#13141A] border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Code2 className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
                        <span>Technical Hub</span>
                      </div>
                      <span className="text-[8px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300">
                        Tech
                      </span>
                    </Link>

                    <Link
                      to="/admin/interview"
                      onClick={onClose}
                      className={`flex items-center justify-between px-3 py-2 rounded-md text-xs font-semibold transition-all ${
                        location.pathname.startsWith('/admin/interview')
                          ? 'bg-teal-900/10 dark:bg-teal-900/30 text-teal-700 dark:text-teal-300 border border-teal-500/30'
                          : 'text-[#495057] dark:text-[#A1A1AA] hover:text-[#121417] dark:hover:text-[#FFFFFF] hover:bg-black/5 dark:hover:bg-[#13141A] border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <MessageSquareQuote className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
                        <span>Interview Prep</span>
                      </div>
                      <span className="text-[8px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded bg-teal-100 dark:bg-teal-900/50 text-teal-700 dark:text-teal-300">
                        Prep
                      </span>
                    </Link>

                    <Link
                      to="/admin/jobs"
                      onClick={onClose}
                      className={`flex items-center justify-between px-3 py-2 rounded-md text-xs font-semibold transition-all ${
                        location.pathname.startsWith('/admin/jobs')
                          ? 'bg-green-900/10 dark:bg-green-900/30 text-green-700 dark:text-green-300 border border-green-500/30'
                          : 'text-[#495057] dark:text-[#A1A1AA] hover:text-[#121417] dark:hover:text-[#FFFFFF] hover:bg-black/5 dark:hover:bg-[#13141A] border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Briefcase className="w-3.5 h-3.5 text-green-600 dark:text-green-400" />
                        <span>Jobs Board</span>
                      </div>
                      <span className="text-[8px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300">
                        NEW
                      </span>
                    </Link>

                    <Link
                      to="/student/exams?tab=blueprints"
                      onClick={onClose}
                      className={`flex items-center justify-between px-3 py-2 rounded-md text-xs font-semibold transition-all ${
                        location.pathname === '/student/exams' && (!location.search || location.search.includes('tab=blueprints'))
                          ? 'bg-blue-900/10 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 border border-blue-500/30'
                          : 'text-[#495057] dark:text-[#A1A1AA] hover:text-[#121417] dark:hover:text-[#FFFFFF] hover:bg-black/5 dark:hover:bg-[#13141A] border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Layers className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                        <span>Mock Blueprints</span>
                      </div>
                      <span className="text-[8px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300">
                        Studio
                      </span>
                    </Link>

                    <Link
                      to="/student/exams?tab=bank"
                      onClick={onClose}
                      className={`flex items-center justify-between px-3 py-2 rounded-md text-xs font-semibold transition-all ${
                        location.pathname === '/student/exams' && location.search.includes('tab=bank')
                          ? 'bg-emerald-900/10 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
                          : 'text-[#495057] dark:text-[#A1A1AA] hover:text-[#121417] dark:hover:text-[#FFFFFF] hover:bg-black/5 dark:hover:bg-[#13141A] border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <Database className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        <span>Question Bank</span>
                      </div>
                      <span className="text-[8px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-100 dark:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300">
                        500 Qs
                      </span>
                    </Link>
                  </div>
                )}
              </>
            )
          )}
        </div>

        {/* Bottom User Account Section */}
        <div ref={profileMenuRef} className={`relative border-t border-slate-200 dark:border-[#17181F] bg-white dark:bg-[#08080B] ${isCollapsed ? 'p-2' : 'p-3'}`}>
          {/* ChatGPT-style Profile Popover Menu */}
          {isProfileMenuOpen && (
            <div
              className={`absolute z-50 animate-in fade-in zoom-in-95 duration-150 ${
                isCollapsed
                  ? 'bottom-2 left-full ml-3 w-64'
                  : 'bottom-full mb-2 left-2 right-2 w-[calc(100%-1rem)]'
              } rounded-2xl border border-slate-300 dark:border-[#1F212B] bg-white dark:bg-[#0D0E12] text-[#121417] dark:text-[#E3E3E3] shadow-2xl p-1.5`}
            >
              {/* Header: User Profile preview row */}
              <Link
                to="/profile"
                onClick={() => {
                  setIsProfileMenuOpen(false);
                  onClose?.();
                }}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-neutral-100 dark:hover:bg-[#13141A] transition-colors group cursor-pointer"
              >
                <div
                  className={`w-9 h-9 rounded-full text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-xs ${
                    isAdmin
                      ? 'bg-purple-600 dark:bg-purple-400'
                      : (role === 'TPO_ADMIN' || isTpoAdmin)
                      ? 'bg-gradient-to-tr from-[#FD4A32] to-[#FF7A00]'
                      : 'bg-[#FD4A32]'
                  }`}
                >
                  {getInitials(user?.name, user?.email)}
                </div>
                <div className="min-w-0 flex-1">
                  <span className="font-semibold text-xs text-[#121417] dark:text-white block truncate">
                    {user?.name || 'Workspace Account'}
                  </span>
                  <span className="text-[10px] text-neutral-500 dark:text-neutral-400 block truncate">
                    {user?.email || 'Personal account'}
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-neutral-400 transition-transform group-hover:translate-x-0.5" />
              </Link>

              <div className="border-t border-slate-200 dark:border-[#17181F] my-1" />

              {/* Pricing & Passes */}
              <Link
                to="/pricing"
                onClick={() => {
                  setIsProfileMenuOpen(false);
                  onClose?.();
                }}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold hover:bg-neutral-100 dark:hover:bg-[#13141A] transition-colors text-[#121417] dark:text-[#E3E3E3] cursor-pointer group"
              >
                <CreditCard className="w-4 h-4 text-[#FD4A32] shrink-0" />
                <span className="flex-1">Pricing &amp; Passes</span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-[#FD4A32]/10 dark:bg-[#FD4A32]/20 text-[#FD4A32] border border-[#FD4A32]/30 uppercase tracking-wide">
                  Passes
                </span>
              </Link>

              {/* Profile */}
              <Link
                to="/profile"
                onClick={() => {
                  setIsProfileMenuOpen(false);
                  onClose?.();
                }}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold hover:bg-neutral-100 dark:hover:bg-[#13141A] transition-colors text-[#121417] dark:text-[#E3E3E3] cursor-pointer"
              >
                <User className="w-4 h-4 text-[#747878] dark:text-[#A6ADBB] shrink-0" />
                <span>Profile</span>
              </Link>

              {/* Settings */}
              <Link
                to="/settings"
                onClick={() => {
                  setIsProfileMenuOpen(false);
                  onClose?.();
                }}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold hover:bg-neutral-100 dark:hover:bg-[#13141A] transition-colors text-[#121417] dark:text-[#E3E3E3] cursor-pointer"
              >
                <Settings className="w-4 h-4 text-[#747878] dark:text-[#A6ADBB] shrink-0" />
                <span>Settings</span>
              </Link>

              <div className="border-t border-slate-200 dark:border-[#17181F] my-1" />

              {/* Help */}
              <Link
                to="/contact"
                onClick={() => {
                  setIsProfileMenuOpen(false);
                  onClose?.();
                }}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold hover:bg-neutral-100 dark:hover:bg-[#13141A] transition-colors text-[#121417] dark:text-[#E3E3E3] group cursor-pointer"
              >
                <HelpCircle className="w-4 h-4 text-[#747878] dark:text-[#A6ADBB] shrink-0" />
                <span className="flex-1">Help</span>
                <ChevronRight className="w-3.5 h-3.5 text-neutral-400 transition-transform group-hover:translate-x-0.5" />
              </Link>

              {/* Log out */}
              <button
                type="button"
                onClick={() => {
                  setIsProfileMenuOpen(false);
                  logout();
                }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold hover:bg-rose-500/10 text-rose-600 dark:text-rose-400 transition-colors cursor-pointer text-left"
              >
                <LogOut className="w-4 h-4 text-rose-500 shrink-0" />
                <span>Log out</span>
              </button>
            </div>
          )}

          {isCollapsed ? (
            <div className="flex flex-col items-center gap-2">
              {role === 'GUEST' ? (
                <Link
                  to="/login"
                  onClick={onClose}
                  title="Sign In / Register"
                  className="w-10 h-10 rounded-lg bg-[#FD4A32]/10 hover:bg-[#FD4A32]/20 border border-[#FD4A32]/25 text-[#FD4A32] flex items-center justify-center cursor-pointer"
                >
                  <User className="w-4 h-4" />
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsProfileMenuOpen(prev => !prev)}
                  title={user?.name || user?.email || 'Account Menu'}
                  className={`w-9 h-9 rounded-full text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-2xs hover:opacity-90 transition-opacity cursor-pointer ${
                    isAdmin
                      ? 'bg-purple-600 dark:bg-purple-400'
                      : (role === 'TPO_ADMIN' || isTpoAdmin)
                      ? 'bg-gradient-to-tr from-[#FD4A32] to-[#FF7A00]'
                      : 'bg-[#FD4A32]'
                  }`}
                >
                  {getInitials(user?.name, user?.email)}
                </button>
              )}

              {/* Bottom Expand Toggle in Collapsed Mode */}
              <button
                type="button"
                onClick={toggleCollapsed}
                title="Expand Sidebar (Ctrl+[)"
                className="hidden md:flex items-center justify-center w-8 h-8 rounded-md text-[#868E96] hover:text-[#121417] dark:hover:text-white hover:bg-black/5 dark:hover:bg-[#13141A] transition-colors cursor-pointer mt-1"
                aria-label="Expand Sidebar"
              >
                <PanelLeftOpen className="w-4 h-4 text-[#FD4A32]" />
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              {role === 'GUEST' ? (
                <Link
                  to="/login"
                  onClick={onClose}
                  className="flex items-center justify-between p-2 rounded-md bg-[#FD4A32]/10 hover:bg-[#FD4A32]/20 border border-[#FD4A32]/25 text-[#FD4A32] transition-colors w-full font-bold text-xs"
                >
                  <div className="flex items-center gap-2">
                    <User className="w-3.5 h-3.5" />
                    <span>Sign In / Register</span>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5" />
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsProfileMenuOpen(prev => !prev)}
                  className={`flex items-center justify-between p-2 rounded-xl transition-all w-full text-left cursor-pointer border ${
                    isProfileMenuOpen ? 'bg-slate-100 dark:bg-[#0D0E12] border-slate-400 dark:border-[#1F212B]' : 'bg-slate-50 dark:bg-[#0D0E12] hover:bg-slate-100 dark:hover:bg-[#13141A] border-slate-300 dark:border-[#17181F]'
                  }`}
                >
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <div
                      className={`w-8 h-8 rounded-full text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-xs ${
                        isAdmin
                          ? 'bg-purple-600 dark:bg-purple-400'
                          : (role === 'TPO_ADMIN' || isTpoAdmin)
                          ? 'bg-gradient-to-tr from-[#FD4A32] to-[#FF7A00]'
                          : 'bg-[#FD4A32]'
                      }`}
                    >
                      {getInitials(user?.name, user?.email)}
                    </div>
                    <div className="min-w-0">
                      <span className="font-bold text-xs text-[#121417] dark:text-[#FFFFFF] block truncate">
                        {user?.name || 'Workspace Account'}
                      </span>
                      <span className="text-[10px] font-medium text-neutral-500 dark:text-neutral-400 block truncate">
                        {planSubtitle}
                      </span>
                    </div>
                  </div>
                  <ChevronDown className={`w-3.5 h-3.5 text-neutral-400 transition-transform ${isProfileMenuOpen ? 'rotate-180' : ''}`} />
                </button>
              )}

              {/* Bottom Collapse Button in Expanded Mode */}
              <button
                type="button"
                onClick={toggleCollapsed}
                className="hidden md:flex items-center justify-between w-full px-2.5 py-1.5 rounded-md text-xs font-semibold text-[#868E96] dark:text-[#777777] hover:text-[#121417] dark:hover:text-white hover:bg-black/5 dark:hover:bg-[#13141A] transition-colors cursor-pointer"
                title="Collapse Sidebar (Ctrl+[)"
                aria-label="Collapse Sidebar"
              >
                <div className="flex items-center gap-2">
                  <PanelLeftClose className="w-3.5 h-3.5" />
                  <span>Collapse Sidebar</span>
                </div>
                <span className="text-[9px] font-mono text-neutral-400">Ctrl+[</span>
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
