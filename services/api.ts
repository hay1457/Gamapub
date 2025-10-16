
import axios from 'axios';
import { Category, Product, Settings } from '../types';

// IMPORTANT: Replace this with your actual backend URL in production.
const API_BASE_URL = 'http://localhost:3001/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

// Interceptor to add the auth token to every request if it exists
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// --- Auth ---
export const login = async (user: string, pass: string): Promise<{ token: string }> => {
  const response = await apiClient.post('/auth/login', { username: user, password: pass });
  return response.data; // Expected to return { token: '...' }
};

// --- Categories ---
export const getCategories = () => apiClient.get<Category[]>('/categories');
export const saveCategory = (category: Category) => {
  if (category.id.startsWith('cat')) { // a simple way to check if new
     return apiClient.post<Category>('/categories', category);
  }
  return apiClient.put<Category>(`/categories/${category.id}`, category);
};
export const deleteCategory = (categoryId: string) => apiClient.delete(`/categories/${categoryId}`);

// --- Products ---
export const getProducts = () => apiClient.get<Product[]>('/products');
export const saveProduct = (product: Product) => {
  if (product.id.startsWith('prod')) {
    return apiClient.post<Product>('/products', product);
  }
  return apiClient.put<Product>(`/products/${product.id}`, product);
};
export const deleteProduct = (productId: string) => apiClient.delete(`/products/${productId}`);

// --- Settings ---
export const getSettings = () => apiClient.get<Settings>('/settings');
export const saveSettings = (settings: Settings) => apiClient.put<Settings>('/settings', settings);
