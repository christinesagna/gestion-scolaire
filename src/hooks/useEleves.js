import { useState, useEffect, useCallback } from 'react';
import { getEleves, deleteEleve } from '../services/eleveService';
import toast from 'react-hot-toast';

const useEleves = () => {
  const [eleves, setEleves]       = useState([]);
  const [loading, setLoading]     = useState(true);
  const [total, setTotal]         = useState(0);
  const [page, setPage]           = useState(1);
  const [search, setSearch]       = useState('');
  const [classeFilter, setClasseFilter] = useState('');
  const [statutFilter, setStatutFilter] = useState('');
  const [genreFilter, setGenreFilter]   = useState('');
  const PER_PAGE = 10;

  const fetchEleves = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await getEleves({
        page,
        per_page: PER_PAGE,
        search,
        classe_id: classeFilter,
        statut: statutFilter,
        genre: genreFilter,
      });
      setEleves(data.data);
      setTotal(data.total);
    } catch {
      toast.error('Erreur lors du chargement des élèves');
    } finally {
      setLoading(false);
    }
  }, [page, search, classeFilter, statutFilter, genreFilter]);

  useEffect(() => { fetchEleves(); }, [fetchEleves]);

  // Remettre à la page 1 quand les filtres changent
  useEffect(() => { setPage(1); }, [search, classeFilter, statutFilter, genreFilter]);

  const handleDelete = async (id, nom) => {
    if (!window.confirm(`Supprimer ${nom} ? Cette action est irréversible.`)) return;
    try {
      await deleteEleve(id);
      toast.success('Élève supprimé');
      fetchEleves();
    } catch {
      toast.error('Erreur lors de la suppression');
    }
  };

  return {
    eleves, loading, total, page, setPage, PER_PAGE,
    search, setSearch,
    classeFilter, setClasseFilter,
    statutFilter, setStatutFilter,
    genreFilter, setGenreFilter,
    fetchEleves, handleDelete,
  };
};

export default useEleves;