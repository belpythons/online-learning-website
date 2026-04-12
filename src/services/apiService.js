import api from './api';

// Security enhancement: encodeURIComponent is used on dynamic inputs to prevent HTTP Parameter Pollution (HPP) and Path Traversal

// Roadmaps API
export const roadmapsApi = {
  getAll: () => api.get('/roadmaps'),
  getById: (id) => api.get(`/roadmaps/${encodeURIComponent(id)}`),
};

// Topics API
export const topicsApi = {
  getByRoadmapId: (roadmapId) => api.get(`/topics/roadmap/${encodeURIComponent(roadmapId)}`),
  getById: (id) => api.get(`/topics/${encodeURIComponent(id)}`),
};

// Lessons API
export const lessonsApi = {
  getByTopicId: (topicId) => api.get(`/lessons/topic/${encodeURIComponent(topicId)}`),
  getById: (id) => api.get(`/lessons/${encodeURIComponent(id)}`),
};

// Progress API
export const progressApi = {
  getAll: () => api.get('/progress'),
  getByRoadmapId: (roadmapId) => api.get(`/progress/roadmap/${encodeURIComponent(roadmapId)}`),
  markComplete: (lessonId) => api.post('/progress/complete', { lessonId }),
  markIncomplete: (lessonId) => api.post('/progress/incomplete', { lessonId }),
};

// Notes API
export const notesApi = {
  getAll: () => api.get('/notes'),
  getByLessonId: (lessonId) => api.get(`/notes/lesson/${encodeURIComponent(lessonId)}`),
  create: (data) => api.post('/notes', data),
  update: (id, data) => api.put(`/notes/${encodeURIComponent(id)}`, data),
  delete: (id) => api.delete(`/notes/${encodeURIComponent(id)}`),
};

// Comments API
export const commentsApi = {
  getByLessonId: (lessonId) => api.get(`/comments/lesson/${encodeURIComponent(lessonId)}`),
  create: (data) => api.post('/comments', data),
  update: (id, data) => api.put(`/comments/${encodeURIComponent(id)}`, data),
  delete: (id) => api.delete(`/comments/${encodeURIComponent(id)}`),
};

// Search API
export const searchApi = {
  search: (query) => api.get(`/search?q=${encodeURIComponent(query)}`),
};

// Auth API
export const authApi = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (data) => api.post('/auth/register', data),
  getProfile: () => api.get('/auth/me'),
};

// Legacy Exports (Placeholders to prevent build errors)
export const programsApi = {
  getAll: () => Promise.resolve({ data: [] }),
};

export const aboutApi = {
  getAll: () => Promise.resolve({ data: [] }),
};

export const contactApi = {
  send: (data) => Promise.resolve({ data: { success: true } }),
};

export const documentariesApi = {
  getAll: () => Promise.resolve({ data: [] }),
};

export const forumsApi = {
  getAll: () => Promise.resolve({ data: [] }),
};

export const postsApi = {
  getAll: () => Promise.resolve({ data: [] }),
  getById: (id) => Promise.resolve({ data: {} }),
};
