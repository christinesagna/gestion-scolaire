import api from './api';
import { setTokenInStorage, setUserInStorage } from '../utils/helpers';

export const login = async (credentials) => {
  const { data } = await api.post('/login', credentials);
  setTokenInStorage(data.token);
  setUserInStorage(data.user);
  return data;
};

export const logout = async () => {
  await api.post('/logout');
};

export const getMe = async () => {
  const { data } = await api.get('/me');
  return data;
};