/**
 * Resume Genius - Shared Data Layer & Application Logic
 * Handles authentication, data management, and localStorage operations
 */

// ==================== CONSTANTS ====================
const STORAGE_KEYS = {
  USER: 'rg_user',
  RESUMES: 'rg_resumes',
  JOBS: 'rg_jobs',
  ROADMAP: 'rg_roadmap',
  INTERVIEWS: 'rg_interviews',
  ACTIVITIES: 'rg_activities',
  SETTINGS: 'rg_settings',
  THEME: 'rg_theme',
  DRAFTS: 'rg_drafts',
  APPLICATIONS: 'rg_applications'
};

// ==================== INITIALIZATION ====================
function initializeApp() {
  // Seed data on first load
  if (!localStorage.getItem(STORAGE_KEYS.USER)) {
    seedInitialData();
  }
  
  // Apply saved theme
  const savedTheme = localStorage.getItem(STORAGE_KEYS.THEME) || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);
  
  // Update last active timestamp
  updateLastActive();
}

function seedInitialData() {
  // Default user profile
  const defaultUser = {
    id: 'user_001',
    name: 'Alex Chen',
    email: 'alex.chen@resumegenius.io',
    phone: '+1 (555) 000-0000',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/alexchen-dev',
    github: 'github.com/alexchen-codes',
    portfolio: '',
    profilePicture: null,
    desiredRoles: ['Senior Product Designer', 'UX Architect', 'Add Role +'],
    salaryRange: { min: 140000, max: 180000 },
    availability: 'Within 2 weeks',
    workType: { remote: true, hybrid: true, onsite: false },
    notifications: {
      jobAlerts: true,
      analysisReports: true,
      careerTips: false
    },
    alertFrequency: 'Weekly',
    integrations: {
      linkedin: true,
      github: false,
      googleDrive: false
    },
    profileScore: 88,
    createdAt: Date.now()
  };
  
  // Sample resumes
  const sampleResumes = [
    {
      id: 'resume_001',
      title: 'Senior Product Designer',
      atsScore: 94,
      status: 'Best',
      updatedAt: Date.now() - 86400000,
      content: {
        name: 'Alex Chen',
        title: 'Senior Product Designer',
        email: 'alex.chen@resumegenius.io',
        phone: '+1 (555) 000-0000',
        location: 'San Francisco, CA',
        summary: 'Innovative Product Designer with 8+ years of experience building scalable design systems for high-growth FinTech platforms. Proven track record of improving user engagement by 42% through evidence-based research and rapid prototyping.',
        experience: [
          {
            title: 'Senior Product Designer',
            company: 'FinFlow Inc.',
            period: 'Jan 2021 — Present',
            achievements: [
              'Led redesign of the core mobile banking dashboard (DAU) by 22% within 3 months.',
              'Architected a comprehensive design system that reduced front-end development time by 30%.',
              'Mentored 4 junior designers and established new research protocols.'
            ]
          },
          {
            title: 'UX Designer',
            company: 'GreenLight Financial',
            period: 'May 2019 — Dec 2020',
            achievements: [
              'Collaborated with cross-functional teams to deliver an award-winning micro-investment platform for teenagers.',
              'Conducted user research with 400+ participants to validate design decisions.'
            ]
          }
        ],
        skills: ['Figma', 'React', 'Design Systems', 'User Research', 'Prototyping', 'A/B Testing', 'Tailwind CSS', 'Interaction Design'],
        education: [
          {
            degree: 'BFA in Interaction Design',
            school: 'Rhode Island School of Design (RISD)',
            period: '2014 — 2018'
          }
        ]
      }
    },
    {
      id: 'resume_002',
      title: 'Software Engineer Lead',
      atsScore: 89,
      status: 'Great',
      updatedAt: Date.now() - 172800000,
      content: {
        name: 'Alex Chen',
        title: 'Software Engineer Lead',
        summary: 'Full-stack engineer specializing in scalable web applications and cloud infrastructure.'
      }
    },
    {
      id: 'resume_003',
      title: 'Marketing Manager v2',
      atsScore: 94,
      status: 'Best',
      updatedAt: Date.now() - 259200000,
      content: {
        name: 'Alex Chen',
        title: 'Marketing Manager',
        summary: 'Results-driven marketing professional with expertise in digital campaigns and brand strategy.'
      }
    },
    {
      id: 'resume_004',
      title: 'Data Scientist',
      atsScore: 91,
      status: 'Best',
      updatedAt: new Date('2022-10-15').getTime(),
      content: {
        name: 'Alex Chen',
        title: 'Data Scientist',
        summary: 'Machine learning expert with strong statistical background.'
      }
    },
    {
      id: 'resume_005',
      title: 'Project Coordinator',
      atsScore: 83,
      status: 'Draft',
      updatedAt: new Date('2022-10-20').getTime(),
      content: {
        name: 'Alex Chen',
        title: 'Project Coordinator',
        summary: 'Detail-oriented coordinator with excellent organizational skills.'
      }
    },
    {
      id: 'resume_006',
      title: 'Sales Director',
      atsScore: 88,
      status: 'Best',
      updatedAt: new Date('2023-10-25').getTime(),
      content: {
        name: 'Alex Chen',
        title: 'Sales Director',
        summary: 'Strategic sales leader with proven track record in enterprise software.'
      }
    }
  ];
  
  // Sample job listings
  const sampleJobs = [
    {
      id: 'job_001',
      title: 'Senior Frontend Engineer',
      company: 'TechFlow Systems',
      location: 'New York, NY (remote)',
      matchPercent: 96,
      salary: { min: 130000, max: 220000 },
      type: 'Full-time',
      level: 'Senior',
      skills: ['React', 'TypeScript', 'Next.js', 'Tailwind'],
      postedAt: Date.now() - 7200000,
      description: 'We are seeking an experienced frontend engineer to join our team building next-generation financial applications.',
      remote: true,
      bookmarked: false
    },
    {
      id: 'job_002',
      title: 'Product Designer (L5)',
      company: 'CreativePulse',
      location: 'Austin, TX',
      matchPercent: 92,
      salary: { min: 140000, max: 195000 },
      type: 'Full-time',
      level: 'Senior',
      skills: ['Figma', 'Prototyping', 'Design Systems', 'User Research'],
      postedAt: Date.now() - 18000000,
      description: 'Join our design team to shape the future of creative collaboration tools.',
      remote: false,
      bookmarked: true
    },
    {
      id: 'job_003',
      title: 'Full Stack Developer',
      company: 'Nexus AI',
      location: 'San Francisco, CA',
      matchPercent: 74,
      salary: { min: 150000, max: 200000 },
      type: 'Full-time',
      level: 'Mid-level',
      skills: ['Node.js', 'PostgreSQL', 'React', 'AWS'],
      postedAt: Date.now() - 86400000,
      description: 'Build scalable AI-powered applications with cutting-edge technologies.',
      remote: true,
      bookmarked: false
    },
    {
      id: 'job_004',
      title: 'Engineering Manager',
      company: 'DriveScale',
      location: 'Remote',
      matchPercent: 86,
      salary: { min: 130000, max: 170000 },
      type: 'Full-time',
      level: 'Lead/VP',
      skills: ['Leadership', 'Agile', 'System Design', 'Scrum'],
      postedAt: Date.now() - 172800000,
      description: 'Lead a team of talented engineers building distributed systems at scale.',
      remote: true,
      bookmarked: false
    }
  ];
  
  // Roadmap nodes
  const roadmapNodes = [
    {
      id: 'node_001',
      title: 'HTML & CSS Mastery',
      specialization: 'Frontend',
      duration: '2-3 weeks',
      difficulty: 'Beginner',
      completed: true,
      locked: false,
      position: { x: 100, y: 200 },
      description: 'Master modern HTML5 semantics and CSS3 including Flexbox, Grid, and responsive design.',
      resources: [
        { title: 'MDN Web Docs', url: 'https://developer.mozilla.org' },
        { title: 'CSS Tricks - Complete Guide', url: 'https://css-tricks.com' }
      ],
      checkpoints: [
        { text: 'Build a responsive portfolio site', completed: true },
        { text: 'Master Flexbox and Grid', completed: true },
        { text: 'Complete CSS animations project', completed: true }
      ]
    },
    {
      id: 'node_002',
      title: 'JavaScript ES6+',
      specialization: 'Frontend',
      duration: '3-4 weeks',
      difficulty: 'Intermediate',
      completed: true,
      locked: false,
      position: { x: 250, y: 150 },
      description: 'Deep dive into modern JavaScript including async/await, modules, and functional programming.',
      resources: [
        { title: 'JavaScript.info', url: 'https://javascript.info' },
        { title: 'You Don\'t Know JS', url: 'https://github.com/getify/You-Dont-Know-JS' }
      ],
      checkpoints: [
        { text: 'Understand closures and prototypes', completed: true },
        { text: 'Build async data fetching app', completed: true },
        { text: 'Master ES6+ features', completed: true }
      ]
    },
    {
      id: 'node_003',
      title: 'React & Ecosystem',
      specialization: 'Frontend',
      duration: '6 weeks',
      difficulty: 'Intermediate',
      completed: false,
      locked: false,
      position: { x: 400, y: 200 },
      description: 'Hooks, State Management, and Next.js integration.',
      resources: [
        { title: 'Epic React', url: 'https://epicreact.dev' },
        { title: 'React Docs', url: 'https://react.dev' }
      ],
      checkpoints: [
        { text: 'Complete Capstone Project', completed: false },
        { text: 'Score 80% on Assessment', completed: false },
        { text: 'Peer Review Completed', completed: false }
      ]
    },
    {
      id: 'node_004',
      title: 'Node.js & Express',
      specialization: 'Backend',
      duration: '4-5 weeks',
      difficulty: 'Intermediate',
      completed: false,
      locked: false,
      position: { x: 250, y: 350 },
      description: 'Build RESTful APIs and understand server-side JavaScript.',
      resources: [
        { title: 'Node.js Docs', url: 'https://nodejs.org' },
        { title: 'Express.js Guide', url: 'https://expressjs.com' }
      ],
      checkpoints: [
        { text: 'Build REST API with authentication', completed: false },
        { text: 'Implement middleware patterns', completed: false },
        { text: 'Deploy to production', completed: false }
      ]
    },
    {
      id: 'node_005',
      title: 'Python Data Science',
      specialization: 'AI/ML',
      duration: '8-10 weeks',
      difficulty: 'Intermediate',
      completed: false,
      locked: true,
      position: { x: 550, y: 300 },
      description: 'Master NumPy, Pandas, and basic machine learning algorithms.',
      resources: [],
      checkpoints: []
    }
  ];
  
  // Interview sessions
  const interviewSessions = [
    {
      id: 'session_001',
      title: 'Amazon Mock Loop',
      date: new Date('2023-10-28').getTime(),
      score: 82,
      rating: 'Above Average',
      topics: { algorithms: 88, systemDesign: 62, communication: 94 }
    },
    {
      id: 'session_002',
      title: 'System Design: WhatsApp',
      date: new Date('2023-10-18').getTime(),
      score: 68,
      rating: 'Needs Improvement',
      topics: { systemDesign: 68 }
    },
    {
      id: 'session_003',
      title: 'Behavioral: Conflict Res.',
      date: new Date('2023-10-18').getTime(),
      score: 94,
      rating: 'Excellent',
      topics: { behavioral: 94 }
    }
  ];
  
  // Activity feed
  const activities = [
    {
      id: 'act_001',
      type: 'match',
      title: '65% Match found for \'Staff UI/UX Designer\' at Figma',
      time: Date.now() - 3600000
    },
    {
      id: 'act_002',
      type: 'achievement',
      title: 'New Achievement: \'The Perfectionist\' unlocked',
      time: Date.now() - 7200000
    },
    {
      id: 'act_003',
      type: 'skill',
      title: 'Skill Gap: Add \'Framer\' to your resume for bigger pool',
      time: Date.now() - 28800000
    },
    {
      id: 'act_004',
      type: 'match',
      title: 'Interview request raised for \'Product Designer\' at Stripe',
      time: Date.now() - 86400000
    },
    {
      id: 'act_005',
      type: 'resume',
      title: 'Resume: Lead viewed by 3 recruiters',
      time: Date.now() - 259200000
    }
  ];
  
  // Career tasks
  const settings = {
    careerTasks: [
      { id: 'task_001', text: 'Link LinkedIn profile', completed: false },
      { id: 'task_002', text: 'Update job preferences', completed: false },
      { id: 'task_003', text: 'Add 3 more skill tags', completed: false },
      { id: 'task_004', text: 'Complete AI interview prep', completed: false }
    ]
  };
  
  // Save all to localStorage
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(defaultUser));
  localStorage.setItem(STORAGE_KEYS.RESUMES, JSON.stringify(sampleResumes));
  localStorage.setItem(STORAGE_KEYS.JOBS, JSON.stringify(sampleJobs));
  localStorage.setItem(STORAGE_KEYS.ROADMAP, JSON.stringify(roadmapNodes));
  localStorage.setItem(STORAGE_KEYS.INTERVIEWS, JSON.stringify(interviewSessions));
  localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(activities));
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
  localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify([]));
  localStorage.setItem(STORAGE_KEYS.THEME, 'dark');
}

