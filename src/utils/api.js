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

// 응답 인터셉터: 네트워크 오류 및 401 처리
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // 네트워크 오류 로깅
    if (!error.response) {
      console.error('API 요청 실패:', error.message);
      if (error.code === 'ERR_NETWORK' || error.message.includes('Network Error')) {
        console.error('백엔드 서버에 연결할 수 없습니다. 서버가 실행 중인지 확인하세요.');
      }
    }
    
    // 401 에러 처리 (인증 실패)
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      // 회원가입/로그인 페이지에서는 리다이렉트하지 않음
      if (!window.location.pathname.includes('/login') && !window.location.pathname.includes('/signup')) {
        window.location.href = '/login';
      }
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
export const getMemos = (searchQuery = '') => {
  const url = searchQuery 
    ? `/api/memos?search=${encodeURIComponent(searchQuery)}`
    : '/api/memos';
  return api.get(url).then((res) => res.data);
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

