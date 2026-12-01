import { useState, useMemo } from 'react';
import { Link } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  Archive,
  Terminal,
  GraduationCap,
  Building2,
  Briefcase,
  Sparkles,
  Check,
  Users,
} from 'lucide-react';
import MeteorsBackground from '@/components/MeteorsBackground';
import FaqGlobe from '@/components/FaqGlobe';
import CtaSpotlight from '@/components/CtaSpotlight';
import InteractiveTargetGrid from '@/components/InteractiveTargetGrid';
import { useSeo } from '@/hooks/useSeo';
import { companyService } from '@/services/company.service';
import { examService } from '@/services/exam.service';
import { experienceService } from '@/services/experience.service';
import { jobsService } from '@/services/jobs.service';
import '../hp-styles.css';

import {
  MARQUEE_COMPANIES,
  FALLBACK_COMPANIES,
  PLATFORM_PILLARS,
  WORKBENCH_PREVIEWS,
  LANDING_PLANS,
  FAQS,
  type WorkbenchTab,
} from '@/constants/homeData';

function classifyCompanyCategory(industry?: string, slug?: string): 'service' | 'product' {
  const s = (slug || '').toLowerCase();
  if (['amazon', 'amamzon', 'google', 'microsoft', 'adobe', 'meta', 'apple', 'oracle', 'cisco', 'qualcomm'].includes(s)) {
    return 'product';
  }
  const ind = (industry || '').toLowerCase();
  if (ind.includes('product') || ind.includes('e-commerce') || ind.includes('cloud') || ind.includes('semiconductor')) {
    return 'product';
  }
  return 'service';
}

function makeAbbr(name: string, slug: string): string {
  const known: Record<string, string> = {
    tcs: 'TCS',
    accenture: 'ACN',
    cognizant: 'CTS',
    amazon: 'AMZN',
    amamzon: 'AMZN',
    infosys: 'INF',
    wipro: 'WIP',
    capgemini: 'CAP',
    ibm: 'IBM',
    deloitte: 'DEL',
    microsoft: 'MSFT',
    google: 'GOOG',
    hcl: 'HCL',
  };
  const key = slug.toLowerCase().trim();
  if (known[key]) return known[key];
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length >= 2) {
    return words.slice(0, 3).map(w => w[0]).join('').toUpperCase();
  }
  return name.slice(0, 4).toUpperCase();
}

