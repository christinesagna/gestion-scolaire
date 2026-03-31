import { ChevronLeft, ChevronRight } from 'lucide-react';

const Pagination = ({ page, total, perPage, onPageChange }) => {
  const totalPages = Math.ceil(total / perPage);
  if (totalPages <= 1) return null;

  const from = (page - 1) * perPage + 1;
  const to   = Math.min(page * perPage, total);

  // Générer les numéros de pages visibles
  const getPages = () => {
    const pages = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (page > 3) pages.push('...');
      for (let i = Math.max(2, page - 1); i <= Math.min(totalPages - 1, page + 1); i++)
        pages.push(i);
      if (page < totalPages - 2) pages.push('...');
      pages.push(totalPages);
    }
    return pages;
  };

  const btn = 'w-8 h-8 flex items-center justify-center rounded-lg text-sm border border-gray-200 transition-colors';

  return (
    <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
      <p className="text-sm text-gray-500">
        Affichage <span className="font-medium">{from}–{to}</span> sur <span className="font-medium">{total}</span> élèves
      </p>
      <div className="flex items-center gap-1">
        <button onClick={() => onPageChange(page - 1)} disabled={page === 1}
          className={`${btn} disabled:opacity-40 hover:bg-gray-50`}>
          <ChevronLeft size={14} />
        </button>
        {getPages().map((p, i) =>
          p === '...'
            ? <span key={i} className="w-8 text-center text-gray-400 text-sm">…</span>
            : <button key={p} onClick={() => onPageChange(p)}
                className={`${btn} ${p === page ? 'bg-blue-600 text-white border-blue-600' : 'hover:bg-gray-50'}`}>
                {p}
              </button>
        )}
        <button onClick={() => onPageChange(page + 1)} disabled={page === totalPages}
          className={`${btn} disabled:opacity-40 hover:bg-gray-50`}>
          <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
};

export default Pagination;