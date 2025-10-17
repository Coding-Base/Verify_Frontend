// src/api.ts
import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: { 'Content-Type': 'application/json' },
});

// Request interceptor attaches token unless request config includes `skipAuth: true`
api.interceptors.request.use((config: any) => {
  // allow callers to skip attaching Authorization header (useful for token endpoints)
  if (config && config.skipAuth) {
    return config;
  }

  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers = config.headers || {};
    if (!config.headers['Authorization'] && !config.headers['authorization']) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
  }
  return config;
}, (error) => Promise.reject(error));

export default api;
