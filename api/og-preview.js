import { createClient } from '@supabase/supabase-js';
import { handleBotRender } from './_botRender.js';
import { handleGoogleAuthStart, handleGoogleAuthCallback } from './_googleAuth.js';

// Pre-seeded fallback data for instantaneous response without DB lag
const KNOWN_COMPANIES = {
  tcs: {
    name: 'Tata Consultancy Services (TCS)',
    shortName: 'TCS',
    logoUrl: 'https://logo.clearbit.com/tcs.com',
    industry: 'IT Services & Consulting',
    desc: 'TCS NQT, Ninja, and Digital campus placement papers, test pattern, solved aptitude questions, and candidate interview experiences.',
  },
  accenture: {
    name: 'Accenture',
    shortName: 'Accenture',
    logoUrl: 'https://logo.clearbit.com/accenture.com',
    industry: 'Consulting & Technology',
    desc: 'Accenture ASE & AAEA recruitment drive syllabus, cognitive aptitude tests, technical MCQ papers, and coding round questions.',
  },
  amazon: {
    name: 'Amazon',
    shortName: 'Amazon',
    logoUrl: 'https://logo.clearbit.com/amazon.com',
    industry: 'E-commerce & Cloud Computing',
    desc: 'Amazon SDE & Support Engineer campus recruitment papers, coding assessments, Leadership Principles interview questions, and transcripts.',
  },
  amamzon: {
    name: 'Amazon',
    shortName: 'Amazon',
    logoUrl: 'https://logo.clearbit.com/amazon.com',
    industry: 'E-commerce & Cloud Computing',
    desc: 'Amazon SDE & Support Engineer campus recruitment papers, coding assessments, Leadership Principles interview questions, and transcripts.',
  },
  infosys: {
    name: 'Infosys',
    shortName: 'Infosys',
    logoUrl: 'https://logo.clearbit.com/infosys.com',
    industry: 'Digital Services & Consulting',
    desc: 'Infosys Specialist Programmer (SP) and DSE recruitment drive papers, pseudocode tests, mathematical reasoning, and interview transcripts.',
  },
  cognizant: {
    name: 'Cognizant',
    shortName: 'Cognizant',
    logoUrl: 'https://logo.clearbit.com/cognizant.com',
    industry: 'IT Services',
    desc: 'Cognizant GenC, GenC Elevate, and GenC Next online assessment patterns, previous papers, and round-wise interview preparation.',
  },
  capgemini: {
    name: 'Capgemini',
    shortName: 'Capgemini',
    logoUrl: 'https://logo.clearbit.com/capgemini.com',
    industry: 'Consulting & Technology Services',
    desc: 'Capgemini Excellence Drive previous papers, game-based aptitude questions, pseudocode rounds, and technical interview feedback.',
  },
  wipro: {
    name: 'Wipro',
    shortName: 'Wipro',
    logoUrl: 'https://logo.clearbit.com/wipro.com',
    industry: 'IT Services & Consulting',
    desc: 'Wipro Elite NTH & Turbo campus recruitment tests, quantitative questions, essay writing guidelines, and technical interview logs.',
  },
};

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeHost(rawHost) {
  if (!rawHost || typeof rawHost !== 'string') return 'mockfolder.com';
  const trimmed = rawHost.trim();
  if (/^[a-zA-Z0-9.-]+(?::[0-9]{1,5})?$/.test(trimmed)) {
    return trimmed;
  }
  return 'mockfolder.com';
}

function sanitizeProto(rawProto) {
  if (rawProto === 'http') return 'http';
  return 'https';
}