// ==================== AUTHENTICATION ====================
function login(email, password) {
  const user = getUser();
  if (user && user.email === email) {
    sessionStorage.setItem('rg_session', 'active');
    return { success: true, user };
  }
  return { success: false, error: 'Invalid credentials' };
}

function signup(name, email, password) {
  const newUser = {
    id: 'user_' + Date.now(),
    name,
    email,
    phone: '',
    location: '',
    linkedin: '',
    github: '',
    portfolio: '',
    profilePicture: null,
    desiredRoles: [],
    salaryRange: { min: 0, max: 0 },
    availability: '',
    workType: { remote: true, hybrid: true, onsite: true },
    notifications: {
      jobAlerts: true,
      analysisReports: true,
      careerTips: true
    },
    alertFrequency: 'Weekly',
    integrations: {},
    profileScore: 20,
    createdAt: Date.now()
  };
  
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(newUser));
  sessionStorage.setItem('rg_session', 'active');
  return { success: true, user: newUser };
}

function logout() {
  sessionStorage.removeItem('rg_session');
  window.location.href = 'login.html';
}

function isAuthenticated() {
  return sessionStorage.getItem('rg_session') === 'active';
}

function requireAuth() {
  if (!isAuthenticated()) {
    window.location.href = 'login.html';
  }
}

