import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';
import { BATCH_1_INTERVIEWS } from './interviews/batch1_bigtech.mjs';
import { BATCH_2_INTERVIEWS } from './interviews/batch2_fintech_ecom.mjs';
import { BATCH_3_INTERVIEWS } from './interviews/batch3_quant_semi.mjs';
import { BATCH_4_INTERVIEWS } from './interviews/batch4_auto_consulting.mjs';
import { BATCH_5_INTERVIEWS } from './interviews/batch5_it_services.mjs';
import {
  buildInterviewQaHtml,
  buildInterviewExperiencesHtml,
  validateCompanyPack,
} from './interviews/html_and_validator.mjs';

const AUDIT_ONLY = process.argv.includes('--audit-only');

for (const line of fs.readFileSync('.env', 'utf8').split(/\r?\n/)) {
  const m = line.match(/^\s*([^#=]+?)\s*=\s*(.*)\s*$/);
  if (m) process.env[m[1]] = m[2].replace(/^['"]|['"]$/g, '');
}

const ALL_PACKS = {
  ...BATCH_1_INTERVIEWS,
  ...BATCH_2_INTERVIEWS,
  ...BATCH_3_INTERVIEWS,
  ...BATCH_4_INTERVIEWS,
  ...BATCH_5_INTERVIEWS,
};

const EXPECTED_COUNT = 51;

function prettyCompanyName(name, slug) {
  if (!name) return slug;
  if (name === 'infosys') return 'Infosys';
  return name;
}

async function main() {
  const packSlugs = Object.keys(ALL_PACKS);
  console.log(`Loaded interview packs for ${packSlugs.length} company slugs.`);

  if (packSlugs.length !== EXPECTED_COUNT) {
    throw new Error(`Expected ${EXPECTED_COUNT} distinct company packs, found ${packSlugs.length}`);
  }

  const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, {
    auth: { persistSession: false },
  });

  const { data: companies, error: compErr } = await supabase
    .from('companies')
    .select('id, slug, name')
    .eq('is_deleted', false);
  if (compErr) throw new Error(`Failed to load companies: ${compErr.message}`);

  const { data: exams, error: exErr } = await supabase
    .from('exams')
    .select('id, company_id, company_slug, name, paper_tabs, is_public_exam, price')
    .eq('is_deleted', false);
  if (exErr) throw new Error(`Failed to load exams: ${exErr.message}`);

  const companyById = Object.fromEntries(companies.map((c) => [c.id, c]));
  const allErrors = [];

  for (const exam of exams) {
    const slug = (exam.company_slug || companyById[exam.company_id]?.slug || '').toLowerCase().trim();
    const companyName = prettyCompanyName(companyById[exam.company_id]?.name || slug, slug);
    const pack = ALL_PACKS[slug];
    if (!pack) {
      allErrors.push(`Missing interview pack for active exam "${exam.name}" (slug="${slug}")`);
      continue;
    }
    const errs = validateCompanyPack(slug, companyName, pack);
    allErrors.push(...errs);
  }

  if (allErrors.length > 0) {
    console.error(`\n[AUDIT FAILED] ${allErrors.length} error(s):`);
    allErrors.forEach((e) => console.error(`  ❌ ${e}`));
    process.exit(1);
  }

  console.log(`✔ [AUDIT PASS] All ${exams.length} companies passed schema, depth, parser, and safety checks.`);

  if (AUDIT_ONLY) {
    return;
  }

  let updatedCount = 0;
  const now = new Date().toISOString();
  const backupSnapshot = [];

  for (const exam of exams) {
    const slug = (exam.company_slug || companyById[exam.company_id]?.slug || '').toLowerCase().trim();
    const companyName = prettyCompanyName(companyById[exam.company_id]?.name || slug, slug);
    const pack = ALL_PACKS[slug];

    const qaId = `${slug}-interview-qa`;
    const expId = `${slug}-interview-experiences`;

    const existingTabs = Array.isArray(exam.paper_tabs) ? exam.paper_tabs : [];
    const baseTabs = existingTabs.filter((t) => t && t.id !== qaId && t.id !== expId);

    const qaTab = {
      id: qaId,
      title: 'Interview Questions & Answers',
      isFree: false,
      content: buildInterviewQaHtml(companyName, pack.qa),
      children: [],
    };

    const expTab = {
      id: expId,
      title: 'Interview Experiences',
      isFree: false,
      content: buildInterviewExperiencesHtml(companyName, pack.experiences, pack.prepBlueprint),
      children: [],
    };

    const nextTabs = [...baseTabs, qaTab, expTab];

    const { error: upErr } = await supabase
      .from('exams')
      .update({
        paper_tabs: nextTabs,
        updated_at: now,
      })
      .eq('id', exam.id);

    if (upErr) {
      throw new Error(`Failed updating exam ${slug} (${exam.id}): ${upErr.message}`);
    }

    backupSnapshot.push({
      id: exam.id,
      company_slug: slug,
      name: exam.name,
      paper_tabs: nextTabs,
    });
    updatedCount++;
    console.log(`  ✔ [${updatedCount}/${exams.length}] ${companyName} (${slug}): ${baseTabs.length} coding tabs + 2 PAID interview tabs`);
  }

  const backupPath = path.join('scripts', 'backup_exams_paper_tabs.json');
  fs.writeFileSync(backupPath, JSON.stringify(backupSnapshot, null, 2), 'utf8');
  console.log(`\n✔ Synced local backup to ${backupPath} (${backupSnapshot.length} exams).`);
}

main().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});
