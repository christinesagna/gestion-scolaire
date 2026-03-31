import { Users, GraduationCap, CreditCard, TrendingUp } from 'lucide-react';
import StatCard from '../../components/ui/StatCard';
import Card from '../../components/ui/Card';
import useFetch from '../../hooks/useFetch';
import useAuth from '../../hooks/useAuth';

const AdminDashboard = () => {
  const { user } = useAuth();
  const { data: stats, loading } = useFetch('/admin/stats');

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Tableau de bord</h1>
        <p className="text-gray-500 text-sm">{user?.ecole?.nom}</p>
      </div>

      {loading ? (
        <div className="grid grid-cols-4 gap-4">
          {[...Array(4)].map((_, i) => (
            <div key={i} className="h-32 bg-gray-100 rounded-xl animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
          <StatCard title="Élèves inscrits" value={stats?.eleves || 0} icon={Users} color="blue" change={5} />
          <StatCard title="Enseignants" value={stats?.enseignants || 0} icon={GraduationCap} color="green" />
          <StatCard title="Paiements ce mois" value={stats?.paiements_mois || '0 FCFA'} icon={CreditCard} color="orange" />
          <StatCard title="Taux de présence" value={`${stats?.presence || 0}%`} icon={TrendingUp} color="purple" />
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card title="Inscriptions récentes">
          <p className="text-gray-500 text-sm">Aucune donnée disponible</p>
        </Card>
        <Card title="Paiements en attente">
          <p className="text-gray-500 text-sm">Aucune donnée disponible</p>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;