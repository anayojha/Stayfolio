import { useHotels } from '../hooks/useHotels';
import Hero from '../components/Hero';
import Filters from '../components/Filters';
import HotelCard from '../components/HotelCard';
import Pagination from '../components/Pagination';
import Loader from '../components/Loader';
import EmptyState from '../components/EmptyState';

function ErrorState({ message, onRetry }) {
  return (
    <div className="mx-auto max-w-md rounded-2xl bg-white p-8 text-center shadow-card animate-fade-in">
      <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-red-50">
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="2">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v5M12 16h.01" strokeLinecap="round" />
        </svg>
      </div>
      <h3 className="font-display text-lg font-semibold text-brand-950">Something went wrong</h3>
      <p className="mt-2 text-sm text-slate-500">{message}</p>
      <button
        onClick={onRetry}
        className="mt-5 rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white shadow-glow transition hover:bg-brand-700 active:scale-95"
      >
        Retry
      </button>
    </div>
  );
}

export default function Home() {
  const {
    hotels,
    totalResults,
    loading,
    error,
    retry,
    setSearchTerm,
    filters,
    setFilters,
    sortBy,
    setSortBy,
    currentPage,
    setCurrentPage,
    totalPages,
    resetFilters,
  } = useHotels();

  return (
    <div>
      <Hero onSearch={setSearchTerm} resultCount={totalResults} loading={loading} />

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[280px_1fr]">
          <Filters
            filters={filters}
            onChange={setFilters}
            onReset={resetFilters}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />

          <main>
            {error ? (
              <ErrorState message={error} onRetry={retry} />
            ) : loading ? (
              <Loader count={9} />
            ) : hotels.length === 0 ? (
              <EmptyState
                title="No hotels found"
                message="We couldn't find any stays matching your search and filters. Try broadening your criteria."
                actionLabel="Reset filters"
                onAction={resetFilters}
              />
            ) : (
              <>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {hotels.map((hotel) => (
                    <HotelCard key={hotel.id} hotel={hotel} />
                  ))}
                </div>
                <Pagination
                  currentPage={currentPage}
                  totalPages={totalPages}
                  onPageChange={setCurrentPage}
                />
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
