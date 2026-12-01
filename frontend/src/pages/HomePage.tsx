import { useState, useMemo } from 'react';
import { Link } from 'react-router';
import { useQuery } from '@tanstack/react-query';
import { ArrowRight, CheckCircle, Shield, Archive, Briefcase } from 'lucide-react';
import MeteorsBackground from '@/components/MeteorsBackground';
import FaqGlobe from '@/components/FaqGlobe';
import CtaSpotlight from '@/components/CtaSpotlight';
import InteractiveTargetGrid from '@/components/InteractiveTargetGrid';
import { useSeo } from '@/hooks/useSeo';
import { companyService } from '@/services/company.service';
import { examService } from '@/services/exam.service';
import { jobsService } from '@/services/jobs.service';
import '../hp-styles.css';

import {
  MARQUEE_COMPANIES,
  COMPANIES,
  FAQS,
  DELIVER,
} from '@/constants/homeData';

function classifyCompanyCategory(industry?: string, slug?: string): 'service' | 'product' {
  const s = (slug || '').toLowerCase().trim();
  const serviceSlugs = [
    'tcs', 'accenture', 'cognizant', 'infosys', 'wipro', 'capgemini', 'ibm',
    'hcl', 'tech-mahindra', 'ltimindtree', 'mphasis', 'hexaware', 'deloitte',
    'ey', 'kpmg', 'pwc', 'dxc', 'virtusa', 'coforge', 'persistent',
  ];
  if (serviceSlugs.some((k) => s === k || s.includes(k))) {
    return 'service';
  }
  const productSlugs = [
    'amazon', 'amamzon', 'google', 'microsoft', 'adobe', 'atlassian', 'cisco',
    'oracle', 'qualcomm', 'meta', 'apple', 'netflix', 'uber', 'flipkart',
    'paytm', 'razorpay', 'zoho', 'salesforce', 'nvidia', 'intel', 'samsung',
    'goldman', 'jpmorgan', 'paypal', 'intuit', 'servicenow', 'sap', 'vmware',
  ];
  if (productSlugs.some((k) => s === k || s.includes(k))) {
    return 'product';
  }
  const ind = (industry || '').toLowerCase();
  if (ind.includes('it services') || ind.includes('consulting') || ind.includes('outsourcing')) {
    return 'service';
  }
  if (
    ind.includes('product') ||
    ind.includes('e-commerce') ||
    ind.includes('cloud') ||
    ind.includes('semiconductor') ||
    ind.includes('creative') ||
    ind.includes('developer') ||
    ind.includes('networking') ||
    ind.includes('fintech') ||
    ind.includes('financial') ||
    ind.includes('banking') ||
    ind.includes('software')
  ) {
    return 'product';
  }
  return 'service';
}

function normalizeIndustryLabel(industry?: string, category?: 'service' | 'product'): string {
  const raw = (industry || '').trim();
  if (!raw || raw.toLowerCase() === 'product') {
    return category === 'product' ? 'Product & Tech' : 'Campus Recruitment';
  }
  return raw;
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
    return words.slice(0, 3).map((w) => w[0]).join('').toUpperCase();
  }
  return name.slice(0, 4).toUpperCase();
}

