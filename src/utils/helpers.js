export const getTokenFromStorage = () => localStorage.getItem('token');

export const setTokenInStorage = (token) => localStorage.setItem('token', token);

export const removeTokenFromStorage = () => localStorage.removeItem('token');

export const getUserFromStorage = () => {
  const user = localStorage.getItem('user');
  return user ? JSON.parse(user) : null;
};

export const setUserInStorage = (user) =>
  localStorage.setItem('user', JSON.stringify(user));

export const removeUserFromStorage = () => localStorage.removeItem('user');

export const formatDate = (date) =>
  new Date(date).toLocaleDateString('fr-FR');

export const formatMoney = (amount) =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'XOF' }).format(amount);