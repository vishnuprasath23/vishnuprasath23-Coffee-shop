import axios from 'axios';

const API_BASE_URL = 'http://localhost:8080/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Products API
export const getProducts = () => apiClient.get('/products');
export const getProductById = (id) => apiClient.get(`/products/${id}`);

// Auth API
export const register = (userData) => apiClient.post('/auth/register', userData);
export const login = (email, password) => apiClient.post('/auth/login', { email, password });

// Orders API
export const placeOrder = (orderData) => apiClient.post('/orders', orderData);
export const getOrders = () => apiClient.get('/orders');

export default apiClient;
