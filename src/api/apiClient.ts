import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';

/**
 * apiClient: Merkezi Axios yapılandırması.
 * - Base URL yönetimi
 * - Interceptor'lar (Auth token ekleme, Global hata yakalama)
 */
export const apiClient = axios.create({
  baseURL: (import.meta as any).env.VITE_API_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request Interceptor: Her isteğe token ekler
apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const token = localStorage.getItem('vita_token');
    if (token && config.headers) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error: AxiosError) => Promise.reject(error)
);

// Response Interceptor: Global hata yönetimi
apiClient.interceptors.response.use(
  (response) => response.data,
  (error: AxiosError) => {
    const status = error.response?.status;
    
    if (status === 401) {
      // Token geçersizse çıkış yap
      localStorage.removeItem('vita_token');
      window.location.href = '/';
    }
    
    const message = (error.response?.data as any)?.message || 'Bir hata oluştu.';
    console.error(`[API Error ${status}]:`, message);
    
    return Promise.reject(new Error(message));
  }
);
