#!/usr/bin/env node
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createClient } from '@supabase/supabase-js';
import { poolSectionQuestionsServer } from '../api/_examPooling.js';
import {
  BUILTIN_BLUEPRINTS,
  COMPANY_BLUEPRINT_META,
  getBlueprintForCompany,
} from '../frontend/src/services/mockExamBlueprint.service.ts';

function parseEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return {};
  const out = {};
  for (const line of fs.readFileSync(filePath, 'utf8').split(/\r?\n/)) {
    const idx = line.indexOf('=');
    if (idx > 0 && !line.trim().startsWith('#')) {
      out[line.slice(0, idx).trim()] = line.slice(idx + 1).trim().replace(/^['"]|['"]$/g, '');
    }
  }
  return out;
}

const env = {
  ...parseEnvFile('frontend/.env'),
  ...parseEnvFile('.env'),
  ...parseEnvFile('.env.vercel'),
  ...process.env,
};

const supabaseUrl = env.SUPABASE_URL || env.VITE_SUPABASE_URL;
const supabaseKey = env.SUPABASE_SERVICE_ROLE_KEY || env.VITE_SUPABASE_ANON_KEY;
assert(supabaseUrl && supabaseKey, 'Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY');

const supabaseAdmin = createClient(supabaseUrl, supabaseKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

console.log('=== Verifying All 51 Company Mock Blueprints Against Live Supabase ===');

// 1. Check all 51 active companies in DB (having exams) map cleanly via getBlueprintForCompany
const { data: dbCompanies, error: compErr } = await supabaseAdmin
  .from('companies')
  .select('id, name, slug, is_hidden')
  .or('is_hidden.is.null,is_hidden.eq.false');
assert(!compErr && Array.isArray(dbCompanies), `Failed to fetch companies: ${compErr?.message}`);

const { data: dbExams } = await supabaseAdmin
  .from('exams')
  .select('company_id, is_deleted')
  .or('is_deleted.is.null,is_deleted.eq.false');
const companiesWithExams = new Set((dbExams || []).map((e) => e.company_id));

const activeRealCompanies = dbCompanies.filter((c) => companiesWithExams.has(c.id));
assert.equal(activeRealCompanies.length, 51, `Expected 51 active companies with exams, found ${activeRealCompanies.length}`);
assert.equal(COMPANY_BLUEPRINT_META.length, 51, `Expected 51 entries in COMPANY_BLUEPRINT_META, found ${COMPANY_BLUEPRINT_META.length}`);

for (const c of activeRealCompanies) {
  const bp = getBlueprintForCompany(c.slug) || getBlueprintForCompany(c.name);
  assert(bp, `Missing mock blueprint mapping for company "${c.name}" (${c.slug})`);
}
console.log(`PASS [1/2]: All ${activeRealCompanies.length}/51 active companies resolve cleanly to a curated blueprint (${BUILTIN_BLUEPRINTS.length} total built-ins).`);

// 2. Dry-run server pooling for every single section of every company blueprint
const failures = [];
let totalSectionsTested = 0;

for (const meta of COMPANY_BLUEPRINT_META) {
  const bp = getBlueprintForCompany(meta.slug);
  assert(bp, `Missing blueprint for ${meta.slug}`);
  const usedIds = new Set();

  for (const sec of bp.sections) {
    totalSectionsTested++;
    const needed = Math.max(1, Number(sec.question_count) || 1);
    const res = await poolSectionQuestionsServer(supabaseAdmin, sec, needed, usedIds, needed);
    if (!res.questionIds || res.questionIds.length < needed) {
      failures.push(
        `[${meta.companyName} -> ${sec.name} (${sec.section_type})] requested ${needed}, got ${res.questionIds?.length || 0}`
      );
    }
  }
}

if (failures.length > 0) {
  console.error('Section pooling shortages:\n' + failures.join('\n'));
  process.exit(1);
}

console.log(`PASS [2/2]: All ${totalSectionsTested} sections across 51 company blueprints pooled 100% of target questions cleanly.`);
console.log('\nVERDICT: PASS');
