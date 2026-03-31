import axios from 'axios';
import { API_URL, ROUTES } from '../utils/constants';
import { getTokenFromStorage, removeTokenFromStorage, removeUserFromStorage } from '../utils/helpers';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
});

// Injecter le token automatiquement
api.interceptors.request.use((config) => {
  const token = getTokenFromStorage();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Gérer l'expiration du token
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      removeTokenFromStorage();
      removeUserFromStorage();
      window.location.href = ROUTES.LOGIN;
    }
    return Promise.reject(error);
  }
);

export default api;