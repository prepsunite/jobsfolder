import { createClient } from '@supabase/supabase-js';

function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function stripTags(html) {
  return String(html || '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function sanitizePublicHtmlFragment(html) {
  if (!html) return '';
  return String(html)
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?>[\s\S]*?<\/style>/gi, '')
    .replace(/<iframe[\s\S]*?>[\s\S]*?<\/iframe>/gi, '')
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/javascript\s*:/gi, '');
}

function resolveBaseUrl(req) {
  const rawHost = req.headers?.['x-forwarded-host'] || req.headers?.host || '';
  const host = typeof rawHost === 'string' ? rawHost.split(',')[0].trim() : '';
  const rawProto = req.headers?.['x-forwarded-proto'];
  const proto = rawProto === 'http' ? 'http' : 'https';
  if (host && /^[a-zA-Z0-9.-]+(?::[0-9]{1,5})?$/.test(host) && !host.startsWith('localhost')) {
    return `${proto}://${host}`;
  }
  return 'https://mockfolder.com';
}

function getSupabaseClient() {
  const cleanEnv = (val) => (val ? String(val).replace(/^["']|["']$/g, '').trim() : '');
  const supabaseUrl = cleanEnv(process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL);
  const supabaseKey = cleanEnv(
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
      process.env.SUPABASE_SERVICE_KEY ||
      process.env.SUPABASE_ANON_KEY ||
      process.env.VITE_SUPABASE_ANON_KEY
  );
  if (!supabaseUrl || !supabaseKey) return null;
  return createClient(supabaseUrl, supabaseKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

function safeJsonLdScript(schema) {
  if (!schema) return '';
  const payload = JSON.stringify(schema).replace(/</g, '\\u003c');
  return `<script type="application/ld+json">${payload}</script>`;
}

function buildPageHtml({ baseUrl, canonicalUrl, title, description, bodyHtml, jsonLd }) {
  const safeTitle = escapeHtml(title);
  const safeDesc = escapeHtml(description);
  const safeCanonical = escapeHtml(canonicalUrl);
  const ogImg = escapeHtml(`${baseUrl}/og-logo.png`);

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${safeTitle}</title>
    <meta name="description" content="${safeDesc}" />
    <meta name="robots" content="index, follow" />
    <link rel="canonical" href="${safeCanonical}" />
    <link rel="icon" type="image/png" sizes="192x192" href="${escapeHtml(baseUrl)}/favicon-192.png" />
    <link rel="icon" type="image/png" sizes="48x48" href="${escapeHtml(baseUrl)}/favicon-48.png" />
    <link rel="icon" type="image/png" sizes="32x32" href="${escapeHtml(baseUrl)}/favicon-32.png" />
    <link rel="apple-touch-icon" sizes="192x192" href="${escapeHtml(baseUrl)}/favicon-192.png" />
    <link rel="shortcut icon" href="${escapeHtml(baseUrl)}/favicon.ico" />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="MockFolder" />
    <meta property="og:url" content="${safeCanonical}" />
    <meta property="og:title" content="${safeTitle}" />
    <meta property="og:description" content="${safeDesc}" />
    <meta property="og:image" content="${ogImg}" />
    <meta name="twitter:card" content="summary" />
    <meta name="twitter:title" content="${safeTitle}" />
    <meta name="twitter:description" content="${safeDesc}" />
    ${safeJsonLdScript(jsonLd)}
  </head>
  <body style="font-family:system-ui,-apple-system,sans-serif;max-width:960px;margin:0 auto;padding:24px;line-height:1.6;color:#121417;">
    <header style="border-bottom:1px solid #e9ecef;padding-bottom:12px;margin-bottom:24px;">
      <a href="${escapeHtml(baseUrl)}/" style="font-weight:800;font-size:18px;color:#FD4A32;text-decoration:none;">MockFolder</a>
      <nav aria-label="Primary" style="margin-top:8px;display:flex;gap:16px;flex-wrap:wrap;font-size:14px;">
        <a href="${escapeHtml(baseUrl)}/companies">Companies</a>
        <a href="${escapeHtml(baseUrl)}/questions">Exam Papers</a>
        <a href="${escapeHtml(baseUrl)}/aptitude/arithmetic-aptitude">Aptitude</a>
        <a href="${escapeHtml(baseUrl)}/technical">Coding &amp; DSA</a>
        <a href="${escapeHtml(baseUrl)}/interview-prep">Interview Prep</a>
        <a href="${escapeHtml(baseUrl)}/jobs">Fresher Jobs</a>
        <a href="${escapeHtml(baseUrl)}/pricing">Pricing</a>
      </nav>
    </header>
    <main>
      ${bodyHtml}
    </main>
    <footer style="border-top:1px solid #e9ecef;margin-top:32px;padding-top:16px;font-size:13px;color:#6c757d;">
      <p>MockFolder – Placement Intelligence Operating System · <a href="${escapeHtml(baseUrl)}/sitemap.xml">Sitemap</a></p>
    </footer>
  </body>
</html>`;
}

async function renderHome(baseUrl, supabase) {
  let companyLinks = '';
  if (supabase) {
    const { data } = await supabase
      .from('companies')
      .select('name, slug, is_hidden, is_deleted')
      .order('name')
      .limit(100);
    const active = Array.isArray(data)
      ? data.filter((c) => c.is_deleted !== true && c.is_hidden !== true)
      : [];
    if (active.length > 0) {
      companyLinks = `<ul>${active
        .map(
          (c) =>
            `<li><a href="${escapeHtml(baseUrl)}/companies/${encodeURIComponent(c.slug)}">${escapeHtml(c.name)} Placement Papers &amp; Pattern</a></li>`
        )
        .join('')}</ul>`;
    }
  }

  const title = 'MockFolder – Placement Intelligence Operating System';
  const description =
    'Master campus placements with authentic company OA papers, proctored mock exams, a built-in Coding & DSA IDE, 6,300+ aptitude questions, and fresher jobs.';

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'MockFolder',
      url: baseUrl,
      logo: `${baseUrl}/og-logo.png`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'MockFolder',
      url: baseUrl,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: 'MockFolder Placement Intelligence',
      applicationCategory: 'EducationalApplication',
      operatingSystem: 'Web',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'INR',
      },
    },
  ];

  const bodyHtml = `
    <h1>MockFolder – Campus Placement Intelligence Platform</h1>
    <p>${escapeHtml(description)}</p>
    <section>
      <h2>Core Placement Modules</h2>
      <ul>
        <li><a href="${escapeHtml(baseUrl)}/companies">50+ Company Recruitment Drives &amp; OA Papers</a></li>
        <li><a href="${escapeHtml(baseUrl)}/aptitude/arithmetic-aptitude">Aptitude Practice (Quant, Reasoning, Verbal, DI)</a></li>
        <li><a href="${escapeHtml(baseUrl)}/technical">Coding &amp; DSA Studio (Programming 150, Campus DSA, SQL Lab, Technical MCQs)</a></li>
        <li><a href="${escapeHtml(baseUrl)}/interview-prep">Core CS &amp; HR Interview Preparation</a></li>
        <li><a href="${escapeHtml(baseUrl)}/jobs">Verified Fresher Jobs &amp; Internships (0–1 YOE)</a></li>
      </ul>
    </section>
    ${companyLinks ? `<section><h2>Top Hiring Companies</h2>${companyLinks}</section>` : ''}
  `;

  return { canonicalUrl: `${baseUrl}/`, title, description, bodyHtml, jsonLd };
}

async function renderCompany(baseUrl, supabase, slug, tab = 'overview') {
  const cleanSlug = String(slug || '').toLowerCase().trim().replace(/[^a-z0-9_-]/g, '');
  const isOldPapersView = String(tab || '').toLowerCase() === 'oldpapers';
  const overviewUrl = `${baseUrl}/companies/${encodeURIComponent(cleanSlug)}`;
  const oldPapersUrl = `${overviewUrl}/oldpapers`;
  const canonicalUrl = isOldPapersView ? oldPapersUrl : overviewUrl;

  let company = null;
  let exams = [];
  let paperNodes = [];

  if (supabase && cleanSlug) {
    const [compRes, examRes] = await Promise.all([
      supabase
        .from('companies')
        .select('name, slug, description, industry, headquarters, about_company, is_hidden, is_deleted')
        .eq('slug', cleanSlug)
        .limit(5),
      supabase
        .from('exams')
        .select('id, name, badge, content, is_deleted')
        .eq('company_slug', cleanSlug)
        .limit(10),
    ]);
    const compRows = Array.isArray(compRes.data)
      ? compRes.data.filter((c) => c.is_deleted !== true && c.is_hidden !== true)
      : [];
    company = compRows[0] || null;
    exams = Array.isArray(examRes.data)
      ? examRes.data.filter((e) => e.is_deleted !== true).slice(0, 5)
      : [];

    const examIds = exams.map((e) => e.id).filter(Boolean);
    if (examIds.length > 0) {
      const { data: nodesData } = await supabase
        .from('paper_tab_nodes')
        .select('exam_id, title, is_free, content, is_deleted')
        .in('exam_id', examIds)
        .or('is_deleted.is.null,is_deleted.eq.false')
        .order('sort_order', { ascending: true })
        .limit(60);
      if (Array.isArray(nodesData)) {
        paperNodes = nodesData;
      }
    }
  }

  const rawName = company?.name || cleanSlug.toUpperCase() || 'Company';
  const name = rawName === rawName.toLowerCase()
    ? rawName.replace(/\b\w/g, (c) => c.toUpperCase())
    : rawName;
  const title = isOldPapersView
    ? `${name} Old Papers & Previous Year Questions with Solutions – MockFolder`
    : `${name} Old Papers, Placement Syllabus & Previous Year Questions – MockFolder`;
  const description = isOldPapersView
    ? `Download and practice ${name} old papers, memory-based previous year OA questions, coding problems, and step-by-step solutions on MockFolder.`
    : company?.description ||
      `Master ${name} campus recruitment with ${name} old papers, memory-based previous year OA questions, round patterns, and interview transcripts on MockFolder.`;

  const paperTitlesList = paperNodes
    .map((n) => String(n?.title || '').trim())
    .filter(Boolean)
    .slice(0, 30);

  const freeSampleHtml = paperNodes
    .filter((n) => n?.is_free === true && n?.content)
    .slice(0, 3)
    .map((n) => {
      const safePreview = sanitizePublicHtmlFragment(String(n.content || '')).slice(0, 4000);
      return `<section style="margin-top:20px;"><h3>Free Preview: ${escapeHtml(n.title)}</h3>${safePreview}</section>`;
    })
    .join('');

  const archiveListHtml = paperTitlesList.length > 0
    ? `<section style="margin-top:24px;"><h2>Available ${escapeHtml(name)} Old Papers &amp; Shift Sets</h2><ul>${paperTitlesList.map((t) => `<li>${escapeHtml(t)}</li>`).join('')}</ul></section>`
    : '';

  const examsHtml = exams
    .map((ex) => {
      const safeContent = sanitizePublicHtmlFragment(ex.content || '');
      return `<section style="margin-top:24px;"><h2>${escapeHtml(ex.name)} – Syllabus &amp; Pattern</h2>${safeContent}</section>`;
    })
    .join('');

  const aboutCompanyHtml = company?.about_company
    ? `<section style="margin-top:20px;">${sanitizePublicHtmlFragment(company.about_company)}</section>`
    : '';

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `${name} Old Papers & Previous Year Assessment Questions`,
      url: canonicalUrl,
      description,
      isPartOf: {
        '@type': 'WebSite',
        name: 'MockFolder',
        url: baseUrl,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: `Where can I find ${name} old papers and previous year OA questions?`,
          acceptedAnswer: {
            '@type': 'Answer',
            text: `Explore ${name} previous year old papers, section-wise exam patterns, aptitude questions, and coding problems on MockFolder at ${oldPapersUrl}.`,
          },
        },
        {
          '@type': 'Question',
          name: `What is the ${name} campus placement exam pattern and syllabus?`,
          acceptedAnswer: {
            '@type': 'Answer',
            text: stripTags(exams[0]?.content || description).slice(0, 600),
          },
        },
      ],
    },
  ];

  const bodyHtml = `
    <article>
      <h1>${escapeHtml(name)} ${isOldPapersView ? 'Old Papers &amp; Previous Year Questions' : 'Previous Year Old Papers, Pattern &amp; Syllabus'}</h1>
      <p>${escapeHtml(description)}</p>
      ${company?.industry ? `<p><strong>Industry:</strong> ${escapeHtml(company.industry)}</p>` : ''}
      <p><a href="${escapeHtml(oldPapersUrl)}">Browse ${escapeHtml(name)} Old Papers Archive</a> · <a href="${escapeHtml(overviewUrl)}">${escapeHtml(name)} Exam Syllabus</a></p>
      ${archiveListHtml}
      ${freeSampleHtml}
      ${examsHtml || '<p>Explore exam patterns, round details, and placement preparation tracks on MockFolder.</p>'}
      ${aboutCompanyHtml}
    </article>
  `;

  return { canonicalUrl, title, description, bodyHtml, jsonLd };
}

async function renderAptitudeTopic(baseUrl, supabase, categorySlug, topicId, rawPage) {
  const cleanCat = String(categorySlug || 'arithmetic-aptitude').trim().replace(/[^a-z0-9_-]/gi, '');
  const cleanTopic = String(topicId || '').trim().replace(/[^a-z0-9_-]/gi, '');
  const page = Math.max(1, parseInt(String(rawPage || '1'), 10) || 1);
  const perPage = 10;
  const offset = (page - 1) * perPage;

  const canonicalUrl =
    page > 1
      ? `${baseUrl}/aptitude/${encodeURIComponent(cleanCat)}/topic/${encodeURIComponent(cleanTopic)}?page=${page}`
      : `${baseUrl}/aptitude/${encodeURIComponent(cleanCat)}/topic/${encodeURIComponent(cleanTopic)}`;

  let topicRow = null;
  let questions = [];

  if (supabase && cleanTopic) {
    const [topicRes, qRes] = await Promise.all([
      supabase
        .from('aptitude_topics')
        .select('id, name, category_slug, description, formulas')
        .eq('id', cleanTopic)
        .limit(1)
        .maybeSingle(),
      supabase
        .from('topic_questions')
        .select('id, question_number, statement, options, difficulty, is_deleted, is_hidden')
        .eq('topic_id', cleanTopic)
        .order('question_number', { ascending: true, nullsFirst: false })
        .range(offset, offset + perPage + 10),
    ]);
    topicRow = topicRes.data || null;
    questions = Array.isArray(qRes.data)
      ? qRes.data.filter((q) => q.is_deleted !== true && q.is_hidden !== true).slice(0, perPage)
      : [];
  }

  const topicName =
    topicRow?.name || cleanTopic.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  const title =
    page > 1
      ? `${topicName} Aptitude Questions & Answers (Page ${page}) – MockFolder`
      : `${topicName} Aptitude Questions & Answers – MockFolder`;
  const description =
    topicRow?.description ||
    `Practice ${topicName} aptitude questions with step-by-step explanations and formulas for campus placements on MockFolder.`;

  const formulasHtml =
    Array.isArray(topicRow?.formulas) && topicRow.formulas.length > 0
      ? `<section><h2>Key Formulas &amp; Shortcuts</h2><ul>${topicRow.formulas
          .map((f) => `<li>${escapeHtml(String(f))}</li>`)
          .join('')}</ul></section>`
      : '';

  const questionsHtml =
    questions.length > 0
      ? `<section><h2>Practice Questions (Page ${page})</h2><ol start="${offset + 1}">${questions
          .map((q) => {
            let opts = [];
            try {
              opts = typeof q.options === 'string' ? JSON.parse(q.options) : q.options || [];
            } catch {
              opts = [];
            }
            const optsHtml = Array.isArray(opts)
              ? `<ul>${opts
                  .map((o) => `<li>${escapeHtml(typeof o === 'string' ? o : o?.text || '')}</li>`)
                  .join('')}</ul>`
              : '';
            return `<li style="margin-bottom:16px;"><div>${escapeHtml(stripTags(q.statement))}</div>${optsHtml}</li>`;
          })
          .join('')}</ol></section>`
      : '<p>Explore curated aptitude practice questions and formulas on MockFolder.</p>';

  const nextPageLink =
    questions.length === perPage
      ? `<p><a href="${escapeHtml(baseUrl)}/aptitude/${encodeURIComponent(cleanCat)}/topic/${encodeURIComponent(cleanTopic)}?page=${page + 1}">Next Page (Page ${page + 1})</a></p>`
      : '';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Quiz',
    name: `${topicName} Aptitude Practice`,
    description,
    url: canonicalUrl,
    educationalAlignment: {
      '@type': 'AlignmentObject',
      alignmentType: 'educationalSubject',
      targetName: topicName,
    },
  };

  const bodyHtml = `
    <article>
      <h1>${escapeHtml(topicName)} Aptitude Questions &amp; Answers</h1>
      <p>${escapeHtml(description)}</p>
      ${formulasHtml}
      ${questionsHtml}
      ${nextPageLink}
    </article>
  `;

  return { canonicalUrl, title, description, bodyHtml, jsonLd };
}

async function renderProblem(baseUrl, supabase, problemId) {
  const cleanId = String(problemId || '').trim().replace(/[^a-zA-Z0-9_-]/g, '');
  const canonicalUrl = `${baseUrl}/technical/solve/${encodeURIComponent(cleanId)}`;

  let prob = null;
  if (supabase && cleanId) {
    const { data } = await supabase
      .from('technical_problems')
      .select('id, title, level, category_label, description, constraints, sample_input, sample_output, track, is_hidden, is_deleted')
      .or(`id.eq.${cleanId},slug.eq.${cleanId}`)
      .limit(5);
    const activeProb = Array.isArray(data)
      ? data.filter((p) => p.is_deleted !== true && p.is_hidden !== true)
      : [];
    prob = activeProb[0] || null;
  }

  const pTitle = prob?.title || 'Coding & SQL Practice Problem';
  const title = `${pTitle} – Coding Practice – MockFolder`;
  const description = prob?.description
    ? stripTags(prob.description).slice(0, 155)
    : 'Solve campus placement coding and SQL problems in a live Monaco IDE with automated test cases on MockFolder.';

  const constraintsHtml =
    Array.isArray(prob?.constraints) && prob.constraints.length > 0
      ? `<h2>Constraints</h2><ul>${prob.constraints
          .map((c) => `<li><code>${escapeHtml(String(c))}</code></li>`)
          .join('')}</ul>`
      : '';

  const sampleHtml =
    prob?.sample_input || prob?.sample_output
      ? `<h2>Sample I/O</h2><pre>Input:\n${escapeHtml(prob.sample_input || '')}\n\nOutput:\n${escapeHtml(prob.sample_output || '')}</pre>`
      : '';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LearningResource',
    name: pTitle,
    description,
    url: canonicalUrl,
    learningResourceType: 'Practice problem',
    educationalLevel: prob?.level || 'MEDIUM',
  };

  const bodyHtml = `
    <article>
      <h1>${escapeHtml(pTitle)}</h1>
      ${prob?.level ? `<p><strong>Difficulty:</strong> ${escapeHtml(prob.level)} ${prob?.category_label ? `· <strong>Topic:</strong> ${escapeHtml(prob.category_label)}` : ''}</p>` : ''}
      <p>${escapeHtml(prob?.description || description)}</p>
      ${constraintsHtml}
      ${sampleHtml}
      <p><a href="${escapeHtml(baseUrl)}/technical">Browse All Coding &amp; DSA Problems</a></p>
    </article>
  `;

  return { canonicalUrl, title, description, bodyHtml, jsonLd };
}

async function renderJobs(baseUrl, supabase) {
  const canonicalUrl = `${baseUrl}/jobs`;
  const title = 'Fresher Tech Jobs & Internships in India (0–1 YOE) – MockFolder';
  const description =
    'Browse verified fresher software engineering jobs, campus internships, and remote roles (0–1 year experience) across top Indian tech companies and startups on MockFolder.';

  let jobs = [];
  if (supabase) {
    const { data } = await supabase
      .from('job_listings')
      .select('id, title, company_name, type, location, stipend_or_salary, description, deadline, created_at')
      .eq('is_active', true)
      .order('is_featured', { ascending: false })
      .order('created_at', { ascending: false })
      .limit(30);
    if (Array.isArray(data)) jobs = data;
  }

  const jobPostings = jobs.map((j) => {
    const isRemote = /remote|wfh|work from home/i.test(j.location || '');
    const posting = {
      '@context': 'https://schema.org',
      '@type': 'JobPosting',
      title: j.title,
      description: stripTags(j.description || `${j.title} at ${j.company_name} (${j.location})`).slice(0, 500),
      datePosted: j.created_at ? new Date(j.created_at).toISOString().split('T')[0] : undefined,
      validThrough: j.deadline ? new Date(j.deadline).toISOString() : undefined,
      employmentType: j.type === 'INTERNSHIP' ? 'INTERN' : 'FULL_TIME',
      hiringOrganization: {
        '@type': 'Organization',
        name: j.company_name,
      },
      jobLocation: {
        '@type': 'Place',
        address: {
          '@type': 'PostalAddress',
          addressLocality: j.location || 'India',
          addressCountry: 'IN',
        },
      },
    };
    if (isRemote) {
      posting.jobLocationType = 'TELECOMMUTE';
    }
    return posting;
  });

  const jobsListHtml =
    jobs.length > 0
      ? `<ul>${jobs
          .map(
            (j) =>
              `<li style="margin-bottom:12px;"><strong>${escapeHtml(j.title)}</strong> at ${escapeHtml(j.company_name)} · ${escapeHtml(j.location)} (${escapeHtml(j.type)})${j.stipend_or_salary ? ` · ${escapeHtml(j.stipend_or_salary)}` : ''}</li>`
          )
          .join('')}</ul>`
      : '<p>Explore verified fresher roles and campus internships on MockFolder.</p>';

  const bodyHtml = `
    <section>
      <h1>Fresher Tech Jobs &amp; Internships (0–1 YOE)</h1>
      <p>${escapeHtml(description)}</p>
      ${jobsListHtml}
    </section>
  `;

  return { canonicalUrl, title, description, bodyHtml, jsonLd: jobPostings };
}

export async function handleBotRender(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const baseUrl = resolveBaseUrl(req);
  const supabase = getSupabaseClient();
  const type = typeof req.query.type === 'string' ? req.query.type : 'home';

  try {
    let rendered;
    if (type === 'company') {
      rendered = await renderCompany(baseUrl, supabase, req.query.slug, req.query.tab);
    } else if (type === 'aptitude-topic') {
      rendered = await renderAptitudeTopic(
        baseUrl,
        supabase,
        req.query.category,
        req.query.topic,
        req.query.page
      );
    } else if (type === 'problem') {
      rendered = await renderProblem(baseUrl, supabase, req.query.id);
    } else if (type === 'jobs') {
      rendered = await renderJobs(baseUrl, supabase);
    } else {
      rendered = await renderHome(baseUrl, supabase);
    }

    const html = buildPageHtml({ baseUrl, ...rendered });
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
    res.setHeader('Vary', 'User-Agent');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    return res.status(200).send(html);
  } catch (err) {
    console.warn('[api/bot-render] Error:', err?.message || err);
    const fallbackHtml = buildPageHtml({
      baseUrl,
      canonicalUrl: `${baseUrl}/`,
      title: 'MockFolder – Placement Intelligence Operating System',
      description: 'Master campus placements with MockFolder.',
      bodyHtml: '<h1>MockFolder</h1><p>Campus Placement Intelligence Platform.</p>',
      jsonLd: null,
    });
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res.status(200).send(fallbackHtml);
  }
}
