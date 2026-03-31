import api from './api';

export const getEleves = (params) => api.get('/eleves', { params });
export const getEleve   = (id)     => api.get(`/eleves/${id}`);
export const createEleve = (data)  => api.post('/eleves', data);
export const updateEleve = (id, data) => api.put(`/eleves/${id}`, data);
export const deleteEleve = (id)    => api.delete(`/eleves/${id}`);
export const exportEleves = (params) =>
  api.get('/eleves/export', { params, responseType: 'blob' });