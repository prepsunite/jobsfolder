import { supabase } from '@/lib/supabase';
import { dataStore, type ExamItem, type ExamWithCompany } from '@/services/dataStore';
import { auditService } from '@/services/audit.service';

export type { ExamWithCompany };

interface CompanyVisibilityCheck {
  is_hidden?: boolean;
  isHidden?: boolean;
  about_company?: string;
  description?: string;
}

interface RpcExamRow {
  id: string;
  company_slug: string;
  name: string;
  badge?: string;
  content?: string;
  old_papers?: string;
  price?: number | string;
  paper_tabs?: any;
  google_doc_embed_url?: string;
  google_doc_edit_url?: string;
  is_public_exam?: boolean;
  is_active?: boolean;
  upvotes?: number;
  created_at?: string;
}

export const HIDDEN_EXAM_MARKER = '<!-- prepunite_hidden:true -->';

export interface ExamVisibilityCheck {
  is_hidden?: boolean;
  isHidden?: boolean;
  content?: string;
  badge?: string;
}

export const parseExamHidden = (e: ExamVisibilityCheck): boolean => {
  if (typeof e.is_hidden === 'boolean') return e.is_hidden;
  if (typeof e.isHidden === 'boolean') return e.isHidden;
  if (typeof e.content === 'string' && e.content.includes(HIDDEN_EXAM_MARKER)) return true;
  if (typeof e.badge === 'string' && (e.badge.includes(HIDDEN_EXAM_MARKER) || e.badge.toLowerCase().includes('[draft]') || e.badge.toLowerCase().includes('[hidden]'))) return true;
  return false;
};

export const cleanExamContent = (content?: string): string => {
  if (!content) return '';
  return content.replace(/<!--\s*prepunite_hidden:true\s*-->/g, '').trim();
};

export const cleanExamBadge = (badge?: string): string => {
  if (!badge) return '';
  return badge
    .replace(/<!--\s*prepunite_hidden:true\s*-->/g, '')
    .replace(/\[\s*draft\s*\]/gi, '')
    .replace(/\[\s*hidden\s*\]/gi, '')
    .trim();
};

const parseCompHidden = (c: CompanyVisibilityCheck): boolean => {
  if (typeof c.is_hidden === 'boolean') return c.is_hidden;
  if (typeof c.isHidden === 'boolean') return c.isHidden;
  if (typeof c.about_company === 'string' && c.about_company.includes('<!-- prepunite_hidden:true -->')) return true;
  if (typeof c.description === 'string' && c.description.includes('<!-- prepunite_hidden:true -->')) return true;
  return false;
};

export const parsePaperTabs = (rawTabs: any): any[] => {
  let arr: any[] = [];
  if (Array.isArray(rawTabs)) {
    arr = rawTabs;
  } else if (typeof rawTabs === 'string') {
    try {
      const parsed = JSON.parse(rawTabs);
      arr = Array.isArray(parsed) ? parsed : [];
    } catch {
      arr = [];
    }
  }
  return arr
    .filter((tab) => tab && tab.is_deleted !== true && tab.isDeleted !== true)
    .map((tab) => ({
      ...tab,
      isFree: tab.isFree === true || tab.is_free === true,
      is_free: tab.isFree === true || tab.is_free === true,
    }));
};

/**
 * Recursively checks if any node in the document hierarchy is locked (paid).
 * In PrepUnite, a node is free if and only if `node.isFree === true`.
 * Any node with `isFree !== true` (false or undefined) is locked/paid.
 */
export const hasLockedPaperNodes = (nodes?: any[]): boolean => {
  if (!nodes || !Array.isArray(nodes) || nodes.length === 0) return false;
  return nodes.some((n: any) => {
    if (n.isFree !== true) return true;
    if (n.children && Array.isArray(n.children) && n.children.length > 0) {
      return hasLockedPaperNodes(n.children);
    }
    return false;
  });
};

/**
 * Normalizes exam display names to guarantee that even if an administrator
 * created an exam with the default placeholder "New Exam Module",
 * students see a professional, descriptive title like "Amazon — Placement Papers & OA Archive".
 */