function updateLastActive() {
  const user = getUser();
  if (user) {
    user.lastActive = Date.now();
    saveUser(user);
  }
}

// ==================== USER MANAGEMENT ====================
function getUser() {
  const userData = localStorage.getItem(STORAGE_KEYS.USER);
  return userData ? JSON.parse(userData) : null;
}

function saveUser(user) {
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
}

function updateUserProfile(updates) {
  const user = getUser();
  Object.assign(user, updates);
  saveUser(user);
  return user;
}

function getUserInitials(name) {
  if (!name) return 'U';
  return name.split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

// ==================== RESUME MANAGEMENT ====================
function getResumes() {
  const resumesData = localStorage.getItem(STORAGE_KEYS.RESUMES);
  return resumesData ? JSON.parse(resumesData) : [];
}

function saveResumes(resumes) {
  localStorage.setItem(STORAGE_KEYS.RESUMES, JSON.stringify(resumes));
}

function getResume(id) {
  const resumes = getResumes();
  return resumes.find(r => r.id === id);
}

function addResume(resume) {
  const resumes = getResumes();
  resume.id = 'resume_' + Date.now();
  resume.updatedAt = Date.now();
  resumes.unshift(resume);
  saveResumes(resumes);
  addActivity({
    type: 'resume',
    title: `New resume ${resume.title} uploaded`,
    time: Date.now()
  });
  return resume;
}

function updateResume(id, updates) {
  const resumes = getResumes();
  const index = resumes.findIndex(r => r.id === id);
  if (index !== -1) {
    resumes[index] = { ...resumes[index], ...updates, updatedAt: Date.now() };
    saveResumes(resumes);
    return resumes[index];
  }
  return null;
}

function deleteResume(id) {
  const resumes = getResumes();
  const filtered = resumes.filter(r => r.id !== id);
  saveResumes(filtered);
}

// ==================== JOB MANAGEMENT ====================
function getJobs() {
  const jobsData = localStorage.getItem(STORAGE_KEYS.JOBS);
  return jobsData ? JSON.parse(jobsData) : [];
}

function saveJobs(jobs) {
  localStorage.setItem(STORAGE_KEYS.JOBS, JSON.stringify(jobs));
}

function toggleJobBookmark(jobId) {
  const jobs = getJobs();
  const job = jobs.find(j => j.id === jobId);
  if (job) {
    job.bookmarked = !job.bookmarked;
    saveJobs(jobs);
  }
  return job;
}

function addJobApplication(jobId, applicationData) {
  const applications = JSON.parse(localStorage.getItem(STORAGE_KEYS.APPLICATIONS) || '[]');
  applications.push({
    id: 'app_' + Date.now(),
    jobId,
    ...applicationData,
    appliedAt: Date.now()
  });
  localStorage.setItem(STORAGE_KEYS.APPLICATIONS, JSON.stringify(applications));
}

// ==================== ROADMAP MANAGEMENT ====================
function getRoadmap() {
  const roadmapData = localStorage.getItem(STORAGE_KEYS.ROADMAP);
  return roadmapData ? JSON.parse(roadmapData) : [];
}

function saveRoadmap(roadmap) {
  localStorage.setItem(STORAGE_KEYS.ROADMAP, JSON.stringify(roadmap));
}

function updateNodeProgress(nodeId, updates) {
  const roadmap = getRoadmap();
  const node = roadmap.find(n => n.id === nodeId);
  if (node) {
    Object.assign(node, updates);
    saveRoadmap(roadmap);
  }
  return node;
}

function toggleCheckpoint(nodeId, checkpointIndex) {
  const roadmap = getRoadmap();
  const node = roadmap.find(n => n.id === nodeId);
  if (node && node.checkpoints[checkpointIndex]) {
    node.checkpoints[checkpointIndex].completed = !node.checkpoints[checkpointIndex].completed;
    saveRoadmap(roadmap);
  }
  return node;
}

function getCareerReadiness() {
  const roadmap = getRoadmap();
  const completed = roadmap.filter(n => n.completed).length;
  const total = roadmap.length;
  return Math.round((completed / total) * 100);
}

// ==================== INTERVIEW MANAGEMENT ====================
function getInterviews() {
  const interviewsData = localStorage.getItem(STORAGE_KEYS.INTERVIEWS);
  return interviewsData ? JSON.parse(interviewsData) : [];
}

function saveInterviews(interviews) {
  localStorage.setItem(STORAGE_KEYS.INTERVIEWS, JSON.stringify(interviews));
}

function addInterviewSession(session) {
  const interviews = getInterviews();
  session.id = 'session_' + Date.now();
  session.date = Date.now();
  interviews.unshift(session);
  saveInterviews(interviews);
  return session;
}

// ==================== ACTIVITY FEED ====================
function getActivities() {
  const activitiesData = localStorage.getItem(STORAGE_KEYS.ACTIVITIES);
  return activitiesData ? JSON.parse(activitiesData) : [];
}

function addActivity(activity) {
  const activities = getActivities();
  activity.id = 'act_' + Date.now();
  activity.time = activity.time || Date.now();
  activities.unshift(activity);
  // Keep only last 50 activities
  if (activities.length > 50) {
    activities.splice(50);
  }
  localStorage.setItem(STORAGE_KEYS.ACTIVITIES, JSON.stringify(activities));
}

// ==================== SETTINGS ====================
function getSettings() {
  const settingsData = localStorage.getItem(STORAGE_KEYS.SETTINGS);
  return settingsData ? JSON.parse(settingsData) : { careerTasks: [] };
}

function saveSettings(settings) {
  localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
}

function toggleCareerTask(taskId) {
  const settings = getSettings();
  const task = settings.careerTasks.find(t => t.id === taskId);
  if (task) {
    task.completed = !task.completed;
    saveSettings(settings);
  }
  return settings;
}

// ==================== THEME MANAGEMENT ====================
function toggleTheme() {
  const currentTheme = document.documentElement.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', newTheme);
  localStorage.setItem(STORAGE_KEYS.THEME, newTheme);
  return newTheme;
}

function getTheme() {
  return localStorage.getItem(STORAGE_KEYS.THEME) || 'dark';
}

// ==================== UTILITY FUNCTIONS ====================
function formatDate(timestamp) {
  const date = new Date(timestamp);
  const now = new Date();
  const diffInSeconds = Math.floor((now - date) / 1000);
  
  if (diffInSeconds < 60) return 'just now';
  if (diffInSeconds < 3600) return `${Math.floor(diffInSeconds / 60)} minutes ago`;
  if (diffInSeconds < 86400) return `${Math.floor(diffInSeconds / 3600)} hours ago`;
  if (diffInSeconds < 604800) return `${Math.floor(diffInSeconds / 86400)} days ago`;
  
  return date.toLocaleDateString();
}

function formatRelativeTime(timestamp) {
  const seconds = Math.floor((Date.now() - timestamp) / 1000);
  
  if (seconds < 60) return 'just now';
  if (seconds < 3600) return `${Math.floor(seconds / 60)}m ago`;
  if (seconds < 86400) return `${Math.floor(seconds / 3600)}h ago`;
  if (seconds < 604800) return `${Math.floor(seconds / 86400)}d ago`;
  if (seconds < 2592000) return `${Math.floor(seconds / 604800)}w ago`;
  
  return new Date(timestamp).toLocaleDateString();
}

function showToast(message, type = 'info') {
  // Remove existing toasts
  const existingToast = document.querySelector('.toast');
  if (existingToast) {
    existingToast.remove();
  }
  
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  document.body.appendChild(toast);
  
  // Trigger animation
  setTimeout(() => toast.classList.add('show'), 10);
  
  // Remove after 3 seconds
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}

function generateUniqueId() {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

// ==================== DRAFTS MANAGEMENT ====================
function saveDraft(type, data) {
  const drafts = JSON.parse(localStorage.getItem(STORAGE_KEYS.DRAFTS) || '{}');
  drafts[type] = {
    data,
    savedAt: Date.now()
  };
  localStorage.setItem(STORAGE_KEYS.DRAFTS, JSON.stringify(drafts));
  showToast('Draft saved', 'success');
}

function getDraft(type) {
  const drafts = JSON.parse(localStorage.getItem(STORAGE_KEYS.DRAFTS) || '{}');
  return drafts[type]?.data || null;
}

function clearDraft(type) {
  const drafts = JSON.parse(localStorage.getItem(STORAGE_KEYS.DRAFTS) || '{}');
  delete drafts[type];
  localStorage.setItem(STORAGE_KEYS.DRAFTS, JSON.stringify(drafts));
}

// ==================== STATS CALCULATION ====================
function getDashboardStats() {
  const resumes = getResumes();
  const jobs = getJobs();
  
  const totalResumes = resumes.length;
  const avgAtsScore = resumes.length > 0
    ? Math.round(resumes.reduce((sum, r) => sum + r.atsScore, 0) / resumes.length)
    : 0;
  const jobsMatched = jobs.filter(j => j.matchPercent >= 70).length;
  const profileViews = 1200; // Mock data
  
  return {
    totalResumes,
    avgAtsScore,
    jobsMatched,
    profileViews,
    totalResumesChange: 12,
    avgAtsScoreChange: -5,
    jobsMatchedChange: 28,
    profileViewsChange: 18
  };
}

// Initialize app when loaded
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp);
} else {
  initializeApp();
}
