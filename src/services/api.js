import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:8080',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response) {
      const { status, data } = error.response;
      console.error(`API Error [${status}]:`, data);
    } else if (error.request) {
      console.error('Network Error: No response received', error.request);
    } else {
      console.error('Request Error:', error.message);
    }
    
    if (axios.isCancel(error) || error.name === 'AbortError') {
      return Promise.reject(error);
    }
    
    return Promise.reject(error);
  }
);

export default api;
