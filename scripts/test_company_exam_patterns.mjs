import fs from 'fs';
import crypto from 'crypto';
import assert from 'node:assert/strict';
import { createRequire } from 'module';

const require = createRequire(import.meta.url);
const { createClient } = require('../frontend/node_modules/@supabase/supabase-js');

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

const adminEnv = loadEnv('.env');
const frontendEnv = loadEnv('frontend/.env');

const sbAdmin = createClient(adminEnv.SUPABASE_URL, adminEnv.SUPABASE_SERVICE_ROLE_KEY);
const sbAnon = createClient(frontendEnv.VITE_SUPABASE_URL, frontendEnv.VITE_SUPABASE_ANON_KEY);

async function runTests() {
  console.log('=== Testing Company Exam Patterns & Live Supabase RPC Integrity ===');

  const { data: companies, error: compErr } = await sbAdmin
    .from('companies')
    .select('id,name,slug,is_deleted')
    .eq('is_deleted', false)
    .order('slug');
  assert.ifError(compErr);
  assert.ok(companies.length >= 39, `Expected >= 39 active companies, got ${companies.length}`);

  const { data: exams, error: examErr } = await sbAdmin
    .from('exams')
    .select('id,company_slug,name,badge,content,is_deleted')
    .eq('is_deleted', false)
    .order('company_slug');
  assert.ifError(examErr);

  const hashes = new Set();

  for (const comp of companies) {
    const row = exams.find((e) => e.company_slug === comp.slug);
    assert.ok(row, `Missing active exam for ${comp.slug}`);

    // No Draft / placeholder badges
    assert.ok(row.badge && row.badge.trim().length > 0, `Empty badge for ${comp.slug}`);
    assert.notEqual(row.badge.trim().toLowerCase(), 'draft', `Badge still "Draft" for ${comp.slug}`);
    assert.ok(!row.badge.toLowerCase().includes('[draft]'), `Hidden draft badge on ${comp.slug}`);

    // Uniqueness check
    const content = (row.content || '').trim();
    assert.ok(content.length >= 1800, `Content too short (${content.length}) for ${comp.slug}`);
    const hash = crypto.createHash('md5').update(content).digest('hex');
    assert.ok(!hashes.has(hash), `Duplicate exam content hash found on ${comp.slug}`);
    hashes.add(hash);

    // Structural & DOMPurify safety checks
    assert.ok(content.includes('<h1>'), `Missing <h1> for ${comp.slug}`);
    assert.ok(content.includes('<table><thead>'), `Missing section/stage tables for ${comp.slug}`);
    assert.ok(content.includes('<h2>Sources &amp; References</h2>'), `Missing Sources section for ${comp.slug}`);
    assert.ok(!/style="/i.test(content), `Inline style attribute should not exist for ${comp.slug}`);
    assert.ok(!content.includes('vertexaisearch.cloud.google.com'), `Unresolved redirect URL found for ${comp.slug}`);

    // Source link verification (>= 2 distinct https:// links)
    const links = [...content.matchAll(/<a href="(https:\/\/[^"]+)"/g)].map((m) => m[1]);
    assert.ok(links.length >= 2, `Expected >= 2 verified HTTPS source links for ${comp.slug}, got ${links.length}`);
    assert.equal(new Set(links).size, links.length, `Duplicate source links in ${comp.slug}`);
  }

  // Verify anon RPC compatibility across sample companies + full sweep
  for (const comp of companies) {
    const { data: rpcRows, error: rpcErr } = await sbAnon.rpc('get_secure_exams_by_company', {
      p_company_slug: comp.slug,
      p_user_email: null,
    });
    assert.ifError(rpcErr);
    assert.ok(rpcRows && rpcRows.length >= 1, `Anon RPC returned no rows for ${comp.slug}`);
    const rpcMatch = rpcRows.find((r) => !r.is_deleted && r.content && r.content.includes('Sources &amp; References'));
    assert.ok(rpcMatch, `Anon RPC redacted or missed updated pattern content for ${comp.slug}`);
  }

  console.log(`PASS: All ${companies.length} companies have unique, source-verified exam patterns accessible via live anon RPC.`);
}

runTests().catch((err) => {
  console.error('VERDICT: FAIL -', err.message || err);
  process.exit(1);
});