export default function HomePage() {
  useSeo({
    title: 'MockFolder – Placement Intelligence Operating System',
    description:
      'Prepare for campus placements with real company OA papers, proctored blueprint mock exams, a built-in Coding & DSA IDE, aptitude tracks, interview prep, and active fresher jobs.',
  });

  const [activeFilter, setActiveFilter] = useState<'ALL' | 'IT / Service' | 'Product'>('ALL');
  const [activeJobFilter, setActiveJobFilter] = useState<'ALL' | 'INTERNSHIP' | 'JOB' | 'REMOTE' | 'FRESHER'>('ALL');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const { data: liveCompaniesData } = useQuery({
    queryKey: ['landing-live-companies'],
    queryFn: async () => {
      const res = await companyService.getCompanies(undefined, 0, 100);
      return (res.content || []).filter((c) => !c.isHidden);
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

  const { data: liveJobsData } = useQuery({
    queryKey: ['landing-live-jobs'],
    queryFn: () => jobsService.getActiveListings(),
    staleTime: 60_000,
    retry: 1,
  });

  const liveCompanies = useMemo(() => liveCompaniesData ?? [], [liveCompaniesData]);
  const liveExams = useMemo(() => liveExamsData ?? [], [liveExamsData]);
  const liveJobs = useMemo(() => liveJobsData ?? [], [liveJobsData]);

  const examCountBySlug = useMemo(() => {
    const map = new Map<string, number>();
    for (const ex of liveExams) {
      const slug = (ex.companySlug || '').toLowerCase().trim();
      if (!slug) continue;
      map.set(slug, (map.get(slug) || 0) + 1);
    }
    return map;
  }, [liveExams]);

  const companyCards = useMemo(() => {
    if (liveCompanies.length > 0) {
      return liveCompanies.map((c) => {
        const count = examCountBySlug.get(c.slug.toLowerCase()) || 0;
        const category = classifyCompanyCategory(c.industry, c.slug);
        const badge = normalizeIndustryLabel(c.industry, category);
        const rawDesc = c.description || `${c.name} recruitment pattern, syllabus & OA archives`;
        return {
          slug: c.slug,
          abbr: makeAbbr(c.name, c.slug),
          name: c.name,
          badge,
          papers: count > 0 ? `${count} Drive ${count === 1 ? 'Archive' : 'Archives'}` : 'Pattern & Syllabus',
          years: 'Syllabus & OA Questions',
          sections: rawDesc.replace(/Delloite/gi, 'Deloitte'),
          category,
          accent: '#FD4A32',
        };
      });
    }
    return COMPANIES;
  }, [liveCompanies, examCountBySlug]);

  const visible = useMemo(() => {
    const filtered = companyCards.filter((c) => {
      if (activeFilter === 'IT / Service') return c.category === 'service';
      if (activeFilter === 'Product') return c.category === 'product';
      return true;
    });
    return filtered.slice(0, 8);
  }, [companyCards, activeFilter]);

  const chips = useMemo(() => {
    const base =
      liveCompanies.length >= 6
        ? liveCompanies.slice(0, 14).map((c) => {
            const cat = classifyCompanyCategory(c.industry, c.slug);
            return {
              name: c.name,
              papers: normalizeIndustryLabel(c.industry, cat),
            };
          })
        : MARQUEE_COMPANIES;
    return [...base, ...base];
  }, [liveCompanies]);

  const filteredJobs = useMemo(() => {
    return liveJobs.filter((j) => {
      if (activeJobFilter === 'INTERNSHIP') return j.type === 'INTERNSHIP';
      if (activeJobFilter === 'JOB') return j.type === 'JOB';
      if (activeJobFilter === 'REMOTE') {
        return (
          j.location?.toLowerCase().includes('remote') ||
          j.tags?.some((t) => t.toLowerCase().includes('remote'))
        );
      }
      if (activeJobFilter === 'FRESHER') return j.experience_min === 0;
      return true;
    });
  }, [liveJobs, activeJobFilter]);

  const topJobs = useMemo(() => filteredJobs.slice(0, 3), [filteredJobs]);

  const filters: Array<'ALL' | 'IT / Service' | 'Product'> = ['ALL', 'IT / Service', 'Product'];

  return (
    <div className="hp-root">

      {/* ── HERO ──────────────────────────────────────────── */}
      <section className="hp-hero-wrapper">
        <MeteorsBackground />

        <div className="hp-hero">
          <div className="hp-hero-inner">

            {/* Left */}
            <div>
              <div className="hp-hero-tag">
                <span className="hp-hero-tag-dot" />
                Real OA Papers · Proctored Mocks · Coding &amp; Jobs
              </div>
              <h1 className="hp-hero-h1">
                The <span className="hp-hero-highlight">Actual Papers.</span><br />
                <span className="hp-hero-highlight">From Real</span> <em>Drives.</em>
              </h1>
              <p className="hp-hero-sub">
                Prepare with memory-reconstructed OA papers from TCS, Accenture, Cognizant,
                Amazon, and top campus recruiters — paired with proctored mock exams, a built-in
                Coding &amp; DSA IDE, aptitude tracks, and verified fresher jobs. Unlock any
                specific drive pass from ₹59, or all archives with Pro from ₹129/mo.
              </p>
              <div className="hp-hero-actions">
                <Link to="/companies" className="hp-btn-solid">
                  Browse Paper Archives <ArrowRight size={14} />
                </Link>
                <Link to="/technical" className="hp-btn-outline">
                  Try Coding &amp; DSA Free
                </Link>
              </div>
              <div className="hp-hero-stats">
                <div className="hp-stat-block">
                  <span className="hp-stat-num accent">
                    {liveCompanies.length > 0 ? liveCompanies.length : 'Multi'}
                  </span>
                  <span className="hp-stat-label">
                    {liveCompanies.length > 0 ? 'Live Company Hubs' : 'Company Archives'}
                  </span>
                </div>
                <div className="hp-stat-block">
                  <span className="hp-stat-num">140 + 150</span>
                  <span className="hp-stat-label">Coding &amp; DSA Problems</span>
                </div>
                <div className="hp-stat-block">
                  <span className="hp-stat-num">
                    {liveJobs.length > 0 ? liveJobs.length : '6 + 17'}
                  </span>
                  <span className="hp-stat-label">
                    {liveJobs.length > 0 ? 'Active Fresher Jobs' : 'Aptitude & Prep Tracks'}
                  </span>
                </div>
              </div>
            </div>

            {/* Right — sample paper & platform preview cards */}
            <div className="hp-hero-visual">
              <div className="hp-mock-card">
                <div className="hp-mock-card-top">
                  <span className="hp-mock-card-tag">TCS NQT — Advanced Coding</span>
                  <span className="hp-mock-card-meta">Official Drive Pattern</span>
                </div>
                <div className="hp-mock-card-title">
                  Given a string, find the longest palindromic substring...
                </div>
                <div className="hp-mock-card-sub">Memory-reconstructed · Step-by-step &amp; code solution</div>
                <div className="hp-mock-card-footer">
                  <span className="hp-mock-price">Single Drive Pass · ₹59</span>
                  <span className="hp-mock-badge">30-Day Access</span>
                </div>
              </div>

              <div className="hp-mock-card">
                <div className="hp-mock-card-top">
                  <span className="hp-mock-card-tag">Coding IDE &amp; Proctored Mocks</span>
                  <span className="hp-mock-card-meta">140 + 150 Problems</span>
                </div>
                <div className="hp-mock-card-title">
                  Run C, C++, Python &amp; Java in-browser + timed 90–190m blueprint mocks
                </div>
                <div className="hp-mock-card-sub">6 Aptitude Tracks · 17 Core CS &amp; HR Interview Guides</div>
                <div className="hp-mock-card-footer">
                  <span className="hp-mock-price">Free Practice · Pro ₹129/mo</span>
                  <span className="hp-mock-badge">All Archives</span>
                </div>
              </div>

              <Link to="/jobs" className="hp-mock-card hp-mock-card-float" style={{ textDecoration: 'none' }}>
                <div className="hp-mock-placed-row">
                  <div className="hp-mock-avatar">
                    <Briefcase size={14} />
                  </div>
                  <div>
                    <div className="hp-mock-name">
                      {liveJobs.length > 0
                        ? `${liveJobs.length} Active Fresher Openings`
                        : 'Fresher Jobs & Internships'}
                    </div>
                    <div className="hp-mock-role">Verified entry-level roles &amp; deadline alerts</div>
                  </div>
                  <div className="hp-mock-pkg">Explore →</div>
                </div>
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* ── MARQUEE ───────────────────────────────────────── */}
      <div className="hp-marquee-wrap">
        <div className="hp-marquee-row">
          {chips.map((c, i) => (
            <div className="hp-marquee-chip" key={`${c.name}-${i}`}>
              <span className="hp-marquee-chip-name">{c.name}</span>
              <span className="hp-marquee-chip-dot" />
              <span className="hp-marquee-chip-ctc">{c.papers}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── ARCHIVE FEATURES & COMPANY CATALOG (INTERACTIVE TARGET GRID) ── */}
      <div className="relative overflow-hidden">
        <InteractiveTargetGrid />

        {/* ── WHAT WE DELIVER ───────────────────────────────── */}
        <hr className="hp-section-rule relative z-1" />
        <div className="hp-section relative z-1">
          <div className="hp-section-hdr">
            <div>
              <div className="hp-label-badge">What's Inside MockFolder</div>
              <h2 className="hp-section-title">
                <span className="hp-title-highlight">Past Papers. Mocks. Code.</span>
              </h2>
            </div>
            <p className="hp-section-desc">
              Everything you need for campus placement drives in one place — past OA question
              sets, proctored mock blueprints, a browser Coding &amp; DSA studio, and fresher job
              openings.
            </p>
          </div>
          <div className="hp-deliver-grid">
            {DELIVER.map((d) => (
              <div className="hp-d-card" key={d.title}>
                <div className={`hp-d-num ${d.numClass}`}>{d.num}</div>
                <div className="hp-d-title">{d.title}</div>
                <div className="hp-d-body">{d.body}</div>
                <Link to={d.href} className="hp-d-link">
                  {d.cta} <ArrowRight size={11} />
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
              <div className="hp-label-badge">Paper Archives</div>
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
            {visible.map((co) => (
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
                <div className="hp-co-pkg">{co.papers}</div>
                <div className="hp-co-pattern">{co.sections}</div>
                <div className="hp-co-footer">
                  <span className="hp-co-papers">{co.years}</span>
                  <span className="hp-co-cta">View Archive <ArrowRight size={11} /></span>
                </div>
              </Link>
            ))}
          </div>

          <div className="hp-see-all">
            <Link to="/companies" className="hp-see-all-link">
              {liveCompanies.length > 0
                ? `See All ${liveCompanies.length} Company Archives`
                : 'See All Company Archives'}{' '}
              <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </div>

      {/* ── FRESHER JOBS HIGHLIGHT BAND ───────────────────── */}
      <div className="hp-proof-band hp-jobs-band">
        <div className="hp-jobs-bg-aura" aria-hidden="true" />
        <div className="hp-jobs-bg-grid" aria-hidden="true" />

        <div className="hp-proof-inner hp-jobs-inner">
          <div className="hp-jobs-summary">
            <div className="hp-jobs-pill">
              <span className="hp-hero-tag-dot" />
              Live Fresher Board
            </div>
            <div className="hp-proof-stat-num">
              {liveJobs.length > 0 ? liveJobs.length : 'Jobs'}
            </div>
            <div className="hp-proof-stat-label">
              {liveJobs.length > 0
                ? 'Active fresher & internship openings with verified eligibility and deadline alerts.'
                : 'Curated fresher & internship openings with verified eligibility and deadline alerts.'}
            </div>
            <div className="hp-proof-tags" style={{ marginTop: '1rem', marginBottom: '1.25rem' }}>
              {(
                [
                  { id: 'ALL', label: 'All Openings' },
                  { id: 'FRESHER', label: 'Fresher Eligible' },
                  { id: 'INTERNSHIP', label: 'Internships' },
                  { id: 'JOB', label: 'Full-Time' },
                  { id: 'REMOTE', label: 'Remote' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setActiveJobFilter(f.id)}
                  className={`hp-job-filter-btn${activeJobFilter === f.id ? ' active' : ''}`}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <Link to="/jobs" className="hp-btn-solid">
              Explore All Jobs <ArrowRight size={14} />
            </Link>
          </div>

          <div className="hp-jobs-cards-col">
            <div className="hp-jobs-cards-hdr">
              <span className="hp-label" style={{ marginBottom: 0 }}>
                {activeJobFilter === 'ALL'
                  ? 'Latest Fresher Openings'
                  : `${filteredJobs.length} Matching Openings`}
              </span>
              <Link to="/jobs" className="hp-d-link" style={{ marginTop: 0 }}>
                View All <ArrowRight size={11} />
              </Link>
            </div>

            {topJobs.length > 0 ? (
              <div className="hp-job-list">
                {topJobs.map((job) => {
                  const hasSpecificPay =
                    job.stipend_or_salary &&
                    !/competitive|market standard|not disclosed/i.test(job.stipend_or_salary);
                  return (
                    <Link to="/jobs" key={job.id} className="hp-job-row">
                      <div className="hp-job-row-top">
                        <span className="hp-job-company">{job.company_name}</span>
                        <span className="hp-job-badge">{job.type}</span>
                      </div>
                      <div className="hp-job-title">{job.title}</div>
                      <div className="hp-job-meta">
                        <span>{job.location}</span>
                        {hasSpecificPay && <span>· {job.stipend_or_salary}</span>}
                        {job.experience_min === 0 && <span>· Fresher Eligible</span>}
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : liveJobs.length > 0 ? (
              <div className="hp-proof-quote">
                <p className="hp-proof-quote-text" style={{ marginBottom: 0 }}>
                  No openings match this filter right now. Switch back to All Openings or view the
                  full Jobs board.
                </p>
              </div>
            ) : (
              <div className="hp-proof-quote">
                <p className="hp-proof-quote-text" style={{ marginBottom: 0 }}>
                  Filter entry-level software engineering, analyst, and internship openings with
                  fresher eligibility checks and closing-soon deadline badges.
                </p>
              </div>
            )}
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

        <div className="hp-cta-eyebrow">Access the Platform</div>
        <h2 className="hp-cta-h2">
          Practice the Actual Papers.<br />Not Random Questions.
        </h2>
        <p className="hp-cta-sub">
          Browse company syllabi, practice Coding &amp; Aptitude free, unlock any specific drive
          paper from ₹59, or get all archives &amp; blueprint mock exams with Pro from ₹129/mo.
        </p>
        <div className="hp-cta-btns">
          <Link to="/companies" className="hp-btn-solid">
            Browse Paper Archives <ArrowRight size={14} />
          </Link>
          <Link to="/pricing" className="hp-btn-outline">
            See Pricing
          </Link>
        </div>
        <div className="hp-cta-trust">
          <span className="hp-cta-trust-item">
            <Archive size={13} style={{ color: 'var(--e-green)' }} />
            Free Coding, DSA &amp; Aptitude Access
          </span>
          <span className="hp-cta-trust-item">
            <CheckCircle size={13} style={{ color: 'var(--e-green)' }} />
            ₹59 Single Drive · ₹129 Pro All-Access
          </span>
          <span className="hp-cta-trust-item">
            <Shield size={13} style={{ color: 'var(--e-green)' }} />
            One-Time Passes · No Auto-Renewal
          </span>
        </div>
      </div>

    </div>
  );
}
