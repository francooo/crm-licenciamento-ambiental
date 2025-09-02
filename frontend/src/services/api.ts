import axios from 'axios';

const API_BASE_URL = 'http://192.168.18.160:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

// Interceptor para adicionar token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const authAPI = {
  login: (email: string, senha: string) => 
    api.post('/auth/login', { email, senha }),
  register: (data: any) => 
    api.post('/auth/register', data),
};

// Companies
export const companiesAPI = {
  getAll: () => api.get('/companies'),
  create: (data: any) => api.post('/companies', data),
  update: (id: number, data: any) => api.put(`/companies/${id}`, data),
};

// Licenses
export const licensesAPI = {
  getAll: () => api.get('/licenses'),
  create: (data: any) => api.post('/licenses', data),
  update: (id: number, data: any) => api.put(`/licenses/${id}`, data),
  getDashboard: () => api.get('/licenses/dashboard'),
};

export default api;