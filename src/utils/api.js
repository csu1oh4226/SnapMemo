import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 요청 인터셉터: 토큰 추가
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// 응답 인터셉터: 401 에러 처리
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

// Auth API
export const signup = (email, password) => {
  return api.post('/api/auth/signup', { email, password });
};

export const login = (email, password) => {
  return api.post('/api/auth/login', { email, password });
};

// Memos API
export const getMemos = () => {
  return api.get('/api/memos').then((res) => res.data);
};

export const createMemo = (memo) => {
  return api.post('/api/memos', memo).then((res) => res.data);
};

export const updateMemo = (id, memo) => {
  return api.put(`/api/memos/${id}`, memo).then((res) => res.data);
};

export const deleteMemo = (id) => {
  return api.delete(`/api/memos/${id}`).then((res) => res.data);
};

export default api;

