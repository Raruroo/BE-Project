import apiClient from './api';

export const authService = {
  register: (userData) => apiClient.post('/auth/register', userData),
  login: (credentials) => apiClient.post('/auth/login', credentials),
  logout: () => apiClient.post('/auth/logout'),
  refreshToken: (refreshToken) => apiClient.post('/auth/refresh', { refreshToken }),
};

export const userService = {
  getProfile: () => apiClient.get('/users/profile'),
  getUserById: (id) => apiClient.get(`/users/${id}`),
  updateProfile: (userData) => apiClient.put('/users/profile', userData),
  changePassword: (passwordData) => apiClient.post('/users/change-password', passwordData),
};

export const productService = {
  getAllProducts: () => apiClient.get('/products'),
  getProductById: (id) => apiClient.get(`/products/${id}`),
  searchProducts: (keyword) => apiClient.get('/products/search', { params: { keyword } }),
  getUserProducts: (userId) => apiClient.get(`/products/user/${userId}`),
  createProduct: (formData) => apiClient.post('/products', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  updateProduct: (id, formData) => apiClient.put(`/products/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  deleteProduct: (id) => apiClient.delete(`/products/${id}`),
  markAsSold: (id) => apiClient.post(`/products/${id}/sold`),
};
