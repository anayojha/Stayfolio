import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';

function StarIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 20 20" fill="currentColor">
      <path d="M10 1.5l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.2-5.4 3.2 1.3-6-4.6-4.1 6.1-.6L10 1.5z" />
    </svg>
  );
}

function HeartIcon({ filled }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill={filled ? '#3766f2' : 'none'}
      stroke={filled ? '#3766f2' : '#64748b'}
      strokeWidth="2"
    >
      <path d="M12 21s-6.7-4.35-9.3-8.1C.7 9.7 1.6 5.9 5 4.6c2-.75 4.1.1 5.2 2 .3.5.5 1 .5 1s.2-.5.5-1c1.1-1.9 3.2-2.75 5.2-2 3.4 1.3 4.3 5.1 2.3 8.3C18.7 16.65 12 21 12 21z" />
    </svg>
  );
}

/**
 * Reusable hotel card used on Home, Favorites, and anywhere else hotels
 * need to be listed. Keeps card markup / styling in exactly one place.
 */
export default function HotelCard({ hotel }) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const favorited = isFavorite(hotel.id);

  const handleFavoriteClick = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleFavorite(hotel);
  };

  return (
    <Link
      to={`/hotels/${hotel.id}`}
      className="group block rounded-2xl bg-white shadow-soft hover:shadow-card overflow-hidden transition-all duration-300 hover:-translate-y-1 animate-fade-up"
    >
      <div className="relative h-52 overflow-hidden">
        <img
          src={hotel.thumbnail}
          alt={hotel.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <button
          onClick={handleFavoriteClick}
          aria-label={favorited ? 'Remove from favorites' : 'Add to favorites'}
          className="absolute top-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 backdrop-blur shadow-soft transition hover:scale-110 active:scale-95"
        >
          <HeartIcon filled={favorited} />
        </button>
        <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-white/90 backdrop-blur px-2.5 py-1 text-xs font-semibold text-brand-950 shadow-soft">
          <span className="text-amber-500">
            <StarIcon />
          </span>
          {parseFloat(hotel.rating).toFixed(1)}
        </div>
      </div>

      <div className="p-5">
        <h3 className="font-display font-semibold text-brand-950 text-base truncate">
          {hotel.name}
        </h3>
        <p className="mt-1 flex items-center gap-1 text-sm text-slate-500">
          <svg width="14" height="14" viewBox="0 0 20 20" fill="currentColor">
            <path d="M10 1a6 6 0 00-6 6c0 4.5 6 12 6 12s6-7.5 6-12a6 6 0 00-6-6zm0 8.5A2.5 2.5 0 1110 4.5a2.5 2.5 0 010 5z" />
          </svg>
          {hotel.location}
        </p>

        <div className="mt-4 flex items-end justify-between">
          <div>
            <span className="font-display text-lg font-bold text-brand-600">
              ₹{parseFloat(hotel.price).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
            </span>
            <span className="text-xs text-slate-400"> / night</span>
          </div>
          <span className="rounded-full bg-brand-50 px-3 py-1.5 text-xs font-semibold text-brand-700 transition group-hover:bg-brand-600 group-hover:text-white">
            View details
          </span>
        </div>
      </div>
    </Link>
  );
}
