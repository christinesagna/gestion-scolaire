import { Eye, Pencil, Trash2 } from 'lucide-react';
import { formatDate } from '../../utils/helpers';

const STATUT_STYLE = {
  actif:      'bg-green-50 text-green-800',
  en_attente: 'bg-amber-50 text-amber-800',
  inactif:    'bg-red-50 text-red-800',
};

const STATUT_LABEL = {
  actif: 'Actif', en_attente: 'En attente', inactif: 'Inactif',
};

const AVATAR_COLORS = [
  ['bg-blue-50 text-blue-800'],
  ['bg-pink-50 text-pink-800'],
  ['bg-green-50 text-green-800'],
  ['bg-amber-50 text-amber-800'],
  ['bg-purple-50 text-purple-800'],
];

const getAvatarColor = (nom) =>
  AVATAR_COLORS[nom?.charCodeAt(0) % AVATAR_COLORS.length][0];

const EleveTable = ({ eleves, loading, onView, onEdit, onDelete }) => {
  if (loading) return (
    <div className="space-y-2 p-4">
      {[...Array(6)].map((_, i) => (
        <div key={i} className="h-12 bg-gray-100 rounded-lg animate-pulse" />
      ))}
    </div>
  );

  if (!eleves?.length) return (
    <div className="text-center py-16 text-gray-400">
      <p className="text-lg">Aucun élève trouvé</p>
      <p className="text-sm mt-1">Essayez de modifier vos filtres</p>
    </div>
  );

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-50 border-b border-gray-100">
            {['Élève', 'Matricule', 'Classe', 'Genre', 'Statut', 'Inscrit le', 'Actions'].map((h) => (
              <th key={h} className="text-left px-4 py-3 text-xs font-medium text-gray-500 uppercase tracking-wide">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {eleves.map((eleve) => (
            <tr key={eleve.id}
              className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
              {/* Nom + avatar */}
              <td className="px-4 py-3">
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0 ${getAvatarColor(eleve.nom)}`}>
                    {eleve.prenom?.[0]}{eleve.nom?.[0]}
                  </div>
                  <div>
                    <p className="font-medium text-gray-800 text-sm">
                      {eleve.prenom} {eleve.nom}
                    </p>
                    <p className="text-xs text-gray-400">{eleve.email || '—'}</p>
                  </div>
                </div>
              </td>
              {/* Matricule */}
              <td className="px-4 py-3 text-xs font-mono text-gray-500">
                {eleve.matricule}
              </td>
              {/* Classe */}
              <td className="px-4 py-3 text-sm text-gray-700">
                {eleve.classe?.nom || '—'}
              </td>
              {/* Genre */}
              <td className="px-4 py-3">
                <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                  eleve.genre === 'M' ? 'bg-blue-50 text-blue-800' : 'bg-pink-50 text-pink-800'
                }`}>
                  {eleve.genre === 'M' ? 'Masculin' : 'Féminin'}
                </span>
              </td>
              {/* Statut */}
              <td className="px-4 py-3">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${STATUT_STYLE[eleve.statut] || ''}`}>
                  {STATUT_LABEL[eleve.statut] || eleve.statut}
                </span>
              </td>
              {/* Date */}
              <td className="px-4 py-3 text-sm text-gray-500">
                {formatDate(eleve.created_at)}
              </td>
              {/* Actions */}
              <td className="px-4 py-3">
                <div className="flex items-center gap-1">
                  <button onClick={() => onView(eleve)}
                    className="p-1.5 hover:bg-blue-50 rounded-lg transition-colors text-gray-500 hover:text-blue-600">
                    <Eye size={15} />
                  </button>
                  <button onClick={() => onEdit(eleve)}
                    className="p-1.5 hover:bg-amber-50 rounded-lg transition-colors text-gray-500 hover:text-amber-600">
                    <Pencil size={15} />
                  </button>
                  <button onClick={() => onDelete(eleve.id, `${eleve.prenom} ${eleve.nom}`)}
                    className="p-1.5 hover:bg-red-50 rounded-lg transition-colors text-gray-500 hover:text-red-600">
                    <Trash2 size={15} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default EleveTable;