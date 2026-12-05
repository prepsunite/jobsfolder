import fs from 'fs';
import crypto from 'crypto';
import { createRequire } from 'module';
import { buildExamPatternHtml } from './patterns/html_builder.mjs';
import { BATCH_1_PATTERNS } from './patterns/batch1_it_services.mjs';
import { BATCH_2_PATTERNS } from './patterns/batch2_engineering_consulting.mjs';
import { BATCH_3_PATTERNS } from './patterns/batch3_product_fintech.mjs';
import { BATCH_4_PATTERNS } from './patterns/batch4_deeptech_systems.mjs';

const require = createRequire(import.meta.url);
const { createClient } = require('../../frontend/node_modules/@supabase/supabase-js');

const ALL_PATTERNS = [
  ...BATCH_1_PATTERNS,
  ...BATCH_2_PATTERNS,
  ...BATCH_3_PATTERNS,
  ...BATCH_4_PATTERNS,
];

function loadEnv(path) {
  return Object.fromEntries(
    fs.readFileSync(path, 'utf8')
      .split(/\r?\n/)
      .filter(Boolean)
      .filter((l) => !l.startsWith('#'))
      .map((l) => {
        const i = l.indexOf('=');
        return [l.slice(0, i).trim(), l.slice(i + 1).trim().replace(/^['"]|['"]$/g, '')];
      })
  );
}

const applyMode = process.argv.includes('--apply');
const env = loadEnv('.env');
const sb = createClient(env.SUPABASE_URL, env.SUPABASE_SERVICE_ROLE_KEY);

async function main() {
  // 1. Validate local pattern bank integrity
  const slugSet = new Set();
  const hashSet = new Set();
  const renderedBySlug = new Map();

  for (const spec of ALL_PATTERNS) {
    if (slugSet.has(spec.slug)) {
      throw new Error(`Duplicate spec slug: ${spec.slug}`);
    }
    slugSet.add(spec.slug);
    const html = buildExamPatternHtml(spec);
    const hash = crypto.createHash('md5').update(html).digest('hex');
    if (hashSet.has(hash)) {
      throw new Error(`Duplicate rendered HTML detected for ${spec.slug}`);
    }
    hashSet.add(hash);
    renderedBySlug.set(spec.slug, { html, badge: spec.badge, sources: spec.sources.length });
  }

  console.log(`Validated ${renderedBySlug.size} unique company exam pattern payloads.`);

  // 2. Load active exams and companies from Supabase
  const { data: companies, error: compErr } = await sb
    .from('companies')
    .select('id,name,slug,is_deleted,is_hidden')
    .eq('is_deleted', false);
  if (compErr) throw compErr;

  const { data: exams, error: examErr } = await sb
    .from('exams')
    .select('id,company_slug,name,badge,content,is_deleted')
    .eq('is_deleted', false);
  if (examErr) throw examErr;

  const activeExamBySlug = new Map();
  for (const ex of exams) {
    activeExamBySlug.set(ex.company_slug, ex);
  }

  const missingInBank = companies
    .map((c) => c.slug)
    .filter((slug) => !renderedBySlug.has(slug));
  if (missingInBank.length > 0) {
    throw new Error(`Missing pattern specs for active companies: ${missingInBank.join(', ')}`);
  }

  console.log(`Matched all ${companies.length} active companies with active exams (${exams.length} rows).`);

  // 3. Dry run or Apply updates safely (preserving paper_tabs, old_papers, price, name, is_public_exam)
  let updated = 0;
  for (const [slug, payload] of renderedBySlug.entries()) {
    const existing = activeExamBySlug.get(slug);
    if (!existing) {
      throw new Error(`No active exam row found in DB for slug: ${slug}`);
    }

    if (!applyMode) {
      console.log(
        `[DRY-RUN] ${slug.padEnd(20)} | id=${existing.id} | badge: ${existing.badge} -> ${payload.badge} | len: ${(existing.content || '').length} -> ${payload.html.length} | sources=${payload.sources}`
      );
      continue;
    }

    const { error: updErr } = await sb
      .from('exams')
      .update({
        content: payload.html,
        badge: payload.badge,
        updated_at: new Date().toISOString(),
      })
      .eq('id', existing.id)
      .eq('is_deleted', false);

    if (updErr) {
      throw new Error(`Failed updating ${slug} (${existing.id}): ${updErr.message}`);
    }
    updated++;
  }

  if (applyMode) {
    console.log(`SUCCESS: Updated ${updated} active company exams in Supabase.`);
  } else {
    console.log(`DRY-RUN COMPLETE. Re-run with --apply to write ${renderedBySlug.size} rows.`);
  }
}

main().catch((err) => {
  console.error('FATAL:', err.message || err);
  process.exit(1);
});
