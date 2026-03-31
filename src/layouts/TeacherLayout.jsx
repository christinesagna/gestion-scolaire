import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, BookOpen, ClipboardList, AlertTriangle, LogOut } from 'lucide-react';
import useAuth from '../hooks/useAuth';
import { logout as logoutApi } from '../services/authService';
import toast from 'react-hot-toast';

// 👇 CE QUI CHANGE : les liens du menu Enseignant
const navItems = [
  { to: '/enseignant',            label: 'Tableau de bord', icon: LayoutDashboard, end: true },
  { to: '/enseignant/cours',      label: 'Mes cours',       icon: BookOpen },
  { to: '/enseignant/exercices',  label: 'Exercices',       icon: ClipboardList },
  { to: '/enseignant/presences',  label: 'Présences',       icon: ClipboardList },
  { to: '/enseignant/sanctions',  label: 'Sanctions',       icon: AlertTriangle },
];

const TeacherLayout = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try { await logoutApi(); } catch {}
    logout();
    navigate('/login');
    toast.success('Déconnexion réussie');
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <aside className="w-64 bg-white shadow-sm border-r border-gray-100 flex flex-col">

        {/* Logo — 👇 couleur VERTE pour Enseignant */}
        <div className="p-6 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-600 rounded-lg">
              <BookOpen size={20} className="text-white" />
            </div>
            <div>
              <p className="font-bold text-gray-800 text-sm">{user?.ecole?.nom || 'Mon École'}</p>
              <p className="text-xs text-gray-500">Espace enseignant</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                ${isActive
                  ? 'bg-green-50 text-green-600'   // 👈 couleur active VERTE
                  : 'text-gray-600 hover:bg-gray-50'
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-gray-100">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-green-600 font-semibold text-xs">
                {user?.nom?.charAt(0)?.toUpperCase()}
              </span>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-800">{user?.nom}</p>
              <p className="text-xs text-gray-500">Enseignant</p>
            </div>
          </div>
          <button onClick={handleLogout}
            className="flex items-center gap-2 text-sm text-red-500 hover:text-red-700 transition-colors">
            <LogOut size={16} /> Déconnexion
          </button>
        </div>

      </aside>

      <main className="flex-1 overflow-auto">
        <Outlet />
      </main>
    </div>
  );
};

export default TeacherLayout;