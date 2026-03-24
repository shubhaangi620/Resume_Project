// ─── Mock Data Seeder ────────────────────────────────────────────────────────
// Seeds localStorage on first load with realistic demo data

export const MOCK_USER = {
  id: 'user_alex_chen',
  name: 'Alex Chen',
  email: 'alex.chen@designhub.io',
  phone: '+1 (555) 000-0000',
  location: 'San Francisco, CA',
  linkedin: 'linkedin.com/in/alexchen-dev',
  github: 'github.com/alexchen-codes',
  portfolio: '',
  avatar: null,
  plan: 'Pro',
  desiredRoles: ['Senior Product Designer', 'UX Architect'],
  salaryMin: 140000,
  salaryMax: 180000,
  availability: 'Within 2 weeks',
  remoteWork: true,
  hybridModel: true,
  onSiteOnly: false,
  notifications: { jobAlerts: true, analysisReports: true, careerTips: false },
  alertFrequency: 'Daily',
  profileVisibility: 'Public',
  careerTasks: [
    { id: 1, text: 'Link LinkedIn profile', done: false },
    { id: 2, text: 'Update job preferences', done: false },
    { id: 3, text: 'Add 3 more skill tags', done: false },
    { id: 4, text: 'Complete AI Interview prep', done: false },
  ],
};

export const MOCK_RESUMES = [
  {
    id: 'res_1',
    title: 'Senior Product Designer',
    category: 'UI/UX Design',
    score: 94,
    status: 'Pro',
    updatedAt: '2 hours ago',
    fileName: 'Alex_Rivera_CV_2024.pdf',
    targetRole: 'Senior Product Designer',
    content: {
      personalInfo: { name: 'Alex Chen', location: 'San Francisco, CA', email: 'alex.chen@designhub.io', phone: '+1 (555) 000-0000' },
      summary: 'Strategic Product Designer with 8+ years of experience building scalable design systems for high-growth FinTech platforms. Proven track record of improving user engagement by 40% through iterative user research and rapid prototyping.',
      experience: [
        { company: 'FinFlow Inc.', role: 'Senior Product Designer', period: 'Jan 2021 – Present', bullets: ['Led redesign of the core mobile dashboard, increasing DAU by 22% within 6 months.', 'Architected a comprehensive design system that reduced front-end development time by 30%.', 'Mentored 4 junior designers and established new research protocols.'] },
        { company: 'GreenLight Financial', role: 'UX Designer', period: 'May 2018 – Dec 2020', bullets: ['Collaborated with cross-functional teams to deliver an award-winning micro-investment platform for teenagers.'] },
      ],
      skills: ['Figma', 'React', 'Design Systems', 'User Research', 'Prototyping', 'A/B Testing', 'Tailwind CSS', 'Interaction Design'],
      education: [{ degree: 'BFA in Interaction Design', school: 'Rhode Island School of Design (RISD)', period: '2014 – 2018' }],
    },
  },
  {
    id: 'res_2',
    title: 'Software Engineer Lead',
    category: 'Fullstack Dev',
    score: 88,
    status: 'Pro',
    updatedAt: 'Yesterday',
    fileName: 'Alex_SWE_Lead_2024.pdf',
    targetRole: 'Engineering Lead',
    content: { personalInfo: { name: 'Alex Chen' }, summary: 'Fullstack engineer with 6 years.', experience: [], skills: ['React', 'Node.js', 'PostgreSQL', 'AWS'], education: [] },
  },
  {
    id: 'res_3',
    title: 'Marketing Manager v2',
    category: 'Growth Marketing',
    score: 72,
    status: 'Send',
    updatedAt: '3 days ago',
    fileName: 'Alex_Marketing_v2.pdf',
    targetRole: 'Marketing Manager',
    content: { personalInfo: { name: 'Alex Chen' }, summary: 'Growth-focused marketer.', experience: [], skills: ['SEO', 'PPC', 'Content Strategy', 'Analytics'], education: [] },
  },
  {
    id: 'res_4',
    title: 'Data Scientist',
    category: 'AI/ML',
    score: 91,
    status: 'Top',
    updatedAt: 'Oct 24, 2023',
    fileName: 'Alex_DataScience_2024.pdf',
    targetRole: 'Senior Data Scientist',
    content: { personalInfo: { name: 'Alex Chen' }, summary: 'ML/AI specialist.', experience: [], skills: ['Python', 'TensorFlow', 'PyTorch', 'SQL', 'Spark'], education: [] },
  },
  {
    id: 'res_5',
    title: 'Project Coordinator',
    category: 'Operations',
    score: 65,
    status: 'Draft',
    updatedAt: 'Oct 20, 2023',
    fileName: 'Alex_ProjectMgr.pdf',
    targetRole: 'Senior Project Manager',
    content: { personalInfo: { name: 'Alex Chen' }, summary: 'Agile project coordinator.', experience: [], skills: ['Agile', 'Scrum', 'JIRA', 'Asana', 'Confluence'], education: [] },
  },
  {
    id: 'res_6',
    title: 'Sales Director',
    category: 'Enterprise Sales',
    score: 85,
    status: 'Sent',
    updatedAt: 'Oct 18, 2023',
    fileName: 'Alex_SalesDirector.pdf',
    targetRole: 'Sales Director',
    content: { personalInfo: { name: 'Alex Chen' }, summary: 'Enterprise sales leader.', experience: [], skills: ['B2B Sales', 'CRM', 'Salesforce', 'Pipeline Management'], education: [] },
  },
];