export const formatExamDisplayName = (exam: {
  name?: string;
  companyName?: string;
  companySlug?: string;
  company_slug?: string;
}): string => {
  const rawName = (exam.name || '').trim();
  const compName = (
    exam.companyName ||
    exam.companySlug ||
    exam.company_slug ||
    'Recruiter'
  ).trim();

  // If name is placeholder, missing, or default generic
  if (
    !rawName ||
    /^new exam module$/i.test(rawName) ||
    /^exam module$/i.test(rawName) ||
    rawName.toLowerCase() === 'draft'
  ) {
    return `${compName} — Placement Papers & OA Archive`;
  }

  // If the rawName doesn't already contain the company name, prefix it cleanly
  if (!rawName.toLowerCase().includes(compName.toLowerCase())) {
    return `${compName} — ${rawName}`;
  }

  return rawName;
};

/**
 * Standardized single-source-of-truth determination for whether an exam
 * is Paywalled (requires unlocking / single-company pass).
 * 
 * Rules:
 * 1. Must NOT be soft-deleted.
 * 2. Must NOT be explicitly flagged as a public/free exam (is_public_exam = true).
 * 3. Price must be > 0 (or undefined, defaulting to 99). If explicitly 0, it's free.
 * 4. Tab content check: NEVER offer an exam for purchase if it has no papers, tabs, or content!
 *    (Prevents students from paying for empty placeholder archives with no questions).
 * 5. Must contain at least one locked (paid) tab (hasLockedPaperNodes).
 *    (If all tabs are free demo tabs with isFree === true, the entire archive is 100% free practice).
 */
export const isExamPaywalled = (exam: Partial<ExamWithCompany> | Partial<ExamItem> | any): boolean => {
  if (!exam) return false;

  // 1. Soft-deleted or hidden check
  if (
    exam.is_deleted === true ||
    exam.isDeleted === true ||
    exam.isHidden === true ||
    exam.is_hidden === true ||
    exam.isCompanyHidden === true
  ) {
    return false;
  }

  // 2. Explicit public/free exam flag
  if (exam.is_public_exam === true || exam.isPublicExam === true) return false;

  // 3. Explicitly ₹0 price check
  if (exam.price !== undefined && exam.price !== null && Number(exam.price) === 0) return false;

  // 4. Tab content check: inspect node-level free/locked flags when tabs are loaded
  const tabs = parsePaperTabs(exam.paperTabs || exam.paper_tabs);
  if (Array.isArray(tabs) && tabs.length > 0) {
    // Must contain at least one locked (paid) node.
    // If all nodes have isFree === true, the exam is 100% free practice.
    return hasLockedPaperNodes(tabs);
  }

  // 5. Public catalog listings (getAllExams) intentionally omit paper_tabs for DRM security.
  // In that redacted case, rely on non-empty archive markers so active paid passes stay listed.
  if (exam.paperTabsRedacted === true) {
    const hasArchiveContent = Boolean(
      (exam.oldPapers || exam.old_papers || '').trim() ||
        exam.googleDocEmbedUrl ||
        exam.google_doc_embed_url ||
        (exam.content || '').trim()
    );
    return hasArchiveContent;
  }

  // Never sell an empty exam archive with no papers/tabs when unredacted tabs were checked
  return false;
};

