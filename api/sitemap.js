import { createClient } from '@supabase/supabase-js';

const APTITUDE_CATEGORIES = [
  'arithmetic-aptitude',
  'data-interpretation',
  'logical-reasoning',
  'verbal-reasoning',
  'verbal-ability',
  'nonverbal-reasoning',
];

const CORE_ROUTES = [
  { path: '/', changefreq: 'daily', priority: '1.0' },
  { path: '/companies', changefreq: 'daily', priority: '0.9' },
  { path: '/questions', changefreq: 'daily', priority: '0.9' },
  { path: '/jobs', changefreq: 'daily', priority: '0.9' },
  { path: '/technical', changefreq: 'weekly', priority: '0.9' },
  { path: '/technical?track=campus-dsa', changefreq: 'weekly', priority: '0.8' },
  { path: '/technical?track=sql', changefreq: 'weekly', priority: '0.8' },
  { path: '/technical?track=mcqs', changefreq: 'weekly', priority: '0.8' },
  { path: '/interview-prep', changefreq: 'weekly', priority: '0.8' },
  { path: '/experiences', changefreq: 'daily', priority: '0.8' },
  { path: '/pricing', changefreq: 'monthly', priority: '0.7' },
  { path: '/about', changefreq: 'monthly', priority: '0.5' },
  { path: '/contact', changefreq: 'monthly', priority: '0.5' },
  { path: '/privacy-policy', changefreq: 'monthly', priority: '0.3' },
  { path: '/terms-and-conditions', changefreq: 'monthly', priority: '0.3' },
  { path: '/refund-policy', changefreq: 'monthly', priority: '0.3' },
];

function escapeXml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function resolveOrigin(req) {
  const rawHost = req.headers?.['x-forwarded-host'] || req.headers?.host || '';
  const host = typeof rawHost === 'string' ? rawHost.split(',')[0].trim() : '';
  const rawProto = req.headers?.['x-forwarded-proto'];
  const proto = rawProto === 'http' ? 'http' : 'https';
  if (host && /^[a-zA-Z0-9.-]+(?::[0-9]{1,5})?$/.test(host) && !host.startsWith('localhost')) {
    return `${proto}://${host}`;
  }
  return 'https://mockfolder.com';
}

function formatLastMod(ts) {
  if (!ts) return null;
  const d = new Date(ts);
  if (Number.isNaN(d.getTime())) return null;
  return d.toISOString().split('T')[0];
}

export function buildSitemapXml(origin, { companies = [], topics = [], problems = [] } = {}) {
  const seen = new Set();
  const entries = [];

  const pushEntry = ({ loc, lastmod = null, changefreq = 'weekly', priority = '0.7' }) => {
    if (!loc || seen.has(loc)) return;
    seen.add(loc);
    entries.push({ loc, lastmod, changefreq, priority });
  };

  for (const r of CORE_ROUTES) {
    pushEntry({
      loc: `${origin}${r.path}`,
      changefreq: r.changefreq,
      priority: r.priority,
    });
  }

  for (const cat of APTITUDE_CATEGORIES) {
    pushEntry({
      loc: `${origin}/aptitude/${encodeURIComponent(cat)}`,
      changefreq: 'weekly',
      priority: '0.8',
    });
  }

  for (const c of companies) {
    if (!c?.slug) continue;
    const encodedSlug = encodeURIComponent(String(c.slug).trim());
    pushEntry({
      loc: `${origin}/companies/${encodedSlug}`,
      lastmod: formatLastMod(c.updated_at),
      changefreq: 'weekly',
      priority: '0.9',
    });
    pushEntry({
      loc: `${origin}/companies/${encodedSlug}/oldpapers`,
      lastmod: formatLastMod(c.updated_at),
      changefreq: 'weekly',
      priority: '0.8',
    });
  }

  for (const t of topics) {
    if (!t?.id || !t?.category_slug || t.category_slug === 'technical-aptitude') continue;
    pushEntry({
      loc: `${origin}/aptitude/${encodeURIComponent(String(t.category_slug).trim())}/topic/${encodeURIComponent(String(t.id).trim())}`,
      changefreq: 'weekly',
      priority: '0.7',
    });
  }

  for (const p of problems) {
    if (!p?.id) continue;
    pushEntry({
      loc: `${origin}/technical/solve/${encodeURIComponent(String(p.id).trim())}`,
      lastmod: formatLastMod(p.updated_at),
      changefreq: 'monthly',
      priority: '0.6',
    });
  }

  const urlBlocks = entries
    .map((e) => {
      const lastmodTag = e.lastmod ? `\n    <lastmod>${escapeXml(e.lastmod)}</lastmod>` : '';
      return `  <url>\n    <loc>${escapeXml(e.loc)}</loc>${lastmodTag}\n    <changefreq>${escapeXml(e.changefreq)}</changefreq>\n    <priority>${escapeXml(e.priority)}</priority>\n  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlBlocks}\n</urlset>\n`;
}

export default async function handler(req, res) {
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const origin = resolveOrigin(req);
  const cleanEnv = (val) => (val ? String(val).replace(/^["']|["']$/g, '').trim() : '');
  const supabaseUrl = cleanEnv(process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL);
  const supabaseKey = cleanEnv(
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
      process.env.SUPABASE_SERVICE_KEY ||
      process.env.SUPABASE_ANON_KEY ||
      process.env.VITE_SUPABASE_ANON_KEY
  );

  let companies = [];
  let topics = [];
  let problems = [];

  if (supabaseUrl && supabaseKey) {
    try {
      const supabase = createClient(supabaseUrl, supabaseKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      });

      const [compRes, topicRes, probRes] = await Promise.all([
        supabase
          .from('companies')
          .select('slug, updated_at')
          .or('is_deleted.is.null,is_deleted.eq.false')
          .or('is_hidden.is.null,is_hidden.eq.false')
          .limit(1000),
        supabase
          .from('aptitude_topics')
          .select('id, category_slug')
          .or('is_hidden.is.null,is_hidden.eq.false')
          .neq('category_slug', 'technical-aptitude')
          .limit(1000),
        supabase
          .from('technical_problems')
          .select('id, updated_at')
          .or('is_deleted.is.null,is_deleted.eq.false')
          .or('is_hidden.is.null,is_hidden.eq.false')
          .limit(2000),
      ]);

      if (!compRes.error && Array.isArray(compRes.data)) companies = compRes.data;
      if (!topicRes.error && Array.isArray(topicRes.data)) topics = topicRes.data;
      if (!probRes.error && Array.isArray(probRes.data)) problems = probRes.data;
    } catch (err) {
      console.warn('[api/sitemap] Supabase query fallback:', err?.message || err);
    }
  }

  const xml = buildSitemapXml(origin, { companies, topics, problems });

  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, s-maxage=3600, stale-while-revalidate=86400');
  return res.status(200).send(xml);
}