export const MOCK_JOBS = [
  {
    id: 'job_1', title: 'Senior Frontend Engineer', company: 'TechFlow Systems',
    location: 'New York, NY (Remote)', matchPct: 90, salary: '$100k–$210k',
    postedAt: '2 hours ago', jobType: 'Full-time', experienceLevel: 'Senior',
    skills: ['React', 'TypeScript', 'Next.js', 'Tailwind'],
    description: 'Build and maintain high-performance React applications. Work with a team of 15 engineers delivering features used by millions of users.',
    bookmarked: false,
  },
  {
    id: 'job_2', title: 'Product Designer (L5)', company: 'CreativePulsa',
    location: 'Austin, TX', matchPct: 82, salary: '$140k–$185k',
    postedAt: '5 hours ago', jobType: 'Full-time', experienceLevel: 'Senior',
    skills: ['Figma', 'Prototyping', 'Design Systems'],
    description: 'Lead design projects for our flagship product. You will own the full design process from ideation to delivery.',
    bookmarked: false,
  },
  {
    id: 'job_3', title: 'Full Stack Developer', company: 'Nexus AI',
    location: 'San Francisco, CA', matchPct: 74, salary: '$100k–$200k',
    postedAt: '1 day ago', jobType: 'Full-time', experienceLevel: 'Mid Level',
    skills: ['Node.js', 'PostgreSQL', 'React'],
    description: 'Join our fast-growing AI startup building the next generation of developer tools.',
    bookmarked: false,
  },
  {
    id: 'job_4', title: 'Engineering Manager', company: 'GreenScale',
    location: 'Remote', matchPct: 89, salary: '$190k–$250k',
    postedAt: '2 days ago', jobType: 'Full-time', experienceLevel: 'Lead/VP',
    skills: ['Leadership', 'Agile', 'Scale'],
    description: 'Lead a team of 8 engineers. Drive technical strategy and mentor junior engineers.',
    bookmarked: true,
  },
  {
    id: 'job_5', title: 'UX Research Lead', company: 'Anthropic',
    location: 'San Francisco, CA', matchPct: 78, salary: '$150k–$220k',
    postedAt: '3 days ago', jobType: 'Full-time', experienceLevel: 'Senior',
    skills: ['User Research', 'Figma', 'Usability Testing'],
    description: 'Shape the future of human-AI interaction through rigorous user research.',
    bookmarked: false,
  },
  {
    id: 'job_6', title: 'Data Scientist', company: 'Stripe',
    location: 'Remote', matchPct: 71, salary: '$130k–$190k',
    postedAt: '4 days ago', jobType: 'Full-time', experienceLevel: 'Mid Level',
    skills: ['Python', 'SQL', 'Machine Learning'],
    description: 'Analyze payment data to identify patterns and improve fraud detection.',
    bookmarked: false,
  },
  {
    id: 'job_7', title: 'Frontend Architect', company: 'Vercel',
    location: 'Remote', matchPct: 95, salary: '$160k–$240k',
    postedAt: '1 week ago', jobType: 'Full-time', experienceLevel: 'Lead/VP',
    skills: ['React', 'TypeScript', 'Next.js', 'Performance'],
    description: 'Define the frontend architecture for Vercel\'s developer platform.',
    bookmarked: false,
  },
  {
    id: 'job_8', title: 'Mobile Designer', company: 'Figma',
    location: 'San Francisco, CA', matchPct: 87, salary: '$140k–$200k',
    postedAt: '1 week ago', jobType: 'Contract', experienceLevel: 'Senior',
    skills: ['Figma', 'iOS Design', 'Android Design'],
    description: 'Design Figma\'s mobile app experience used by 10 million+ designers.',
    bookmarked: false,
  },
];

