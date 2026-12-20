import { createClient } from '@supabase/supabase-js';

function getCompanyBaseline(slug) {
  const clean = (slug || 'tcs').toLowerCase().trim();
  let hash = 0;
  for (let i = 0; i < clean.length; i++) {
    hash = (hash << 5) - hash + clean.charCodeAt(i);
    hash |= 0;
  }
  return 75 + (Math.abs(hash) % 120);
}

function sanitizeAnonClientId(raw) {
  const clean = String(raw || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9_-]/g, '')
    .slice(0, 64);
  return clean || null;
}

async function resolveVerifiedEmailFromRequest(req, supabaseAdmin) {
  const authHeader = req.headers.authorization || req.headers.Authorization;
  if (!authHeader || typeof authHeader !== 'string' || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  const token = authHeader.slice(7).trim();
  if (!token) return null;
  try {
    const { data, error } = await supabaseAdmin.auth.getUser(token);
    if (!error && data?.user?.email) {
      return data.user.email.toLowerCase().trim();
    }
  } catch {}
  return null;
}

export default async function handler(req, res) {
  // CORS & Security headers
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');

  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_KEY;

  if (!supabaseUrl || !serviceKey) {
    return res.status(500).json({ error: 'Database service configuration missing on server.' });
  }

  const supabaseAdmin = createClient(supabaseUrl, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  // ========================================================
  // GET: Fetch Global Company Likes + Authenticated User's Likes
  // ========================================================
  if (req.method === 'GET') {
    try {
      // Never trust userEmail or arbitrary clientIdentifier query params for private reads [S08]
      const verifiedEmail = await resolveVerifiedEmailFromRequest(req, supabaseAdmin);

      // 1. Fetch all companies to build global counts
      const { data: comps } = await supabaseAdmin
        .from('companies')
        .select('slug')
        .eq('is_deleted', false);

      // 2. Fetch all company_like bookmarks (aggregates only)
      const { data: companyBookmarks } = await supabaseAdmin
        .from('user_bookmarks')
        .select('item_id')
        .eq('item_type', 'company_like');

      const companyCounts = {};
      for (const b of (companyBookmarks || [])) {
        companyCounts[b.item_id] = (companyCounts[b.item_id] || 0) + 1;
      }

      const companyLikes = {};
      for (const c of (comps || [])) {
        companyLikes[c.slug] = getCompanyBaseline(c.slug) + (companyCounts[c.slug] || 0);
      }

      // 3. Return personal liked lists strictly for JWT-verified user
      const userLiked = {
        companies: [],
        exams: [],
        experiences: [],
      };

      if (verifiedEmail) {
        const { data: userLikes } = await supabaseAdmin
          .from('user_bookmarks')
          .select('item_type, item_id')
          .eq('user_email', verifiedEmail)
          .in('item_type', ['company_like', 'exam_like', 'experience_like']);

        for (const row of (userLikes || [])) {
          if (row.item_type === 'company_like') userLiked.companies.push(row.item_id);
          if (row.item_type === 'exam_like') userLiked.exams.push(row.item_id);
          if (row.item_type === 'experience_like') userLiked.experiences.push(row.item_id);
        }
      }

      return res.status(200).json({
        success: true,
        companyLikes,
        userLiked,
      });
    } catch (getErr) {
      console.error('[api/toggle-like] GET error:', getErr);
      return res.status(500).json({ error: getErr.message || 'Failed to fetch likes summary' });
    }
  }

  // ========================================================
  // POST: Idempotent Toggle Like (JWT-verified account or isolated anon key)
  // ========================================================
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { itemType, itemId, delta = 1, clientIdentifier } = req.body || {};

    if (!itemType || !itemId) {
      return res.status(400).json({ error: 'Missing itemType or itemId' });
    }

    const voteDelta = Number(delta) < 0 ? -1 : 1;
    // Never trust req.body.userEmail; derive authenticated identity strictly from JWT [S08]
    const verifiedEmail = await resolveVerifiedEmailFromRequest(req, supabaseAdmin);
    const anonId = !verifiedEmail ? sanitizeAnonClientId(clientIdentifier) : null;
    if (!verifiedEmail && !anonId) {
      return res.status(401).json({ error: 'Authentication or valid anonymous reaction ID required.' });
    }
    const bookmarkIdentity = verifiedEmail || `anon_${anonId}@anon.jobsfolder.local`;

    // Helper: perform idempotent state change on user_bookmarks and report whether state actually flipped
    const applyBookmarkState = async (bookmarkType, targetId, wantLike) => {
      const { data: existing } = await supabaseAdmin
        .from('user_bookmarks')
        .select('id')
        .eq('user_email', bookmarkIdentity)
        .eq('item_type', bookmarkType)
        .eq('item_id', targetId)
        .maybeSingle();

      if (wantLike) {
        if (existing) return { changed: false, isLiked: true };
        const { error: insErr } = await supabaseAdmin.from('user_bookmarks').insert({
          item_type: bookmarkType,
          item_id: targetId,
          user_email: bookmarkIdentity,
        });
        if (insErr && insErr.code !== '23505') throw insErr;
        return { changed: !insErr, isLiked: true };
      }

      if (!existing) return { changed: false, isLiked: false };
      const { error: delErr } = await supabaseAdmin.from('user_bookmarks').delete().match({
        item_type: bookmarkType,
        item_id: targetId,
        user_email: bookmarkIdentity,
      });
      if (delErr) throw delErr;
      return { changed: true, isLiked: false };
    };

    // 1. EXPERIENCES
    if (itemType === 'experience') {
      const { data: exp, error: expFetchErr } = await supabaseAdmin
        .from('experiences')
        .select('id, upvotes')
        .eq('id', itemId)
        .single();

      if (expFetchErr || !exp) {
        return res.status(404).json({ error: 'Experience not found' });
      }

      const { changed, isLiked } = await applyBookmarkState('experience_like', String(itemId), voteDelta > 0);
      let finalUpvotes = exp.upvotes || 0;

      if (changed) {
        const { data: updatedExp, error: updateErr } = await supabaseAdmin
          .from('experiences')
          .update({ upvotes: Math.max(0, finalUpvotes + voteDelta) })
          .eq('id', itemId)
          .select('id, upvotes')
          .single();

        if (updateErr) {
          console.error('[api/toggle-like] Experience update error:', updateErr);
          return res.status(500).json({ error: updateErr.message });
        }
        finalUpvotes = updatedExp.upvotes;
      }

      return res.status(200).json({
        success: true,
        itemType: 'experience',
        itemId,
        upvotes: finalUpvotes,
        isLiked,
      });
    }

    // 2. EXAMS
    if (itemType === 'exam') {
      const { data: exam, error: examFetchErr } = await supabaseAdmin
        .from('exams')
        .select('id, upvotes')
        .eq('id', itemId)
        .single();

      if (examFetchErr || !exam) {
        return res.status(404).json({ error: 'Exam not found' });
      }

      const { changed, isLiked } = await applyBookmarkState('exam_like', String(itemId), voteDelta > 0);
      let finalUpvotes = exam.upvotes || 0;

      if (changed) {
        const { data: updatedExam, error: examUpdateErr } = await supabaseAdmin
          .from('exams')
          .update({ upvotes: Math.max(0, finalUpvotes + voteDelta) })
          .eq('id', itemId)
          .select('id, upvotes')
          .single();

        if (examUpdateErr) {
          console.error('[api/toggle-like] Exam update error:', examUpdateErr);
          return res.status(500).json({ error: examUpdateErr.message });
        }
        finalUpvotes = updatedExam.upvotes;
      }

      return res.status(200).json({
        success: true,
        itemType: 'exam',
        itemId,
        upvotes: finalUpvotes,
        isLiked,
      });
    }

    // 3. COMPANIES
    if (itemType === 'company') {
      const companySlug = String(itemId).toLowerCase().trim();
      const { isLiked } = await applyBookmarkState('company_like', companySlug, voteDelta > 0);

      // Live count of company likes from database
      const { count: liveLikes } = await supabaseAdmin
        .from('user_bookmarks')
        .select('*', { count: 'exact', head: true })
        .eq('item_type', 'company_like')
        .eq('item_id', companySlug);

      const totalUpvotes = getCompanyBaseline(companySlug) + (liveLikes || 0);

      return res.status(200).json({
        success: true,
        itemType: 'company',
        itemId: companySlug,
        upvotes: totalUpvotes,
        isLiked,
      });
    }

    return res.status(400).json({ error: 'Invalid itemType' });
  } catch (err) {
    console.error('[api/toggle-like] Unhandled error:', err);
    return res.status(500).json({ error: err.message || 'Internal server error' });
  }
}
