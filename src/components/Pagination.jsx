/**
 * Builds a compact page list like: 1 ... 4 5 [6] 7 8 ... 12
 */
function getPageNumbers(current, total) {
  const pages = [];
  const delta = 1;

  for (let i = 1; i <= total; i++) {
    if (i === 1 || i === total || (i >= current - delta && i <= current + delta)) {
      pages.push(i);
    } else if (pages[pages.length - 1] !== '...') {
      pages.push('...');
    }
  }
  return pages;
}

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const pages = getPageNumbers(currentPage, totalPages);

  const baseBtn =
    'h-10 min-w-[2.5rem] rounded-xl px-3 text-sm font-semibold transition active:scale-95';

  return (
    <nav
      aria-label="Pagination"
      className="mt-10 flex flex-wrap items-center justify-center gap-2"
    >
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`${baseBtn} bg-white text-brand-700 shadow-soft disabled:opacity-40 disabled:cursor-not-allowed hover:bg-brand-50`}
        aria-label="Previous page"
      >
        ‹
      </button>

      {pages.map((page, idx) =>
        page === '...' ? (
          <span key={`ellipsis-${idx}`} className="px-1 text-slate-400">
            &hellip;
          </span>
        ) : (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            aria-current={page === currentPage ? 'page' : undefined}
            className={`${baseBtn} ${
              page === currentPage
                ? 'bg-brand-600 text-white shadow-glow'
                : 'bg-white text-brand-700 shadow-soft hover:bg-brand-50'
            }`}
          >
            {page}
          </button>
        )
      )}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`${baseBtn} bg-white text-brand-700 shadow-soft disabled:opacity-40 disabled:cursor-not-allowed hover:bg-brand-50`}
        aria-label="Next page"
      >
        ›
      </button>
    </nav>
  );
}
