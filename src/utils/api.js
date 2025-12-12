import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// 응답 인터셉터: 네트워크 오류 처리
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
    return Promise.reject(error);
  }
);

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

