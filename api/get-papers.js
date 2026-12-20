import { createClient } from '@supabase/supabase-js';

export default async function handler(req, res) {
  // Set anti-caching & security headers
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  res.setHeader('Pragma', 'no-cache');

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { examId } = req.query;

    if (!examId) {
      return res.status(400).json({ error: 'Missing examId query parameter' });
    }

    const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL;
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SERVICE_KEY;

    if (!supabaseUrl || !supabaseServiceKey) {
      console.error('[api/get-papers] Supabase service role credentials not configured.');
      return res.status(500).json({ error: 'Database service configuration missing on server.' });
    }

    const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    // 1. Authenticate user from Bearer JWT token if present (never trust query param email directly)
    let authenticatedUserEmail = null;
    const authHeader = req.headers.authorization || req.headers.Authorization;
    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.substring(7);
      try {
        const { data: { user } } = await supabaseAdmin.auth.getUser(token);
        if (user?.email) {
          authenticatedUserEmail = user.email.toLowerCase().trim();
        }
      } catch (authErr) {
        console.warn('[api/get-papers] JWT token verification notice:', authErr?.message || 'Invalid token');
      }
    }

    // 2. Check access entitlement via Supabase RPC if authenticated
    let hasAccess = false;
    if (authenticatedUserEmail) {
      const { data: accessGranted } = await supabaseAdmin.rpc('check_user_paper_access', {
        p_user_email: authenticatedUserEmail,
        p_exam_id: examId,
      });
      hasAccess = !!accessGranted;
    }

    // 3. Verify exam exists and is not deleted before exposing any paper tabs [S09]
    const { data: examData, error: examLookupErr } = await supabaseAdmin
      .from('exams')
      .select('id, paper_tabs, is_deleted')
      .eq('id', examId)
      .or('is_deleted.is.null,is_deleted.eq.false')
      .maybeSingle();

    if (examLookupErr) {
      if (String(examLookupErr.code || '') === '22P02') {
        return res.status(404).json({ error: 'Paper not found.' });
      }
      console.error('[api/get-papers] Exam lookup failed:', examLookupErr.message);
      return res.status(500).json({ error: 'Failed to verify paper availability.' });
    }
    if (!examData) {
      return res.status(404).json({ error: 'Paper not found.' });
    }

    // 4. Fetch non-deleted Paper Tab Nodes from Database
    let rawNodes = [];
    const { data: nodes, error: nodesError } = await supabaseAdmin
      .from('paper_tab_nodes')
      .select('id, exam_id, title, emoji, content, parent_id, sort_order, is_free, is_deleted')
      .eq('exam_id', examId)
      .or('is_deleted.is.null,is_deleted.eq.false')
      .order('sort_order', { ascending: true });

    if (nodesError) {
      console.error('[api/get-papers] paper_tab_nodes lookup failed:', nodesError.message);
      return res.status(500).json({ error: 'Failed to load paper tabs.' });
    }

    if (nodes && nodes.length > 0) {
      rawNodes = nodes;
    } else if (examData.paper_tabs && Array.isArray(examData.paper_tabs)) {
      // Legacy fallback: default missing access metadata to private (false), never free-by-position
      rawNodes = examData.paper_tabs
        .filter((tab) => tab && tab.is_deleted !== true && tab.isDeleted !== true)
        .map((tab, idx) => ({
          id: tab.id || `tab-${idx}`,
          exam_id: examId,
          title: tab.title,
          emoji: tab.emoji || '📄',
          content: tab.content || '',
          parent_id: tab.parentId || tab.parent_id || null,
          sort_order: idx,
          is_free: tab.is_free === true || tab.isFree === true,
        }));
    }

    // 5. Security Payload Redaction: Default missing access metadata to private; strip content when locked
    const sanitizedNodes = rawNodes.map((node) => {
      const isFreeTab = node.is_free === true || node.isFree === true;
      if (!hasAccess && !isFreeTab) {
        return { ...node, is_free: false, content: null };
      }
      return { ...node, is_free: isFreeTab };
    });

    return res.status(200).json({
      hasAccess,
      nodes: sanitizedNodes,
    });
  } catch (error) {
    console.error('[api/get-papers] Error fetching paper content:', error?.message || 'Unknown error');
    return res.status(500).json({ error: 'Failed to fetch paper content' });
  }
}
