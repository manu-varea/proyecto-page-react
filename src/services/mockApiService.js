import { mockApi } from './api';

class MockApiService {
  async getAllCustomProducts() {
    try {
      const response = await mockApi.get('/products');
      return response.data;
    } catch (error) {
      console.error('Error al obtener productos personalizados:', error);
      throw error;
    }
  }

  async getCustomProductById(id) {
    try {
      const response = await mockApi.get(`/products/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error al obtener producto personalizado ${id}:`, error);
      throw error;
    }
  }

  async createProduct(productData) {
    try {
      const response = await mockApi.post('/products', productData);
      return response.data;
    } catch (error) {
      console.error('Error al crear producto:', error);
      throw error;
    }
  }

  async updateProduct(id, productData) {
    try {
      const response = await mockApi.put(`/products/${id}`, productData);
      return response.data;
    } catch (error) {
      console.error(`Error al actualizar producto ${id}:`, error);
      throw error;
    }
  }

  async deleteProduct(id) {
    try {
      const response = await mockApi.delete(`/products/${id}`);
      return response.data;
    } catch (error) {
      console.error(`Error al eliminar producto ${id}:`, error);
      throw error;
    }
  }

  async searchProducts(query, page = 1, limit = 10) {
    try {
      const response = await mockApi.get('/products', {
        params: {
          page,
          limit,
          search: query,
        },
      });
      return response.data;
    } catch (error) {
      console.error('Error al buscar productos:', error);
      throw error;
    }
  }
}

export default new MockApiService();