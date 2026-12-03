export type CanonicalModuleId =
  | 'landing'
  | 'auth'
  | 'dashboard'
  | 'profile'
  | 'settings'
  | 'pricing'
  | 'about_contact_policy'
  | 'jobs_board'
  | 'companies_old_papers'
  | 'aptitude'
  | 'technical_programming_150'
  | 'technical_campus_dsa'
  | 'technical_sql_lab'
  | 'technical_mcqs'
  | 'mock_exams'
  | 'interview_prep'
  | 'experiences'
  | 'tpo_portal'
  | 'admin';

export interface ModuleMetadata {
  id: CanonicalModuleId;
  label: string;
  shortLabel: string;
  defaultPath: string;
  category: 'Practice' | 'Assessments' | 'Careers' | 'Admin' | 'Core';
}

export const MODULE_METADATA: Record<CanonicalModuleId, ModuleMetadata> = {
  landing: { id: 'landing', label: 'Landing Page', shortLabel: 'Home', defaultPath: '/', category: 'Core' },
  auth: { id: 'auth', label: 'Login & Auth', shortLabel: 'Auth', defaultPath: '/login', category: 'Core' },
  dashboard: { id: 'dashboard', label: 'Student Dashboard', shortLabel: 'Dashboard', defaultPath: '/dashboard', category: 'Core' },
  profile: { id: 'profile', label: 'Profile', shortLabel: 'Profile', defaultPath: '/profile', category: 'Core' },
  settings: { id: 'settings', label: 'Settings', shortLabel: 'Settings', defaultPath: '/settings', category: 'Core' },
  pricing: { id: 'pricing', label: 'Pricing & Plans', shortLabel: 'Pricing', defaultPath: '/pricing', category: 'Core' },
  about_contact_policy: { id: 'about_contact_policy', label: 'About / Contact / Policies', shortLabel: 'Info', defaultPath: '/about', category: 'Core' },
  jobs_board: { id: 'jobs_board', label: 'Jobs & Internships Board', shortLabel: 'Jobs', defaultPath: '/jobs', category: 'Careers' },
  companies_old_papers: { id: 'companies_old_papers', label: 'Companies & OA Papers', shortLabel: 'OA Papers', defaultPath: '/companies', category: 'Practice' },
  aptitude: { id: 'aptitude', label: 'Aptitude Practice', shortLabel: 'Aptitude', defaultPath: '/aptitude/arithmetic-aptitude', category: 'Practice' },
  technical_programming_150: { id: 'technical_programming_150', label: 'Programming 150 & Coding IDE', shortLabel: 'Prog 150', defaultPath: '/technical?track=programming-150', category: 'Practice' },
  technical_campus_dsa: { id: 'technical_campus_dsa', label: 'Campus DSA Roadmap', shortLabel: 'Campus DSA', defaultPath: '/technical?track=campus-dsa', category: 'Practice' },
  technical_sql_lab: { id: 'technical_sql_lab', label: 'SQL Query Lab', shortLabel: 'SQL Lab', defaultPath: '/technical?track=sql', category: 'Practice' },
  technical_mcqs: { id: 'technical_mcqs', label: 'Technical MCQs', shortLabel: 'Tech MCQs', defaultPath: '/technical?track=mcqs', category: 'Practice' },
  mock_exams: { id: 'mock_exams', label: 'Mock Exams & Answer Sheets', shortLabel: 'Mock Exams', defaultPath: '/student/exams', category: 'Assessments' },
  interview_prep: { id: 'interview_prep', label: 'Interview Prep', shortLabel: 'Interview', defaultPath: '/interview-prep', category: 'Careers' },
  experiences: { id: 'experiences', label: 'Interview Experiences', shortLabel: 'Experiences', defaultPath: '/experiences', category: 'Careers' },
  tpo_portal: { id: 'tpo_portal', label: 'TPO Institutional Portal', shortLabel: 'TPO Portal', defaultPath: '/tpo', category: 'Admin' },
  admin: { id: 'admin', label: 'Super Admin Console', shortLabel: 'Admin', defaultPath: '/admin', category: 'Admin' },
};

/**
 * Maps any frontend pathname + search string to a canonical module ID.
 */
export function resolveModuleFromRoute(pathname: string, search = ''): CanonicalModuleId {
  const path = (pathname || '/').toLowerCase().replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(search || '');

  if (path === '/') return 'landing';
  if (path === '/login') return 'auth';
  if (path === '/dashboard') return 'dashboard';
  if (path === '/profile') return 'profile';
  if (path === '/settings') return 'settings';
  if (path === '/pricing') return 'pricing';
  if (
    path === '/about' ||
    path === '/contact' ||
    path === '/privacy-policy' ||
    path === '/terms-and-conditions' ||
    path === '/refund-policy'
  ) {
    return 'about_contact_policy';
  }
  if (path.startsWith('/admin')) return 'admin';
  if (path.startsWith('/tpo')) return 'tpo_portal';
  if (path.startsWith('/jobs')) return 'jobs_board';
  if (path.startsWith('/companies') || path.startsWith('/questions')) return 'companies_old_papers';
  if (path.startsWith('/aptitude')) return 'aptitude';
  if (path.startsWith('/interview-prep')) return 'interview_prep';
  if (path.startsWith('/experiences')) return 'experiences';
  if (path.startsWith('/student/exams') || path.startsWith('/exam')) return 'mock_exams';

  if (path.startsWith('/technical/solve/')) {
    const slug = path.replace('/technical/solve/', '');
    if (slug.startsWith('sql-') || params.get('track') === 'sql') {
      return 'technical_sql_lab';
    }
    if (params.get('track') === 'campus-dsa') {
      return 'technical_campus_dsa';
    }
    return 'technical_programming_150';
  }

  if (path.startsWith('/technical')) {
    const track = params.get('track');
    if (track === 'sql') return 'technical_sql_lab';
    if (track === 'campus-dsa') return 'technical_campus_dsa';
    if (track === 'mcqs') return 'technical_mcqs';
    return 'technical_programming_150';
  }

  return 'landing';
}

export function getModuleLabel(moduleId?: string | null): string {
  if (!moduleId) return 'Unknown Module';
  const meta = MODULE_METADATA[moduleId as CanonicalModuleId];
  return meta ? meta.label : moduleId;
}
