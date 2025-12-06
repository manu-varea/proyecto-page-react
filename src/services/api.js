import axios from 'axios';

export const mockApi = axios.create({
  baseURL: import.meta.env.VITE_MOCK_API_URL || 'https://69338b794090fe3bf01d6d6f.mockapi.io',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

const handleError = (error) => {
  if (error.response) {
    console.error('Error de respuesta:', error.response.data);
    console.error('Status:', error.response.status);
  } else if (error.request) {
    console.error('Error de solicitud:', error.request);
  } else {
    console.error('Error:', error.message);
  }
  return Promise.reject(error);
};

mockApi.interceptors.response.use(
  (response) => response,
  handleError
);

export default { mockApi };