export const MOCK_ROADMAP_NODES = [
  { id: 'html_css', title: 'HTML & CSS Mastery', level: 'Beginner', duration: '2 Weeks', category: 'Frontend', status: 'completed', x: 180, y: 350, description: 'Master semantic HTML5 and modern CSS including Flexbox, Grid, and animations.', resources: [{ name: 'MDN Web Docs', url: 'https://developer.mozilla.org' }, { name: 'CSS Tricks', url: 'https://css-tricks.com' }], checkpoints: [{ id: 1, text: 'Build 5 layouts from scratch', done: true }, { id: 2, text: 'Complete Flexbox Froggy', done: true }, { id: 3, text: 'CSS Grid Garden', done: true }] },
  { id: 'js_es6', title: 'JavaScript ES6+', level: 'Beginner', duration: '4 Weeks', category: 'Frontend', status: 'completed', x: 340, y: 350, description: 'Modern JavaScript including Promises, async/await, modules, and ES6+ features.', resources: [{ name: 'You Don\'t Know JS', url: 'https://github.com/getify/You-Dont-Know-JS' }, { name: 'javascript.info', url: 'https://javascript.info' }], checkpoints: [{ id: 1, text: 'Build To-Do App', done: true }, { id: 2, text: 'Promises exercise completed', done: true }, { id: 3, text: 'Module bundler project', done: false }] },
  { id: 'react_ecosystem', title: 'React & Ecosystem', level: 'Intermediate', duration: '6 Weeks', category: 'Frontend', status: 'active', x: 460, y: 220, description: 'Hooks, State Management, and Next.js integration.', resources: [{ name: 'Epic React', url: 'https://epicreact.dev' }, { name: 'Real-time Chat App', url: '#' }], checkpoints: [{ id: 1, text: 'Complete Capstone Project', done: false }, { id: 2, text: 'Score 80% on Assessment', done: false }, { id: 3, text: 'Peer Review Completed', done: false }] },
  { id: 'typescript', title: 'TypeScript', level: 'Intermediate', duration: '3 Weeks', category: 'Frontend', status: 'locked', x: 620, y: 220, description: 'Type safety, generics, and advanced TypeScript patterns.', resources: [], checkpoints: [] },
  { id: 'nodejs_express', title: 'Node.js & Express', level: 'Intermediate', duration: '4 Weeks', category: 'Backend', status: 'locked', x: 460, y: 420, description: 'Server-side JavaScript with Express framework.', resources: [], checkpoints: [] },
  { id: 'postgres', title: 'PostgreSQL', level: 'Intermediate', duration: '3 Weeks', category: 'Backend', status: 'locked', x: 620, y: 420, description: 'Relational databases, SQL, and query optimization.', resources: [], checkpoints: [] },
  { id: 'python_ds', title: 'Python Data Science', level: 'Beginner', duration: '4 Weeks', category: 'AI/ML', status: 'available', x: 460, y: 520, description: 'NumPy, Pandas, Matplotlib, and Scikit-learn fundamentals.', resources: [{ name: 'Kaggle Courses', url: 'https://kaggle.com/learn' }], checkpoints: [{ id: 1, text: 'Complete first Kaggle competition', done: false }, { id: 2, text: 'Build EDA project', done: false }] },
  { id: 'devops', title: 'DevOps & CI/CD', level: 'Intermediate', duration: '3 Weeks', category: 'DevOps', status: 'locked', x: 620, y: 520, description: 'Docker, GitHub Actions, and deployment workflows.', resources: [], checkpoints: [] },
];

