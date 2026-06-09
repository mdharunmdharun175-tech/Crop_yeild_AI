import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: API_BASE,
  timeout: 30000,
});

export const predictYield = async (data) => {
  const res = await api.post('/predict', data);
  return res.data;
};

export const getPredictions = async (limit = 20) => {
  const res = await api.get(`/predictions?limit=${limit}`);
  return res.data;
};

export const getStats = async () => {
  const res = await api.get('/stats');
  return res.data;
};

export const getCrops = async () => {
  const res = await api.get('/crops');
  return res.data;
};

export const checkHealth = async () => {
  const res = await api.get('/health');
  return res.data;
};
