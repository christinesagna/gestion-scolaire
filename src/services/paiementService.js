import api from './api';

export const getPaiements = (params) => api.get('/paiements', { params });
export const createPaiement = (data) => api.post('/paiements', data);
export const getPaiementsByEleve = (eleveId) => api.get(`/paiements/eleve/${eleveId}`);