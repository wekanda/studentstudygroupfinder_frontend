const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const getAuthHeaders = () => {
  const token = localStorage.getItem('token');
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const api = {
  async request(endpoint, options = {}) {
    const response = await fetch(`${API_URL}${endpoint}`, {
      headers: {
        'Content-Type': 'application/json',
        ...getAuthHeaders(),
        ...options.headers,
      },
      ...options,
    });
    
    if (!response.ok) {
      const error = await response.json().catch(() => ({ message: 'Request failed' }));
      throw new Error(error.message || 'Request failed');
    }
    
    return response.json();
  },
  
  auth: {
    register: (data) => api.request('/auth/register', { method: 'POST', body: JSON.stringify(data) }),
    login: (data) => api.request('/auth/login', { method: 'POST', body: JSON.stringify(data) }),
    me: () => api.request('/auth/me'),
  },
  
  groups: {
    getAll: (params = {}) => {
      const query = new URLSearchParams(params).toString();
      return api.request(`/groups${query ? `?${query}` : ''}`);
    },
    getById: (id) => api.request(`/groups/${id}`),
    create: (data) => api.request('/groups', { method: 'POST', body: JSON.stringify(data) }),
    update: (id, data) => api.request(`/groups/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
    delete: (id) => api.request(`/groups/${id}`, { method: 'DELETE' }),
    join: (id) => api.request(`/groups/${id}/join`, { method: 'POST' }),
    leave: (id) => api.request(`/groups/${id}/leave`, { method: 'POST' }),
    removeMember: (groupId, memberId) => api.request(`/groups/${groupId}/members/${memberId}`, { method: 'DELETE' }),
  },
  
  sessions: {
    getByGroup: (groupId) => api.request(`/sessions/group/${groupId}`),
    create: (groupId, data) => api.request(`/sessions/group/${groupId}`, { method: 'POST', body: JSON.stringify(data) }),
    delete: (id) => api.request(`/sessions/${id}`, { method: 'DELETE' }),
    getMy: () => api.request('/sessions/my-sessions'),
  },
  
  posts: {
    getByGroup: (groupId) => api.request(`/posts/group/${groupId}`),
    create: (groupId, data) => api.request(`/posts/group/${groupId}`, { method: 'POST', body: JSON.stringify(data) }),
    delete: (id) => api.request(`/posts/${id}`, { method: 'DELETE' }),
  },
  
  dashboard: {
    student: () => api.request('/dashboard/student'),
    admin: () => api.request('/dashboard/admin'),
  },
};