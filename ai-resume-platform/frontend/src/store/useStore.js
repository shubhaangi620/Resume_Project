// ─── Zustand Global Store ────────────────────────────────────────────────────
import { create } from 'zustand';
import { storage, seedMockData } from '../utils/mockData';
import { authAPI } from '../services/api';

// Seed data on first import
seedMockData();

const useStore = create((set, get) => ({
  // ─── Theme ───────────────────────────────────────────────────────────────
  theme: storage.getTheme(),
  toggleTheme: () => {
    const next = get().theme === 'dark' ? 'light' : 'dark';
    storage.setTheme(next);
    document.documentElement.classList.toggle('dark', next === 'dark');
    set({ theme: next });
  },
  initTheme: () => {
    const t = storage.getTheme();
    document.documentElement.classList.toggle('dark', t === 'dark');
    set({ theme: t });
  },

  // ─── Auth ─────────────────────────────────────────────────────────────────
  isAuthenticated: storage.isLoggedIn(),
  authUser: storage.get('rg_user', null),
  login: async (email, password) => {
    const res = await authAPI.login({ email, password });
    const { token, user } = res.data;
    localStorage.setItem('token', token);
    storage.setUser(user);
    set({ isAuthenticated: true, authUser: user, user });
    return user;
  },
  register: async (name, email, password) => {
    const res = await authAPI.register({ name, email, password });
    const { token, user } = res.data;
    localStorage.setItem('token', token);
    storage.setUser(user);
    set({ isAuthenticated: true, authUser: user, user });
    return user;
  },
  logout: () => {
    localStorage.removeItem('token');
    storage.logout();
    set({ isAuthenticated: false, authUser: null });
  },

  // ─── User Profile ─────────────────────────────────────────────────────────
  user: storage.getUser(),
  updateUser: (updates) => {
    const updated = { ...get().user, ...updates };
    storage.setUser(updated);
    set({ user: updated, authUser: updated });
  },

  // ─── Resumes ──────────────────────────────────────────────────────────────
  resumes: storage.getResumes(),
  addResume: (resume) => {
    const updated = [resume, ...get().resumes];
    storage.setResumes(updated);
    set({ resumes: updated });
  },
  updateResume: (id, updates) => {
    const updated = get().resumes.map(r => r.id === id ? { ...r, ...updates } : r);
    storage.setResumes(updated);
    set({ resumes: updated });
  },
  deleteResume: (id) => {
    const updated = get().resumes.filter(r => r.id !== id);
    storage.setResumes(updated);
    set({ resumes: updated });
  },

  // ─── Jobs ─────────────────────────────────────────────────────────────────
  jobs: storage.getJobs(),
  toggleBookmark: (jobId) => {
    const updated = get().jobs.map(j => j.id === jobId ? { ...j, bookmarked: !j.bookmarked } : j);
    storage.setJobs(updated);
    set({ jobs: updated });
  },
  selectedJob: null,
  setSelectedJob: (job) => set({ selectedJob: job }),

  // ─── Roadmap ──────────────────────────────────────────────────────────────
  roadmapNodes: storage.getRoadmap(),
  selectedNode: null,
  setSelectedNode: (node) => set({ selectedNode: node }),
  markNodeComplete: (nodeId) => {
    const updated = get().roadmapNodes.map(n => {
      if (n.id === nodeId) return { ...n, status: 'completed' };
      // Unlock next dependent nodes
      return n;
    });
    storage.setRoadmap(updated);
    set({ roadmapNodes: updated });
  },
  updateNodeCheckpoint: (nodeId, checkpointId, done) => {
    const updated = get().roadmapNodes.map(n => {
      if (n.id !== nodeId) return n;
      return {
        ...n,
        checkpoints: n.checkpoints.map(c => c.id === checkpointId ? { ...c, done } : c),
      };
    });
    storage.setRoadmap(updated);
    set({ roadmapNodes: updated });
  },
  getCareerReadiness: () => {
    const nodes = get().roadmapNodes;
    const total = nodes.length;
    const done = nodes.filter(n => n.status === 'completed').length;
    return total > 0 ? Math.round((done / total) * 100) : 0;
  },

  // ─── Interview Sessions ───────────────────────────────────────────────────
  interviewSessions: storage.getSessions(),
  addSession: (session) => {
    const updated = [session, ...get().interviewSessions];
    storage.setSessions(updated);
    set({ interviewSessions: updated });
  },

  // ─── Activity Feed ────────────────────────────────────────────────────────
  activities: storage.getActivity(),
  addActivity: (text, type = 'info') => {
    const item = { id: Date.now(), text, time: 'Just now', type };
    const updated = [item, ...get().activities].slice(0, 20);
    storage.set('rg_activity', updated);
    set({ activities: updated });
  },

  // ─── UI State ─────────────────────────────────────────────────────────────
  sidebarOpen: true,
  toggleSidebar: () => set(s => ({ sidebarOpen: !s.sidebarOpen })),

  // Career tasks
  toggleCareerTask: (taskId) => {
    const user = get().user;
    const updated = {
      ...user,
      careerTasks: user.careerTasks.map(t => t.id === taskId ? { ...t, done: !t.done } : t),
    };
    storage.setUser(updated);
    set({ user: updated });
  },
}));

export default useStore;
