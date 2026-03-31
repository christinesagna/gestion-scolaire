import useAuthStore from '../store/authStore';
import { ROLES } from '../utils/constants';

const useAuth = () => {
  const { user, isAuthenticated, logout } = useAuthStore();

  return {
    user,
    isAuthenticated,
    logout,
    isSuperAdmin: user?.role === ROLES.SUPER_ADMIN,
    isAdmin: user?.role === ROLES.ADMIN,
    isEnseignant: user?.role === ROLES.ENSEIGNANT,
    isParent: user?.role === ROLES.PARENT,
    isEleve: user?.role === ROLES.ELEVE,
    ecoleId: user?.ecole_id,
  };
};

export default useAuth;