export const examService = {
  hasLockedPaperNodes,
  formatExamDisplayName,
  isExamPaywalled,

  getExamsByCompany: async (companySlug: string, userEmail?: string, includeHidden = false): Promise<ExamItem[]> => {
    // Strictly utilize Secure Server-Side Redaction RPC to prevent any unpaid content leakage
    try {
      const cleanSlug = (companySlug || '').toLowerCase().trim();
      const effectiveSlug = cleanSlug === 'amamzon' ? 'amazon' : cleanSlug;
      const { data: rpcData, error: rpcError } = await supabase.rpc('get_secure_exams_by_company', {
        p_company_slug: effectiveSlug,
        p_user_email: userEmail || null,
      });

      if (rpcError) {
        console.error('[examService.getExamsByCompany] Secure RPC failure (failing closed to protect paywalled content):', rpcError.message);
        return [];
      }

      if (rpcData && rpcData.length > 0) {
        const mapped: ExamItem[] = (rpcData as RpcExamRow[]).map((e) => {
          const isHidden = parseExamHidden(e);
          return {
            id: e.id,
            companySlug: e.company_slug,
            name: e.name,
            badge: cleanExamBadge(e.badge) || 'Campus Recruitment Drive',
            content: cleanExamContent(e.content),
            oldPapers: e.old_papers || '',
            price: e.price ? Number(e.price) : 99,
            paperTabs: parsePaperTabs(e.paper_tabs),
            googleDocEmbedUrl: e.google_doc_embed_url,
            googleDocEditUrl: e.google_doc_edit_url,
            isPublicExam: e.is_public_exam ?? false,
            upvotes: e.upvotes || 0,
            isHidden,
          };
        });

        return includeHidden ? mapped : mapped.filter((e) => !e.isHidden);
      }

      return [];
    } catch (err) {
      console.error('[examService.getExamsByCompany] Critical query failure (failing closed):', err);
      return [];
    }
  },

  getExamById: async (examId: string, userEmail?: string): Promise<ExamItem | null> => {
    try {
      const { data: rpcData, error: rpcError } = await supabase.rpc('get_secure_exam_by_id', {
        p_exam_id: examId,
        p_user_email: userEmail || null,
      });

      if (!rpcError && rpcData && rpcData.length > 0) {
        const e = rpcData[0] as RpcExamRow;
        return {
          id: e.id,
          companySlug: e.company_slug,
          name: e.name,
          badge: cleanExamBadge(e.badge) || 'Campus Recruitment Drive',
          content: cleanExamContent(e.content),
          oldPapers: e.old_papers || '',
          price: e.price ? Number(e.price) : 99,
          paperTabs: parsePaperTabs(e.paper_tabs),
          googleDocEmbedUrl: e.google_doc_embed_url,
          googleDocEditUrl: e.google_doc_edit_url,
          isPublicExam: e.is_public_exam ?? false,
          upvotes: e.upvotes || 0,
          isHidden: parseExamHidden(e),
        };
      }
    } catch (err) {
      console.warn('[examService.getExamById] Secure RPC notice:', err);
    }
    return null;
  },

  getAllExams: async (includeHidden = false): Promise<ExamWithCompany[]> => {
    try {
      const selectFields = includeHidden
        ? 'id, company_slug, company_id, name, badge, content, old_papers, price, is_public_exam, upvotes, google_doc_embed_url, google_doc_edit_url, is_deleted, paper_tabs, companies(id, slug, name, logo_url, industry, about_company, description, is_deleted)'
        : 'id, company_slug, company_id, name, badge, content, old_papers, price, is_public_exam, upvotes, google_doc_embed_url, google_doc_edit_url, is_deleted, companies(id, slug, name, logo_url, industry, about_company, description, is_deleted)';
      let query = supabase
        .from('exams')
        .select(selectFields)
        .eq('is_deleted', false);

      // 🛡️ SECURITY: Filter hidden/draft exams at the PostgreSQL engine level so drafts are not transmitted over the wire
      if (!includeHidden) {
        query = query
          .not('content', 'ilike', '%<!-- prepunite_hidden:true -->%')
          .not('badge', 'ilike', '%<!-- prepunite_hidden:true -->%')
          .not('badge', 'ilike', '%[draft]%')
          .not('badge', 'ilike', '%[hidden]%');
      }

      const { data: examsData, error: examsErr } = await query.order('name', { ascending: true });

      if (examsErr) {
        console.warn('[examService.getAllExams] Supabase relational query notice, falling back to dataStore:', examsErr.message || examsErr);
        const dsExams = dataStore.getAllExams(includeHidden);
        return dsExams;
      }

      const dsCompanies = dataStore.getCompanies();
      const dsMapBySlug = new Map(dsCompanies.map(c => [(c.slug || '').toLowerCase().trim(), c]));

      if (examsData && examsData.length > 0) {
        const allMapped: ExamWithCompany[] = examsData.map((e: any) => {
          const relComp = e.companies as any;
          const slugKey = (e.company_slug || relComp?.slug || '').toLowerCase().trim();
          const dsFallback = dsMapBySlug.get(slugKey);

          const isCompanyHidden = relComp ? parseCompHidden(relComp) : false;
          const isHidden = parseExamHidden(e);
          const logoUrl = relComp?.logo_url || dsFallback?.logoUrl || undefined;
          const compName = relComp?.name || dsFallback?.name || (e.company_slug ? e.company_slug.toUpperCase() : 'RECRUITMENT');
          const compIndustry = relComp?.industry || dsFallback?.industry || 'IT Services & Consulting';

          return {
            id: e.id,
            companySlug: e.company_slug || relComp?.slug,
            name: e.name,
            badge: cleanExamBadge(e.badge) || 'Campus Recruitment Drive',
            content: cleanExamContent(e.content),
            oldPapers: e.old_papers || '',
            price: e.price ? Number(e.price) : 99,
            paperTabs: parsePaperTabs(e.paper_tabs || []),
            paperTabsRedacted: !includeHidden,
            googleDocEmbedUrl: e.google_doc_embed_url,
            googleDocEditUrl: e.google_doc_edit_url,
            isPublicExam: e.is_public_exam ?? false,
            upvotes: e.upvotes || 0,
            companyName: compName,
            companyLogoUrl: logoUrl,
            companyIndustry: compIndustry,
            isCompanyHidden,
            isHidden,
          };
        });

        return includeHidden ? allMapped : allMapped.filter(e => !e.isCompanyHidden && !e.isHidden);
      }

      const dsExams = dataStore.getAllExams(includeHidden);
      return dsExams;
    } catch (err) {
      console.warn('[examService.getAllExams] Handled error, returning dataStore exams:', err);
      const dsExams = dataStore.getAllExams(includeHidden);
      return dsExams;
    }
  },

  toggleExamVisibility: async (id: string, isHidden: boolean): Promise<boolean> => {
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);

    // Fetch existing exam to sanitize content and badge simultaneously
    let fetchQuery = supabase.from('exams').select('id, name, content, badge');
    fetchQuery = isUuid ? fetchQuery.eq('id', id) : fetchQuery.eq('name', id);
    const { data: exam, error: fetchErr } = await fetchQuery.maybeSingle();

    if (fetchErr) {
      console.warn('[examService.toggleExamVisibility] Fetch error:', fetchErr.message);
    }

    let cleanContent = (exam?.content || '').replace(/<!--\s*prepunite_hidden:true\s*-->/g, '').trim();
    let cleanBadge = (exam?.badge || 'Drive').replace(/<!--\s*prepunite_hidden:true\s*-->/g, '').trim();

    const targetContent = isHidden
      ? (cleanContent ? `${cleanContent}\n\n${HIDDEN_EXAM_MARKER}` : HIDDEN_EXAM_MARKER)
      : cleanContent;
    const targetBadge = isHidden
      ? `${cleanBadge} ${HIDDEN_EXAM_MARKER}`.trim()
      : cleanBadge;

    // 1. First attempt to update native is_hidden column AND clean content / badge
    try {
      let colQuery = supabase.from('exams').update({
        is_hidden: isHidden,
        content: targetContent,
        badge: targetBadge,
      });
      colQuery = isUuid ? colQuery.eq('id', id) : colQuery.eq('name', id);
      const { error: colErr } = await colQuery;

      if (!colErr) {
        auditService.logAction({
          action: isHidden ? 'HIDE_EXAM' : 'UNHIDE_EXAM',
          targetEntity: 'exams',
          targetId: exam?.id || id,
          afterData: { is_hidden: isHidden, name: exam?.name },
        });
        return true;
      }
    } catch (e) {
      console.warn('[examService.toggleExamVisibility] Native column note:', e);
    }

    // 2. Resilient fallback: Embed/remove hidden metadata marker in content & badge if native column failed
    try {
      if (exam) {
        let updQuery = supabase.from('exams').update({
          content: targetContent,
          badge: targetBadge,
        });
        updQuery = isUuid ? updQuery.eq('id', id) : updQuery.eq('name', id);
        const { error: updErr } = await updQuery;

        if (!updErr) {
          auditService.logAction({
            action: isHidden ? 'HIDE_EXAM_FALLBACK' : 'UNHIDE_EXAM_FALLBACK',
            targetEntity: 'exams',
            targetId: exam.id || id,
            afterData: { is_hidden: isHidden, name: exam.name },
          });
          return true;
        } else {
          console.error('[examService.toggleExamVisibility] Fallback update error:', updErr.message);
        }
      }
    } catch (fallbackErr) {
      console.error('[examService.toggleExamVisibility] Fallback exception:', fallbackErr);
    }

    return false;
  },

  createExam: async (examData: Partial<ExamItem> & { companySlug: string }): Promise<ExamItem> => {
    const companySlug = examData.companySlug.toLowerCase().trim();
    let companyId: string | null = null;

    try {
      const { data: comp, error: compErr } = await supabase
        .from('companies')
        .select('id')
        .eq('slug', companySlug)
        .maybeSingle();
      if (compErr) console.warn('[createExam] Failed to fetch company id for slug:', compErr.message);
      if (comp?.id) companyId = comp.id;
    } catch (e) {
      console.warn('[createExam] Company lookup exception:', e);
    }

    let initialContent = examData.content || '### New Exam Syllabus\n\nWrite details here...';
    let initialBadge = examData.badge || 'Drive';
    if (examData.isHidden) {
      initialContent = initialContent ? `${initialContent}\n\n${HIDDEN_EXAM_MARKER}` : HIDDEN_EXAM_MARKER;
      initialBadge = `${initialBadge} ${HIDDEN_EXAM_MARKER}`.trim();
    }

    const resolvedCompName = (companySlug ? companySlug.charAt(0).toUpperCase() + companySlug.slice(1) : 'Company');
    const defaultExamName = `${resolvedCompName} Placement Papers & OA Archive`;

    const payload: Record<string, any> = {
      company_slug: companySlug,
      company_id: companyId,
      name: examData.name && examData.name !== 'New Exam Module' ? examData.name : defaultExamName,
      badge: initialBadge,
      content: initialContent,
      old_papers: examData.oldPapers || '### Old Papers\n\nWrite old papers here...',
      paper_tabs: examData.paperTabs || [],
      google_doc_embed_url: examData.googleDocEmbedUrl || null,
      google_doc_edit_url: examData.googleDocEditUrl || null,
      price: examData.price || 99,
      is_public_exam: examData.isPublicExam ?? false,
      is_deleted: false,
    };

    // Only include ID if it is a valid UUID
    if (examData.id && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(examData.id)) {
      payload.id = examData.id;
    }

    const { data, error } = await supabase
      .from('exams')
      .insert(payload)
      .select('*')
      .single();

    if (error) {
      console.error('[examService.createExam] Supabase error:', error);
      throw new Error(error.message || 'Failed to save exam in Supabase');
    }

    const created: ExamItem = {
      id: data.id,
      companySlug: data.company_slug,
      name: data.name,
      badge: cleanExamBadge(data.badge) || 'Drive',
      content: cleanExamContent(data.content),
      oldPapers: data.old_papers,
      price: data.price ? Number(data.price) : 99,
      paperTabs: typeof data.paper_tabs === 'string' ? JSON.parse(data.paper_tabs) : (data.paper_tabs || []),
      googleDocEmbedUrl: data.google_doc_embed_url,
      googleDocEditUrl: data.google_doc_edit_url,
      isPublicExam: data.is_public_exam ?? false,
      upvotes: data.upvotes || 0,
      isHidden: parseExamHidden(data),
    };

    auditService.logAction({
      action: 'CREATE_EXAM',
      targetEntity: 'exams',
      targetId: data.id,
      afterData: data,
    });

    return created;
  },

  updateExam: async (id: string, updatedFields: Partial<ExamItem>): Promise<ExamItem> => {
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);

    const payload: Record<string, any> = {};
    if (updatedFields.name !== undefined) payload.name = updatedFields.name;
    if (updatedFields.badge !== undefined) {
      let b = updatedFields.badge;
      if (updatedFields.isHidden) {
        b = `${cleanExamBadge(b)} ${HIDDEN_EXAM_MARKER}`.trim();
      }
      payload.badge = b;
    }
    if (updatedFields.content !== undefined) {
      let c = updatedFields.content;
      if (updatedFields.isHidden) {
        c = `${cleanExamContent(c)}\n\n${HIDDEN_EXAM_MARKER}`;
      }
      payload.content = c;
    }
    if (updatedFields.oldPapers !== undefined) payload.old_papers = updatedFields.oldPapers;
    if (updatedFields.paperTabs !== undefined) payload.paper_tabs = updatedFields.paperTabs;
    if (updatedFields.googleDocEmbedUrl !== undefined) payload.google_doc_embed_url = updatedFields.googleDocEmbedUrl;
    if (updatedFields.googleDocEditUrl !== undefined) payload.google_doc_edit_url = updatedFields.googleDocEditUrl;
    if (updatedFields.price !== undefined) payload.price = updatedFields.price;
    if (updatedFields.isPublicExam !== undefined) payload.is_public_exam = updatedFields.isPublicExam;

    let query = supabase.from('exams').update(payload);
    if (isUuid) {
      query = query.eq('id', id);
    } else {
      query = query.eq('name', updatedFields.name || id);
    }

    let { data, error } = await query.select('*');

    if ((!data || data.length === 0) && updatedFields.name) {
      const fallbackRes = await supabase.from('exams').update(payload).eq('name', updatedFields.name).select('*');
      data = fallbackRes.data;
      error = fallbackRes.error;
    }

    if (error) {
      console.error('[examService.updateExam] Supabase error:', error);
      throw error;
    }

    if (!data || data.length === 0) {
      throw new Error(`Exam '${id}' not found in Supabase database.`);
    }

    const first = data[0];

    // If isHidden was toggled without content/badge being provided in update fields
    if (updatedFields.isHidden !== undefined && updatedFields.content === undefined && updatedFields.badge === undefined) {
      await examService.toggleExamVisibility(first.id, updatedFields.isHidden);
    }

    const updated: ExamItem = {
      id: first.id,
      companySlug: first.company_slug,
      name: first.name,
      badge: cleanExamBadge(first.badge) || 'Drive',
      content: cleanExamContent(first.content),
      oldPapers: first.old_papers,
      price: first.price ? Number(first.price) : 99,
      paperTabs: typeof first.paper_tabs === 'string' ? JSON.parse(first.paper_tabs) : (first.paper_tabs || []),
      googleDocEmbedUrl: first.google_doc_embed_url,
      googleDocEditUrl: first.google_doc_edit_url,
      isPublicExam: first.is_public_exam ?? false,
      upvotes: first.upvotes || 0,
      isHidden: updatedFields.isHidden !== undefined ? updatedFields.isHidden : parseExamHidden(first),
    };

    auditService.logAction({
      action: 'UPDATE_EXAM',
      targetEntity: 'exams',
      targetId: first.id,
      afterData: first,
    });

    return updated;
  },

  deleteExam: async (id: string): Promise<void> => {
    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);
    const now = new Date().toISOString();

    let query = supabase.from('exams').update({ is_deleted: true, deleted_at: now });
    if (isUuid) {
      query = query.eq('id', id);
    } else {
      query = query.eq('name', id);
    }

    const { error } = await query;

    if (error) {
      console.error('[examService.deleteExam] Supabase error:', error);
      throw new Error(error.message || 'Failed to delete exam from Supabase');
    }

    // Soft-delete ONLY paper tab nodes associated with this specific exam
    try {
      const { error: tabErr } = await supabase
        .from('paper_tab_nodes')
        .update({ is_deleted: true })
        .eq('exam_id', id);
      if (tabErr) {
        console.warn('[examService.deleteExam] Paper tab nodes soft delete notice:', tabErr.message);
      }
    } catch (tabErr) {
      console.warn('[examService.deleteExam] Paper tab nodes soft delete notice:', tabErr);
    }

    auditService.logAction({
      action: 'SOFT_DELETE_EXAM',
      targetEntity: 'exams',
      targetId: id,
      afterData: { is_deleted: true },
    });
  },
};
