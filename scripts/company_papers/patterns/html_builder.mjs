function escapeHtml(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderTable(headers, rows) {
  const th = headers.map((h) => `<th><p>${escapeHtml(h)}</p></th>`).join('');
  const body = rows
    .map(
      (row) =>
        `<tr>${row
          .map((cell, idx) =>
            idx === 0
              ? `<td><p><strong>${escapeHtml(cell)}</strong></p></td>`
              : `<td><p>${escapeHtml(cell)}</p></td>`
          )
          .join('')}</tr>`
    )
    .join('');
  return `<table><thead><tr>${th}</tr></thead><tbody>${body}</tbody></table>`;
}

/**
 * Renders structured, web-verified recruitment exam pattern data into clean semantic HTML
 * compatible with ContentRenderer's DOMPurify allowlist (no inline styles or forbidden tags).
 */
export function buildExamPatternHtml(spec) {
  if (!spec || !spec.slug || !spec.sources || spec.sources.length < 2) {
    throw new Error(`Invalid exam spec for ${spec?.slug || 'unknown'}: must have >= 2 sources.`);
  }

  const seenUrls = new Set();
  for (const s of spec.sources) {
    if (!s.url || !s.url.startsWith('https://')) {
      throw new Error(`Invalid source URL in ${spec.slug}: ${s.url}`);
    }
    if (seenUrls.has(s.url)) {
      throw new Error(`Duplicate source URL in ${spec.slug}: ${s.url}`);
    }
    seenUrls.add(s.url);
  }

  const parts = [];

  parts.push(`<h1>${escapeHtml(spec.title)}</h1>`);
  parts.push(`<p>${escapeHtml(spec.overview)}</p>`);

  // At-a-glance key test metrics
  parts.push('<h2>Online Assessment Overview (At a Glance)</h2>');
  parts.push('<blockquote>');
  for (const [k, v] of spec.atAGlance) {
    parts.push(`<p><strong>${escapeHtml(k)}:</strong> ${escapeHtml(v)}</p>`);
  }
  parts.push('</blockquote>');

  // Selection process stages
  if (spec.stages?.length) {
    parts.push('<h2>Selection Process Stages</h2>');
    parts.push(renderTable(['Stage', 'Round / Assessment', 'Purpose & Coverage', 'Eliminatory'], spec.stages));
  }

  // Hiring flow banner
  if (spec.flow) {
    parts.push(`<p><strong>Hiring Flow:</strong> ${escapeHtml(spec.flow)}</p>`);
  }

  // Tracks & compensation roles
  if (spec.roles?.length) {
    parts.push('<h2>Campus Roles &amp; Hiring Tracks</h2>');
    parts.push(renderTable(['Role / Track', 'Indicative CTC / Band', 'Assessment Focus'], spec.roles));
  }

  // Section-by-section online test table
  if (spec.examTable?.length) {
    parts.push('<h2>Section-Wise Online Test Pattern</h2>');
    parts.push(renderTable(['Section', 'Questions / Problems', 'Duration', 'Difficulty & Key Topics'], spec.examTable));
  }

  // Detailed syllabus & rules per round/section
  if (spec.deepDives?.length) {
    parts.push('<h2>Detailed Syllabus &amp; Round Rules</h2>');
    for (const block of spec.deepDives) {
      parts.push(`<h3>${escapeHtml(block.heading)}</h3>`);
      if (block.summary) {
        parts.push(`<p>${escapeHtml(block.summary)}</p>`);
      }
      if (block.bullets?.length) {
        parts.push(
          `<ul>${block.bullets.map((b) => `<li><p>${escapeHtml(b)}</p></li>`).join('')}</ul>`
        );
      }
    }
  }

  // Interview rounds breakdown
  if (spec.interviews?.length) {
    parts.push('<h2>Interview Loop Breakdown</h2>');
    parts.push(
      `<ul>${spec.interviews
        .map((it) => `<li><p><strong>${escapeHtml(it.round)}:</strong> ${escapeHtml(it.details)}</p></li>`)
        .join('')}</ul>`
    );
  }

  // Preparation strategy
  if (spec.prepTips?.length) {
    parts.push('<h2>Targeted Preparation Strategy</h2>');
    parts.push(
      `<ul>${spec.prepTips.map((tip) => `<li><p>${escapeHtml(tip)}</p></li>`).join('')}</ul>`
    );
  }

  // Disclaimer
  parts.push('<h3>Important Drive Note</h3>');
  parts.push(
    `<p>${escapeHtml(
      spec.note ||
        'Exact section counts, question limits, and duration windows can vary slightly across college tiers, hiring slots, and role tracks. Always verify the exact instructions on your official test invitation email.'
    )}</p>`
  );

  // Verified Sources
  parts.push('<h2>Sources &amp; References</h2>');
  parts.push(
    `<ul>${spec.sources
      .map(
        (s) =>
          `<li><p><a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(
            s.label
          )}</a></p></li>`
      )
      .join('')}</ul>`
  );

  return parts.join('');
}
