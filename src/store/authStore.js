import { create } from 'zustand';
import { getUserFromStorage, setUserInStorage, removeTokenFromStorage, removeUserFromStorage } from '../utils/helpers';

const useAuthStore = create((set) => ({
  user: getUserFromStorage(),
  isAuthenticated: !!getUserFromStorage(),

  setUser: (user) => {
    setUserInStorage(user);
    set({ user, isAuthenticated: true });
  },

  logout: () => {
    removeTokenFromStorage();
    removeUserFromStorage();
    set({ user: null, isAuthenticated: false });
  },
}));

export default useAuthStore;