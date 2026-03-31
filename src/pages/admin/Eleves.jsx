import { useState } from 'react';
import { Search, Download, UserPlus, Filter } from 'lucide-react';
import useEleves from '../../hooks/useEleves';
import { createEleve, updateEleve } from '../../services/eleveService';
import EleveTable from '../../components/eleves/EleveTable';
import EleveForm from '../../components/eleves/EleveForm';
import Pagination from '../../components/eleves/Pagination';
import Modal from '../../components/ui/Modal';
import StatCard from '../../components/ui/StatCard';
import useFetch from '../../hooks/useFetch';
import toast from 'react-hot-toast';
import { Users, UserCheck, Clock, TrendingUp } from 'lucide-react';

const Eleves = () => {
  const {
    eleves, loading, total, page, setPage, PER_PAGE,
    search, setSearch,
    classeFilter, setClasseFilter,
    statutFilter, setStatutFilter,
    genreFilter, setGenreFilter,
    fetchEleves, handleDelete,
  } = useEleves();

  const { data: classes } = useFetch('/classes');
  const { data: stats }   = useFetch('/admin/eleves/stats');

  const [modalOpen, setModalOpen] = useState(false);
  const [viewModal, setViewModal] = useState(false);
  const [selected, setSelected]   = useState(null);
  const [formLoading, setFormLoading] = useState(false);

  const openCreate = () => { setSelected(null); setModalOpen(true); };
  const openEdit   = (eleve) => { setSelected(eleve); setModalOpen(true); };
  const openView   = (eleve) => { setSelected(eleve); setViewModal(true); };
  const closeModal = () => { setModalOpen(false); setSelected(null); };

  const handleSubmit = async (formData) => {
    try {
      setFormLoading(true);
      if (selected) {
        await updateEleve(selected.id, formData);
        toast.success('Élève mis à jour avec succès');
      } else {
        await createEleve(formData);
        toast.success('Élève créé avec succès');
      }
      closeModal();
      fetchEleves();
    } catch (err) {
      const msg = err.response?.data?.message || 'Une erreur est survenue';
      toast.error(msg);
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div className="p-6 space-y-6">

      {/* En-tête */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Gestion des élèves</h1>
          <p className="text-gray-500 text-sm mt-0.5">Année scolaire 2024–2025</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => window.open('/api/eleves/export', '_blank')}
            className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition-colors">
            <Download size={15} />
            Exporter CSV
          </button>
          <button onClick={openCreate}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors">
            <UserPlus size={15} />
            Nouvel élève
          </button>
        </div>
      </div>

      {/* Cartes statistiques */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard title="Total élèves"       value={stats?.total || 0}    icon={Users}     color="blue" />
        <StatCard title="Actifs"             value={stats?.actifs || 0}   icon={UserCheck} color="green" />
        <StatCard title="En attente"         value={stats?.attente || 0}  icon={Clock}     color="orange" />
        <StatCard title="Nouveaux ce mois"   value={stats?.nouveaux || 0} icon={TrendingUp} color="purple" />
      </div>

      {/* Barre de filtres */}
      <div className="bg-white rounded-xl border border-gray-100 p-4">
        <div className="flex flex-col md:flex-row gap-3">
          {/* Recherche */}
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Rechercher par nom, prénom, matricule…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Filtre classe */}
          <select
            value={classeFilter}
            onChange={(e) => setClasseFilter(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="">Toutes les classes</option>
            {classes?.data?.map((c) => (
              <option key={c.id} value={c.id}>{c.nom}</option>
            ))}
          </select>

          {/* Filtre statut */}
          <select
            value={statutFilter}
            onChange={(e) => setStatutFilter(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="">Tous les statuts</option>
            <option value="actif">Actif</option>
            <option value="en_attente">En attente</option>
            <option value="inactif">Inactif</option>
          </select>

          {/* Filtre genre */}
          <select
            value={genreFilter}
            onChange={(e) => setGenreFilter(e.target.value)}
            className="border border-gray-200 rounded-lg px-3 py-2 text-sm text-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500">
            <option value="">Tous genres</option>
            <option value="M">Masculin</option>
            <option value="F">Féminin</option>
          </select>
        </div>
      </div>

      {/* Tableau */}
      <div className="bg-white rounded-xl border border-gray-100">
        <EleveTable
          eleves={eleves}
          loading={loading}
          onView={openView}
          onEdit={openEdit}
          onDelete={handleDelete}
        />
        <Pagination
          page={page}
          total={total}
          perPage={PER_PAGE}
          onPageChange={setPage}
        />
      </div>

      {/* Modal Créer / Éditer */}
      <Modal
        isOpen={modalOpen}
        onClose={closeModal}
        title={selected ? 'Modifier l\'élève' : 'Nouvel élève'}
        size="lg">
        <EleveForm
          onSubmit={handleSubmit}
          defaultValues={selected}
          loading={formLoading}
        />
      </Modal>

      {/* Modal Voir détails */}
      <Modal
        isOpen={viewModal}
        onClose={() => { setViewModal(false); setSelected(null); }}
        title="Détails de l'élève"
        size="md">
        {selected && (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-blue-700 font-bold text-xl">
                {selected.prenom?.[0]}{selected.nom?.[0]}
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-800">
                  {selected.prenom} {selected.nom}
                </h3>
                <p className="text-sm text-gray-500 font-mono">{selected.matricule}</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-2">
              {[
                ['Classe', selected.classe?.nom],
                ['Genre', selected.genre === 'M' ? 'Masculin' : 'Féminin'],
                ['Date de naissance', selected.date_naissance],
                ['Statut', selected.statut],
                ['Père', selected.nom_pere],
                ['Tél. père', selected.tel_pere],
                ['Mère', selected.nom_mere],
                ['Tél. mère', selected.tel_mere],
                ['Adresse', selected.adresse],
              ].map(([label, value]) => (
                <div key={label} className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-500 mb-0.5">{label}</p>
                  <p className="text-sm font-medium text-gray-800">{value || '—'}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Eleves;
