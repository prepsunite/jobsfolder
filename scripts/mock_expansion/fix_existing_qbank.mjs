/**
 * Fixes existing topic_qbank files:
 *  - Trims arrays that have MORE questions than needed to exact need count
 *  - Reports broken JSON files that need regeneration
 *  - Outputs the list of still-needed topic_ids for the generation workflow
 */
import fs from 'node:fs';
import path from 'node:path';

const QBANK_DIR = path.resolve('scripts/mock_expansion/topic_qbank');
const defs = JSON.parse(fs.readFileSync('scripts/mock_expansion/topic_deficits.json', 'utf8'));

const valid = [];
const needGen = [];

for (const d of defs) {
  const filePath = path.join(QBANK_DIR, `${d.topic_id}.json`);
  if (!fs.existsSync(filePath)) {
    needGen.push(d);
    continue;
  }

  let arr;
  try {
    arr = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch (e) {
    console.warn(`BROKEN JSON (needs regen): ${d.topic_id} - ${e.message}`);
    needGen.push(d);
    fs.unlinkSync(filePath);
    continue;
  }

  if (!Array.isArray(arr)) {
    console.warn(`NOT ARRAY (needs regen): ${d.topic_id}`);
    needGen.push(d);
    fs.unlinkSync(filePath);
    continue;
  }

  // Trim excess questions down to exact need
  if (arr.length > d.need) {
    const trimmed = arr.slice(0, d.need);
    // Fix question_numbers sequentially
    trimmed.forEach((q, i) => {
      q.question_number = d.start_qnum + i;
    });
    fs.writeFileSync(filePath, JSON.stringify(trimmed, null, 2));
    console.log(`TRIMMED ${d.topic_id}: ${arr.length} -> ${d.need}`);
  }

  // Validate quality
  const finalArr = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  let bad = 0;
  for (const q of finalArr) {
    let opts;
    try {
      opts = typeof q.options === 'string' ? JSON.parse(q.options) : q.options;
    } catch {
      bad++;
      continue;
    }
    if (!Array.isArray(opts) || opts.length !== 4) bad++;
    else if (!Number.isInteger(q.correct_answer) || q.correct_answer < 0 || q.correct_answer > 3) bad++;
    else if (!q.statement || q.statement.trim().length < 10) bad++;
    else if (!q.explanation || q.explanation.trim().length < 5) bad++;
  }

  if (bad > 0) {
    console.warn(`${d.topic_id}: ${bad}/${finalArr.length} invalid questions - will keep but flag`);
  }

  if (finalArr.length === d.need) {
    console.log(`OK: ${d.topic_id} (${finalArr.length}/${d.need})`);
    valid.push(d.topic_id);
  } else if (finalArr.length < d.need) {
    // Under-generated - needs regen
    console.warn(`UNDER ${d.topic_id}: has ${finalArr.length} need ${d.need} - regen`);
    // Update deficit to only generate the difference
    needGen.push({ ...d, need: d.need - finalArr.length, start_qnum: d.start_qnum + finalArr.length });
    fs.unlinkSync(filePath);
  }
}

console.log(`\n=== SUMMARY ===`);
console.log(`Valid files ready: ${valid.length}`);
console.log(`Still need generation: ${needGen.length} topics, ${needGen.reduce((a, d) => a + d.need, 0)} total Qs`);

// Save the remaining work list
const outputPath = 'scripts/mock_expansion/remaining_deficits.json';
fs.writeFileSync(outputPath, JSON.stringify(needGen, null, 2));
console.log(`Saved remaining deficits to ${outputPath}`);
