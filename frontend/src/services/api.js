import axios from 'axios';

const API_URL = '/api';

const getStoredToken = (key) =>
  sessionStorage.getItem(key) || localStorage.getItem(key);

const getTokenStorage = () => {
  if (sessionStorage.getItem('refreshToken')) {
    return sessionStorage;
  }
  return localStorage;
};

const apiClient = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
apiClient.interceptors.request.use((config) => {
  const token = getStoredToken('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle token refresh
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshToken = getStoredToken('refreshToken');
        const response = await axios.post(`${API_URL}/auth/refresh`, { refreshToken });
        const storage = getTokenStorage();
        storage.setItem('accessToken', response.data.accessToken);
        storage.setItem('refreshToken', response.data.refreshToken);
        apiClient.defaults.headers.Authorization = `Bearer ${response.data.accessToken}`;
        return apiClient(originalRequest);
      } catch (err) {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('refreshToken');
        sessionStorage.removeItem('accessToken');
        sessionStorage.removeItem('refreshToken');
      }
    }
    return Promise.reject(error);
  }
);

export default apiClient;