export const MOCK_INTERVIEW_SESSIONS = [
  { id: 'sess_1', date: 'Oct 20', topic: 'Amazon Mock Loop', score: 82, status: 'Above Average', questions: ['Tell me about a time you delivered a project under tight deadlines.', 'Design a URL shortener.', 'What\'s your greatest professional failure?'], feedback: 'Strong communication, clear STAR format. Improve system design depth.' },
  { id: 'sess_2', date: 'Oct 18', topic: 'System Design: WhatsApp', score: 68, status: 'Needs Improvement', questions: ['Design a messaging system for 2 billion users.', 'How would you handle message delivery guarantees?'], feedback: 'Good high-level design. Need to focus on consistency vs availability tradeoffs.' },
  { id: 'sess_3', date: 'Oct 15', topic: 'Behavioral: Conflict Res.', score: 94, status: 'Mastered', questions: ['Describe a conflict with a coworker and how you resolved it.', 'How do you handle disagreements with your manager?'], feedback: 'Excellent empathy and structured approach. Ready for FAANG behavioral rounds.' },
];

export const MOCK_ACTIVITY = [
  { id: 1, text: '94% Match found for "Staff UI/UX Designer" at Figma', time: '12 mins ago', type: 'match' },
  { id: 2, text: 'New Achievement: "The Perfectionist" unlocked', time: '2 hours ago', type: 'achievement' },
  { id: 3, text: 'Skill Gap: Add "Framer" to your resume for higher scores', time: '4 hours ago', type: 'tip' },
  { id: 4, text: '88% Match found for "Product Designer" at Stripe', time: 'Yesterday', type: 'match' },
  { id: 5, text: 'Resume "Software Lead" viewed by 3 recruiters', time: '2 days ago', type: 'view' },
];

// ─── Seed localStorage ────────────────────────────────────────────────────────
export function seedMockData() {
  if (!localStorage.getItem('rg_seeded')) {
    localStorage.setItem('rg_user', JSON.stringify(MOCK_USER));
    localStorage.setItem('rg_resumes', JSON.stringify(MOCK_RESUMES));
    localStorage.setItem('rg_jobs', JSON.stringify(MOCK_JOBS));
    localStorage.setItem('rg_roadmap', JSON.stringify(MOCK_ROADMAP_NODES));
    localStorage.setItem('rg_interview_sessions', JSON.stringify(MOCK_INTERVIEW_SESSIONS));
    localStorage.setItem('rg_activity', JSON.stringify(MOCK_ACTIVITY));
    localStorage.setItem('rg_theme', 'dark');
    localStorage.setItem('rg_seeded', 'true');
  }
}

// ─── Storage Helpers ──────────────────────────────────────────────────────────
export const storage = {
  get: (key, fallback = null) => {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch { return fallback; }
  },
  set: (key, value) => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  },
  remove: (key) => localStorage.removeItem(key),
  getUser: () => storage.get('rg_user', MOCK_USER),
  setUser: (u) => storage.set('rg_user', u),
  getResumes: () => storage.get('rg_resumes', []),
  setResumes: (r) => storage.set('rg_resumes', r),
  getJobs: () => storage.get('rg_jobs', []),
  setJobs: (j) => storage.set('rg_jobs', j),
  getRoadmap: () => storage.get('rg_roadmap', []),
  setRoadmap: (r) => storage.set('rg_roadmap', r),
  getSessions: () => storage.get('rg_interview_sessions', []),
  setSessions: (s) => storage.set('rg_interview_sessions', s),
  getActivity: () => storage.get('rg_activity', []),
  getTheme: () => localStorage.getItem('rg_theme') || 'dark',
  setTheme: (t) => localStorage.setItem('rg_theme', t),
  isLoggedIn: () => !!localStorage.getItem('rg_auth_token'),
  login: (token) => localStorage.setItem('rg_auth_token', token),
  logout: () => {
    localStorage.removeItem('rg_auth_token');
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },
};