function isSafeUrl(urlStr) {
  if (!urlStr || typeof urlStr !== 'string') return false;
  try {
    const parsed = new URL(urlStr);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export default async function handler(req, res) {
  if (req.query?.oauth === 'start') return handleGoogleAuthStart(req, res);
  if (req.query?.oauth === 'callback') return handleGoogleAuthCallback(req, res);
  const mode = typeof req.query.mode === 'string' ? req.query.mode : '';
  const type = typeof req.query.type === 'string' ? req.query.type : 'company';
  if (mode === 'bot' || ['home', 'aptitude-topic', 'problem', 'jobs'].includes(type)) {
    return handleBotRender(req, res);
  }
  const rawSlug = typeof req.query.slug === 'string' ? req.query.slug : '';
  const rawId = typeof req.query.id === 'string' ? req.query.id : '';

  // Sanitize route parameters to safe characters only
  const normalizedSlug = rawSlug.toLowerCase().trim().replace(/[^a-z0-9_-]/g, '');
  const normalizedId = rawId.trim().replace(/[^a-zA-Z0-9_-]/g, '');

  // Resolve actual live host dynamically and sanitize against header injection
  const host = sanitizeHost(req.headers['x-forwarded-host'] || req.headers.host);
  const proto = sanitizeProto(req.headers['x-forwarded-proto']);
  const baseUrl = `${proto}://${host}`;

  const defaultSquareLogo = `${baseUrl}/og-logo.png`;
  let title = 'MockFolder – Placement Intelligence Operating System';
  let description =
    'Master campus recruitment with authentic memory-based OA papers, solved questions, and real interview experiences across 50+ hiring giants.';
  let imageUrl = defaultSquareLogo;
  let pageUrl = baseUrl;
  let imageWidth = '400';
  let imageHeight = '400';

  // 1. Company Route Preview (/companies/:slug and /companies/:slug/oldpapers)
  if (type === 'company' && normalizedSlug) {
    const isOldPapersTab = String(req.query.tab || '').toLowerCase() === 'oldpapers';
    pageUrl = isOldPapersTab
      ? `${baseUrl}/companies/${encodeURIComponent(normalizedSlug)}/oldpapers`
      : `${baseUrl}/companies/${encodeURIComponent(normalizedSlug)}`;

    let company = Object.prototype.hasOwnProperty.call(KNOWN_COMPANIES, normalizedSlug)
      ? KNOWN_COMPANIES[normalizedSlug]
      : null;

    if (!company) {
      try {
        const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
        const supabaseAnonKey =
          process.env.SUPABASE_ANON_KEY ||
          process.env.VITE_SUPABASE_ANON_KEY;

        if (supabaseUrl && supabaseAnonKey) {
          const supabase = createClient(supabaseUrl, supabaseAnonKey);
          const { data } = await supabase
            .from('companies')
            .select('name, slug, logo_url, description, industry')
            .eq('slug', normalizedSlug)
            .or('is_hidden.is.null,is_hidden.eq.false')
            .limit(1)
            .maybeSingle();

          if (data) {
            company = {
              name: data.name,
              shortName: data.name,
              logoUrl: data.logo_url || null,
              industry: data.industry || 'IT & Tech',
              desc: data.description || `${data.name} campus recruitment drive papers and interview patterns.`,
            };
          }
        }
      } catch (err) {
        console.warn('[og-preview] Supabase query notice:', err.message);
      }
    }

    if (company) {
      const displayName = company.shortName || company.name;
      title = `${displayName} Campus Drive 2026: OA Papers, Syllabus & Questions – MockFolder`;
      description = `Practice real memory-based OA questions, test patterns, aptitude question banks, and interview transcripts for ${company.name} on MockFolder.`;
      imageUrl = company.logoUrl || defaultSquareLogo;
    } else {
      const formattedName = normalizedSlug.toUpperCase();
      title = `${formattedName} Placement Drive 2026: Papers & Patterns – MockFolder`;
      description = `Master ${formattedName} campus recruitment drives with authentic OA papers, solved questions, and interview experiences on MockFolder.`;
      imageUrl = defaultSquareLogo;
    }
  }

  // 2. Exam Route Preview (/exam/:id)
  else if (type === 'exam' && normalizedId) {
    pageUrl = `${baseUrl}/exam/${encodeURIComponent(normalizedId)}`;
    title = 'Online Mock Assessment Drive 2026 – MockFolder';
    description =
      'Attempt full-length memory-based placement mock test with real company test patterns, aptitude, reasoning, and proctoring on MockFolder.';
    imageUrl = defaultSquareLogo;

    try {
      const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
      const supabaseAnonKey =
        process.env.SUPABASE_ANON_KEY ||
        process.env.VITE_SUPABASE_ANON_KEY;

      if (supabaseUrl && supabaseAnonKey) {
        const supabase = createClient(supabaseUrl, supabaseAnonKey);
        const { data: exam } = await supabase
          .from('mock_exams')
          .select('title, target_company, description, duration_minutes, total_marks')
          .eq('id', normalizedId)
          .in('college_id', ['PUBLIC', 'OPEN'])
          .eq('is_active', true)
          .or('is_deleted.is.null,is_deleted.eq.false')
          .limit(1)
          .maybeSingle();

        if (exam) {
          const comp = exam.target_company || 'Campus Recruitment';
          title = `${exam.title || comp + ' Mock Test 2026'} | MockFolder Assessment`;
          description =
            exam.description ||
            `Practice authentic ${comp} placement assessment (${exam.duration_minutes || 60} mins, ${exam.total_marks || 100} marks) with instant scorecard on MockFolder.`;

          const normComp = (exam.target_company || '').toLowerCase().trim();
          if (Object.prototype.hasOwnProperty.call(KNOWN_COMPANIES, normComp) && KNOWN_COMPANIES[normComp]?.logoUrl) {
            imageUrl = KNOWN_COMPANIES[normComp].logoUrl;
          }
        }
      }
    } catch (err) {
      console.warn('[og-preview] Exam query notice:', err.message);
    }
  }

  // 3. Interview Experience Route Preview (/experiences/:id)
  else if (type === 'experience' && normalizedId) {
    pageUrl = `${baseUrl}/experiences`;
    title = 'Verified Campus Interview Experience – MockFolder';
    description =
      'Explore round-by-round interview questions, technical rounds, coding problems, and candidate verdicts on MockFolder.';
    imageUrl = defaultSquareLogo;
  }

  // 4. Job Listing Route Preview (/jobs and /jobs?jobId=...)
  else if (type === 'job') {
    const rawJobId = typeof req.query.jobId === 'string' ? req.query.jobId : rawId;
    const normalizedJobId = rawJobId.trim().replace(/[^a-zA-Z0-9_-]/g, '');
    pageUrl = normalizedJobId
      ? `${baseUrl}/jobs?jobId=${encodeURIComponent(normalizedJobId)}`
      : `${baseUrl}/jobs`;
    title = 'Fresher Tech Jobs & Internships (0–1 YOE) – MockFolder';
    description =
      'Browse verified fresher software engineering jobs, campus internships, and remote roles across top tech companies on MockFolder.';
    imageUrl = defaultSquareLogo;

    if (normalizedJobId) {
      try {
        const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
        const supabaseAnonKey =
          process.env.SUPABASE_ANON_KEY ||
          process.env.VITE_SUPABASE_ANON_KEY;

        if (supabaseUrl && supabaseAnonKey) {
          const supabase = createClient(supabaseUrl, supabaseAnonKey);
          const { data: job } = await supabase
            .from('job_listings')
            .select('id, title, company_name, company_logo_url, type, location, experience_min, experience_max, stipend_or_salary, description')
            .eq('id', normalizedJobId)
            .eq('is_active', true)
            .limit(1)
            .maybeSingle();

          if (job) {
            const roleType = job.type === 'INTERNSHIP' ? 'Internship' : 'Job';
            title = `${job.title} at ${job.company_name} (${roleType}) – MockFolder`;

            const expMin = Number.isFinite(Number(job.experience_min)) ? Number(job.experience_min) : 0;
            const expMax = job.experience_max !== null && job.experience_max !== undefined ? Number(job.experience_max) : null;
            const expText =
              expMin === 0 && (expMax === null || expMax <= 1)
                ? 'Fresher (0–1 YOE)'
                : expMax !== null
                  ? `${expMin}–${expMax} YOE`
                  : `${expMin}+ YOE`;

            const cleanDesc = String(job.description || '')
              .replace(/<[^>]+>/g, ' ')
              .replace(/\s+/g, ' ')
              .trim();
            const snippet = cleanDesc.length > 140 ? `${cleanDesc.slice(0, 137)}...` : cleanDesc;
            const metaParts = [job.location, expText, job.stipend_or_salary].filter(Boolean);
            description = snippet
              ? `${metaParts.join(' • ')} — ${snippet}`
              : `${metaParts.join(' • ')} | Apply via MockFolder`;

            if (job.company_logo_url && (isSafeUrl(job.company_logo_url) || job.company_logo_url.startsWith('/'))) {
              imageUrl = job.company_logo_url;
            } else if (job.company_name) {
              const { data: comp } = await supabase
                .from('companies')
                .select('logo_url')
                .ilike('name', job.company_name.trim())
                .limit(1)
                .maybeSingle();
              if (comp?.logo_url) {
                imageUrl = comp.logo_url;
              }
            }
          }
        }
      } catch (err) {
        console.warn('[og-preview] Job query notice:', err.message);
      }
    }
  }

  // Ensure image URL is absolute and validated
  if (imageUrl.startsWith('/')) {
    imageUrl = `${baseUrl}${imageUrl}`;
  }
  if (!isSafeUrl(imageUrl)) {
    imageUrl = defaultSquareLogo;
  }
  if (!isSafeUrl(pageUrl)) {
    pageUrl = baseUrl;
  }

  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(description);
  const safeImageUrl = escapeHtml(imageUrl);
  const safePageUrl = escapeHtml(pageUrl);
  const jsonSafePageUrl = JSON.stringify(pageUrl).replace(/</g, '\\u003c');

  const html = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${safeTitle}</title>
    <meta name="description" content="${safeDesc}" />
    <link rel="canonical" href="${safePageUrl}" />

    <!-- Open Graph (WhatsApp, LinkedIn, Telegram, Facebook) -->
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="MockFolder" />
    <meta property="og:url" content="${safePageUrl}" />
    <meta property="og:title" content="${safeTitle}" />
    <meta property="og:description" content="${safeDesc}" />
    <meta property="og:image" content="${safeImageUrl}" />
    <meta property="og:image:secure_url" content="${safeImageUrl}" />
    <meta property="og:image:alt" content="${safeTitle}" />

    <!-- Twitter Card -->
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:site" content="@mockfolder" />
    <meta name="twitter:creator" content="@mockfolder" />
    <meta name="twitter:title" content="${safeTitle}" />
    <meta name="twitter:description" content="${safeDesc}" />
    <meta name="twitter:image" content="${safeImageUrl}" />

    <!-- Instant client redirect if a user opens link in a web browser directly -->
    <meta http-equiv="refresh" content="0;url=${safePageUrl}" />
  </head>
  <body style="background:#0B0D12;color:#ffffff;font-family:sans-serif;display:flex;align-items:center;justify-content:center;height:100vh;margin:0;">
    <div style="text-align:center;">
      <h2 style="color:#FD4A32;">MockFolder</h2>
      <p>Redirecting to <a href="${safePageUrl}" style="color:#ffffff;">${safeTitle}</a>...</p>
    </div>
    <script>
      (function() {
        var dest = ${jsonSafePageUrl};
        if (dest && (dest.indexOf('https://') === 0 || dest.indexOf('http://') === 0)) {
          window.location.replace(dest);
        }
      })();
    </script>
  </body>
</html>`;

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=86400');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  return res.status(200).send(html);
}
