import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || '';

const api = axios.create({
  baseURL: `${API_BASE}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000,
});

export const submitEnrollment = async (formData) => {
  const response = await api.post('/enroll', formData);
  return response.data;
};

export default api;
