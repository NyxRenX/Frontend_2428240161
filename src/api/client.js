
import axios from 'axios';

// Konfigurasi koneksi API
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Mengirim token JWT secara otomatis
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('dealer_token');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Menangani respons dari server
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (
      error.response?.status === 401 &&
      localStorage.getItem('dealer_token')
    ) {
      localStorage.removeItem('dealer_token');
      localStorage.removeItem('dealer_user');
    }

    return Promise.reject(error);
  }
);

export default api;
