import api from './api';

export const fetchProducts = async (signal = null) => {
  const config = signal ? { signal } : {};
  const response = await api.get('/api/products', config);
  return response.data;
};

export const fetchProductById = async (id, signal = null) => {
  const config = signal ? { signal } : {};
  const response = await api.get(`/api/products/${id}`, config);
  return response.data;
};

export const createProduct = async (productData, signal = null) => {
  const config = signal ? { signal } : {};
  const response = await api.post('/api/products', productData, config);
  return response.data;
};