export default function HomePage() {
  useSeo({
    title: 'MockFolder – Placement Intelligence Operating System',
    description:
      'Prepare for campus placements with real company OA papers, proctored blueprint mock exams, a built-in Coding & DSA IDE, aptitude cheatcodes, interview prep, and fresher job leads.',
  });

  const [activeFilter, setActiveFilter] = useState<'ALL' | 'IT / Service & Consulting' | 'Product & Tech'>('ALL');
  const [activeWorkbench, setActiveWorkbench] = useState<WorkbenchTab['id']>('oa-papers');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Live public data from Supabase (fails gracefully to verified defaults)
  const { data: liveCompaniesData } = useQuery({
    queryKey: ['landing-live-companies'],
    queryFn: async () => {
      const res = await companyService.getCompanies(undefined, 0, 100);
      return (res.content || []).filter(c => !c.isHidden);
    },
    staleTime: 60_000,
    retry: 1,
  });

  const { data: liveExamsData } = useQuery({
    queryKey: ['landing-live-exams'],
    queryFn: () => examService.getAllExams(false),
    staleTime: 60_000,
    retry: 1,
  });

  const { data: liveExperiencesData } = useQuery({
    queryKey: ['landing-live-experiences'],
    queryFn: () => experienceService.getApprovedExperiences(undefined, undefined, 0, 3),
    staleTime: 60_000,
    retry: 1,
  });

  const { data: liveJobsData } = useQuery({
    queryKey: ['landing-live-jobs'],
    queryFn: () => jobsService.getActiveListings(),
    staleTime: 60_000,
    retry: 1,
  });

  const liveCompanies = useMemo(() => liveCompaniesData ?? [], [liveCompaniesData]);
  const liveExams = useMemo(() => liveExamsData ?? [], [liveExamsData]);
  const liveExperiences = liveExperiencesData?.content || [];
  const totalExperiencesCount = liveExperiencesData?.totalElements ?? liveExperiences.length;
  const activeJobsCount = liveJobsData?.length ?? 0;

  // Map live exam counts per company slug
  const examCountBySlug = useMemo(() => {
    const map = new Map<string, number>();
    for (const ex of liveExams) {
      const slug = (ex.companySlug || '').toLowerCase().trim();
      if (!slug) continue;
      map.set(slug, (map.get(slug) || 0) + 1);
    }
    return map;
  }, [liveExams]);

  // Build company cards from live Supabase companies when available, otherwise honest fallback
  const companyCards = useMemo(() => {
    if (liveCompanies.length > 0) {
      return liveCompanies.map((c) => {
        const count = examCountBySlug.get(c.slug.toLowerCase()) || 0;
        return {
          slug: c.slug,
          abbr: makeAbbr(c.name, c.slug),
          name: c.name,
          badge: c.industry || 'Campus Recruitment',
          category: classifyCompanyCategory(c.industry, c.slug),
          sections: c.description || `${c.name} recruitment pattern, syllabus & OA archives`,
          examCountLabel: count > 0 ? `${count} Drive ${count === 1 ? 'Archive' : 'Archives'}` : 'Pattern & Syllabus',
          accent: '#FD4A32',
        };
      });
    }
    return FALLBACK_COMPANIES.map((c) => ({
      ...c,
      examCountLabel: 'Pattern & Archive',
    }));
  }, [liveCompanies, examCountBySlug]);

  const visibleCompanies = useMemo(() => {
    const filtered = companyCards.filter((c) => {
      if (activeFilter === 'IT / Service & Consulting') return c.category === 'service';
      if (activeFilter === 'Product & Tech') return c.category === 'product';
      return true;
    });
    return filtered.slice(0, 8);
  }, [companyCards, activeFilter]);

  const marqueeChips = useMemo(() => {
    const base =
      liveCompanies.length >= 6
        ? liveCompanies.slice(0, 14).map((c) => ({
            name: c.name,
            tag: c.industry || 'Campus Drive',
          }))
        : MARQUEE_COMPANIES;
    return [...base, ...base];
  }, [liveCompanies]);

  const currentWorkbench =
    WORKBENCH_PREVIEWS.find((w) => w.id === activeWorkbench) || WORKBENCH_PREVIEWS[0];

  const filters: Array<'ALL' | 'IT / Service & Consulting' | 'Product & Tech'> = [
    'ALL',
    'IT / Service & Consulting',
    'Product & Tech',
  ];

  return (
    <div className="hp-root">

      {/* ── HERO ──────────────────────────────────────────── */}
      <section className="hp-hero-wrapper">
        <MeteorsBackground />

        <div className="hp-hero">
          <div className="hp-hero-inner">

            {/* Left — Clear Full-Product Value Proposition */}
            <div>
              <div className="hp-hero-tag">
                <span className="hp-hero-tag-dot" />
                Placement Intelligence Operating System
              </div>
              <h1 className="hp-hero-h1">
                Crack <span className="hp-hero-highlight">Campus Drives.</span><br />
                <span className="hp-hero-highlight">Practice Real</span> <em>Workflows.</em>
              </h1>
              <p className="hp-hero-sub">
                One workspace for your entire placement season: company OA paper archives,
                proctored blueprint mock exams, an in-browser Coding &amp; DSA studio, aptitude
                cheatcodes, interview prep, and verified fresher jobs. Start free — unlock a
                single drive from ₹59 or all archives from ₹129/mo.
              </p>

              <div className="hp-hero-actions">
                <Link to="/companies" className="hp-btn-solid">
                  Explore Companies <ArrowRight size={14} />
                </Link>
                <Link to="/technical" className="hp-btn-outline">
                  <Terminal size={14} /> Try Coding &amp; DSA Free
                </Link>
                <Link to="/pricing" className="hp-btn-outline">
                  See Plans
                </Link>
              </div>

              {/* Verified & Live Metrics Strip (Zero fabricated numbers) */}
              <div className="hp-hero-stats">
                <div className="hp-stat-block">
                  <span className="hp-stat-num accent">
                    {liveCompanies.length > 0 ? liveCompanies.length : 'Multi'}
                  </span>
                  <span className="hp-stat-label">
                    {liveCompanies.length > 0 ? 'Live Company Hubs' : 'Company Blueprints'}
                  </span>
                </div>
                <div className="hp-stat-block">
                  <span className="hp-stat-num">140 + 150</span>
                  <span className="hp-stat-label">Coding &amp; DSA Problems</span>
                </div>
                <div className="hp-stat-block">
                  <span className="hp-stat-num">6 + 17</span>
                  <span className="hp-stat-label">Aptitude &amp; Interview Tracks</span>
                </div>
                {liveExams.length > 0 && (
                  <div className="hp-stat-block">
                    <span className="hp-stat-num">{liveExams.length}</span>
                    <span className="hp-stat-label">Active Drive Archives</span>
                  </div>
                )}
              </div>
            </div>

            {/* Right — Interactive Product Workbench Preview */}
            <div className="hp-hero-visual">
              <div className="hp-workbench" role="region" aria-label="Interactive MockFolder Product Preview">
                <div className="hp-wb-tabs" role="tablist" aria-label="Platform capabilities">
                  {WORKBENCH_PREVIEWS.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={activeWorkbench === tab.id}
                      onClick={() => setActiveWorkbench(tab.id)}
                      className={`hp-wb-tab${activeWorkbench === tab.id ? ' active' : ''}`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="hp-wb-body">
                  <div className="hp-wb-top">
                    <span className="hp-mock-card-tag">{currentWorkbench.badge}</span>
                  </div>
                  <div className="hp-wb-title">{currentWorkbench.title}</div>
                  <p className="hp-wb-sub">{currentWorkbench.subtitle}</p>

                  <ul className="hp-wb-list">
                    {currentWorkbench.bullets.map((b) => (
                      <li key={b} className="hp-wb-list-item">
                        <CheckCircle2 size={13} className="hp-wb-check" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="hp-wb-footer">
                    <div className="hp-wb-meta">
                      <span className="hp-mock-price">{currentWorkbench.footerLeft}</span>
                      <span className="hp-mock-badge">{currentWorkbench.footerRight}</span>
                    </div>
                    <Link to={currentWorkbench.ctaHref} className="hp-wb-cta">
                      {currentWorkbench.ctaLabel} <ArrowRight size={12} />
                    </Link>
                  </div>
                </div>
              </div>

              {/* 3-Step Placement Loop Summary */}
              <div className="hp-mock-card">
                <div className="hp-loop-row">
                  <div className="hp-loop-step">
                    <span className="hp-loop-num">01</span>
                    <span>Check company pattern</span>
                  </div>
                  <span className="hp-loop-sep">→</span>
                  <div className="hp-loop-step">
                    <span className="hp-loop-num">02</span>
                    <span>Drill OA, Mocks &amp; IDE</span>
                  </div>
                  <span className="hp-loop-sep">→</span>
                  <div className="hp-loop-step">
                    <span className="hp-loop-num">03</span>
                    <span>Ace Tech &amp; HR</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── MARQUEE ───────────────────────────────────────── */}
      <div className="hp-marquee-wrap">
        <div className="hp-marquee-row">
          {marqueeChips.map((c, i) => (
            <div className="hp-marquee-chip" key={`${c.name}-${i}`}>
              <span className="hp-marquee-chip-name">{c.name}</span>
              <span className="hp-marquee-chip-dot" />
              <span className="hp-marquee-chip-ctc">{c.tag}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── PLATFORM PILLARS & COMPANY CATALOG (INTERACTIVE TARGET GRID) ── */}
      <div className="relative overflow-hidden">
        <InteractiveTargetGrid />

        {/* ── FULL-STACK PLACEMENT WORKFLOW ─────────────────── */}
        <hr className="hp-section-rule relative z-1" />
        <div className="hp-section relative z-1">
          <div className="hp-section-hdr">
            <div>
              <div className="hp-label-badge">Everything Inside MockFolder</div>
              <h2 className="hp-section-title">
                <span className="hp-title-highlight">6 Core Modules. One OS.</span>
              </h2>
            </div>
            <p className="hp-section-desc">
              Most students juggle 5 different sites for past papers, timed mocks, DSA sheets,
              aptitude formulas, Core CS revision, and fresher jobs. MockFolder connects them in
              one unified workspace.
            </p>
          </div>
          <div className="hp-pillars-grid">
            {PLATFORM_PILLARS.map((p) => (
              <div className="hp-d-card" key={p.title}>
                <div className="hp-pillar-eyebrow">{p.eyebrow}</div>
                <div className={`hp-d-num ${p.metricClass}`}>{p.metric}</div>
                <div className="hp-d-title">{p.title}</div>
                <div className="hp-d-body">{p.body}</div>
                <ul className="hp-pillar-list">
                  {p.highlights.map((h) => (
                    <li key={h}>
                      <Check size={11} className="hp-pillar-check" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <Link to={p.href} className="hp-d-link">
                  {p.cta} <ArrowRight size={11} />
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* ── PAPER ARCHIVES BY COMPANY ─────────────────────── */}
        <hr className="hp-section-rule relative z-1" />
        <div className="hp-section relative z-1">
          <div className="hp-section-hdr">
            <div>
              <div className="hp-label-badge">Company Blueprints &amp; OA Archives</div>
              <h2 className="hp-section-title">
                <span className="hp-title-highlight">Browse by Company</span>
              </h2>
            </div>
            <div className="hp-filter-strip">
              {filters.map((f) => (
                <button
                  key={f}
                  type="button"
                  className={`hp-filter-btn${activeFilter === f ? ' active' : ''}`}
                  onClick={() => setActiveFilter(f)}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="hp-co-grid">
            {visibleCompanies.map((co) => (
              <Link
                key={co.slug}
                to={`/companies/${co.slug}`}
                className="hp-co-card"
                style={{ '--co-accent': co.accent } as React.CSSProperties}
              >
                <div className="hp-co-top">
                  <span className="hp-co-abbr">{co.abbr}</span>
                  <span className="hp-co-badge">{co.badge}</span>
                </div>
                <div className="hp-co-name">{co.name}</div>
                <div className="hp-co-pattern">{co.sections}</div>
                <div className="hp-co-footer">
                  <span className="hp-co-papers">{co.examCountLabel}</span>
                  <span className="hp-co-cta">View Blueprint <ArrowRight size={11} /></span>
                </div>
              </Link>
            ))}
          </div>

          <div className="hp-see-all">
            <Link to="/companies" className="hp-see-all-link">
              {liveCompanies.length > 0
                ? `Explore All ${liveCompanies.length} Company Profiles`
                : 'Explore All Company Blueprints'}{' '}
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>

      {/* ── TRANSPARENT PRICING SNAPSHOT ────────────────────── */}
      <hr className="hp-section-rule" />
      <div className="hp-section">
        <div className="hp-section-hdr">
          <div>
            <div className="hp-label-badge">Honest, Transparent Pricing</div>
            <h2 className="hp-section-title">
              <span className="hp-title-highlight">Start Free. Upgrade Only When Needed.</span>
            </h2>
          </div>
          <p className="hp-section-desc">
            Practice Coding, DSA, Aptitude, Interview Prep, and Jobs for ₹0. Pay ₹59 only if you
            want to unlock a single specific exam drive, or go Pro/Ultra for all archives and
            proctored mock exams.
          </p>
        </div>

        <div className="hp-plans-grid">
          {LANDING_PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`hp-plan-card${plan.highlight ? ' featured' : ''}`}
            >
              <div className="hp-plan-top">
                <div className="hp-plan-head">
                  <span className="hp-plan-name">{plan.name}</span>
                  {plan.badge && <span className="hp-plan-badge">{plan.badge}</span>}
                </div>
                <div className="hp-plan-price-row">
                  <span className="hp-plan-price">{plan.price}</span>
                  <span className="hp-plan-period">{plan.period}</span>
                </div>
                <p className="hp-plan-summary">{plan.summary}</p>
              </div>

              <ul className="hp-plan-bullets">
                {plan.bullets.map((item) => (
                  <li key={item}>
                    <Check size={12} className="hp-pillar-check" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <Link
                to={plan.ctaHref}
                className={plan.highlight ? 'hp-btn-solid hp-plan-cta' : 'hp-btn-outline hp-plan-cta'}
              >
                {plan.ctaLabel} <ArrowRight size={12} />
              </Link>
            </div>
          ))}
        </div>
      </div>

      {/* ── COMMUNITY DEBRIEFS & FOR COLLEGES (TPO) BAND ──── */}
      <div className="hp-proof-band">
        <div className="hp-community-inner">
          {/* Left: Real Approved Student Interview Experiences */}
          <div className="hp-community-col">
            <div className="hp-community-hdr">
              <div>
                <div className="hp-label">Real Student Debriefs</div>
                <h3 className="hp-community-title">
                  Latest Approved Interview Reports
                  {totalExperiencesCount > 0 ? ` (${totalExperiencesCount})` : ''}
                </h3>
              </div>
              <Link to="/experiences" className="hp-d-link" style={{ marginTop: 0 }}>
                All Experiences <ArrowRight size={11} />
              </Link>
            </div>

            {liveExperiences.length > 0 ? (
              <div className="hp-exp-list">
                {liveExperiences.map((exp) => (
                  <Link to="/experiences" key={exp.id} className="hp-exp-card">
                    <div className="hp-exp-top">
                      <span className="hp-exp-company">{exp.companyName}</span>
                      <span className="hp-exp-verdict">{exp.verdict || exp.driveType || 'VERIFIED'}</span>
                    </div>
                    <div className="hp-exp-role">
                      {exp.role} · {exp.authorName}
                    </div>
                    <p className="hp-exp-snippet">
                      {exp.content.length > 130 ? `${exp.content.slice(0, 130)}…` : exp.content}
                    </p>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="hp-exp-empty">
                <p>
                  Students share round-by-round OA and interview debriefs directly from on-campus
                  and off-campus drives. Browse verified reports or contribute yours after your
                  drive.
                </p>
                <div className="hp-exp-empty-actions">
                  <Link to="/experiences" className="hp-btn-outline">
                    Browse Experiences
                  </Link>
                  <Link to="/experiences/submit" className="hp-btn-solid">
                    Share Your Drive <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Right: Fresher Jobs + Dedicated TPO Institutional Portal */}
          <div className="hp-tpo-stack">
            <div className="hp-tpo-card">
              <div className="hp-tpo-tag">
                <Building2 size={13} />
                <span>For Colleges &amp; Placement Cells (TPOs)</span>
              </div>
              <h3 className="hp-tpo-title">Run Campus CRT Mock Drives &amp; Track Batch Readiness</h3>
              <p className="hp-tpo-body">
                MockFolder includes a dedicated institutional TPO Portal for managing student
                batches, scheduling proctored CRT mock exams, auditing tab-switch reports, and
                building recruiter-ready shortlists.
              </p>
              <div className="hp-tpo-actions">
                <Link to="/contact" className="hp-btn-solid">
                  Onboard Your College <ArrowRight size={12} />
                </Link>
                <Link to="/login" className="hp-btn-outline">
                  <Users size={13} /> TPO Sign In
                </Link>
              </div>
            </div>

            <div className="hp-jobs-mini">
              <div className="hp-jobs-mini-left">
                <div className="hp-tpo-tag">
                  <Briefcase size={13} />
                  <span>
                    {activeJobsCount > 0
                      ? `${activeJobsCount} Active Fresher Openings`
                      : 'Curated Fresher Jobs & Internships'}
                  </span>
                </div>
                <p className="hp-tpo-body" style={{ marginBottom: 0 }}>
                  Filter entry-level software &amp; analyst roles with verified fresher eligibility
                  and application deadline alerts.
                </p>
              </div>
              <Link to="/jobs" className="hp-btn-outline" style={{ flexShrink: 0 }}>
                View Jobs <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* ── FAQ ───────────────────────────────────────────── */}
      <hr className="hp-section-rule" />
      <div className="hp-section">
        <div className="hp-faq-layout">
          <div className="hp-faq-left">
            <div className="hp-section-hdr" style={{ marginBottom: '1.5rem' }}>
              <div>
                <div className="hp-label">Questions</div>
                <h2 className="hp-section-title">Frequently Asked</h2>
              </div>
            </div>

            <div className="hp-faq-list">
              {FAQS.map((f, i) => (
                <div key={f.q} className={`hp-faq-item${openFaq === i ? ' open' : ''}`}>
                  <button
                    type="button"
                    className="hp-faq-btn"
                    aria-expanded={openFaq === i}
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  >
                    <span className="hp-faq-q">{f.q}</span>
                    <span className="hp-faq-icon">{openFaq === i ? '−' : '+'}</span>
                  </button>
                  {openFaq === i && (
                    <div className="hp-faq-answer">{f.a}</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div className="hp-faq-right">
            <FaqGlobe />
          </div>
        </div>
      </div>

      {/* ── CTA ───────────────────────────────────────────── */}
      <div className="hp-cta-section">
        <CtaSpotlight />

        <div className="hp-cta-eyebrow">Ready for Campus Season</div>
        <h2 className="hp-cta-h2">
          Train on Real Patterns.<br />Walk Into Every Round Ready.
        </h2>
        <p className="hp-cta-sub">
          Explore company blueprints, run timed proctored mocks, solve 140+ coding &amp; 150 DSA
          problems in the browser, and revise Core CS — all in one place.
        </p>
        <div className="hp-cta-btns">
          <Link to="/companies" className="hp-btn-solid">
            Explore Companies <ArrowRight size={14} />
          </Link>
          <Link to="/student/exams" className="hp-btn-outline">
            <GraduationCap size={14} /> Try Mock Exams
          </Link>
          <Link to="/pricing" className="hp-btn-outline">
            <Sparkles size={14} /> Compare Plans
          </Link>
        </div>
        <div className="hp-cta-trust">
          <span className="hp-cta-trust-item">
            <Archive size={13} style={{ color: 'var(--e-green)' }} />
            Free Coding, DSA &amp; Aptitude Access
          </span>
          <span className="hp-cta-trust-item">
            <CheckCircle2 size={13} style={{ color: 'var(--e-green)' }} />
            ₹59 Single Drive · ₹129 Pro All-Access
          </span>
          <span className="hp-cta-trust-item">
            <ShieldCheck size={13} style={{ color: 'var(--e-green)' }} />
            One-Time Passes · No Auto-Renewal
          </span>
        </div>
      </div>

    </div>
  );
}
