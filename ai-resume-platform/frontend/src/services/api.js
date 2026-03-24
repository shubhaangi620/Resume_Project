import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' }
});

// Request interceptor - add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me')
};

// Resume
export const resumeAPI = {
  upload: (formData) => api.post('/resume/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    timeout: 120000 // 2 min timeout for AI analysis
  }),
  getAll: () => api.get('/resume'),
  getOne: (id) => api.get(`/resume/${id}`),
  delete: (id) => api.delete(`/resume/${id}`)
};

// Jobs
export const jobsAPI = {
  getRecommendations: (resumeId) => api.get('/jobs/recommendations', {
    params: resumeId ? { resumeId } : {}
  }),
  saveJob: (data) => api.post('/jobs/save', data),
  getSaved: () => api.get('/jobs/saved'),
  removeSaved: (jobId) => api.delete(`/jobs/save/${jobId}`)
};

export default api;
