import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getHotelById } from '../services/api';
import { useFavorites } from '../context/FavoritesContext';

function StarIcon({ className }) {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor" className={className}>
      <path d="M10 1.5l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.2-5.4 3.2 1.3-6-4.6-4.1 6.1-.6L10 1.5z" />
    </svg>
  );
}

function DetailsSkeleton() {
  return (
    <div className="mx-auto max-w-5xl animate-pulse px-4 py-10 sm:px-6 lg:px-8">
      <div className="h-6 w-32 rounded-full bg-slate-200" />
      <div className="mt-6 h-96 w-full rounded-3xl bg-slate-200" />
      <div className="mt-6 grid grid-cols-4 gap-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="h-24 rounded-xl bg-slate-200" />
        ))}
      </div>
      <div className="mt-8 h-8 w-2/3 rounded-full bg-slate-200" />
      <div className="mt-4 h-4 w-1/3 rounded-full bg-slate-200" />
      <div className="mt-6 space-y-2">
        <div className="h-3 w-full rounded-full bg-slate-200" />
        <div className="h-3 w-full rounded-full bg-slate-200" />
        <div className="h-3 w-2/3 rounded-full bg-slate-200" />
      </div>
    </div>
  );
}

export default function HotelDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isFavorite, toggleFavorite } = useFavorites();

  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [activePhoto, setActivePhoto] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function fetchHotel() {
      setLoading(true);
      setError(null);
      try {
        const data = await getHotelById(id);
        if (!ignore) {
          setHotel(data);
          setActivePhoto(0);
        }
      } catch (err) {
        console.error('Failed to fetch hotel details:', err);
        if (!ignore) {
          setError('We could not load this hotel. It may no longer be available.');
        }
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    fetchHotel();
    return () => {
      ignore = true;
    };
  }, [id]);

  if (loading) return <DetailsSkeleton />;

  if (error || !hotel) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <h2 className="font-display text-xl font-semibold text-brand-950">Hotel not found</h2>
        <p className="mt-2 text-slate-500">{error || 'This hotel does not exist.'}</p>
        <Link
          to="/"
          className="mt-6 inline-block rounded-full bg-brand-600 px-6 py-2.5 text-sm font-semibold text-white shadow-glow transition hover:bg-brand-700"
        >
          Back to search
        </Link>
      </div>
    );
  }

  const favorited = isFavorite(hotel.id);
  const photos = hotel.photos?.length ? hotel.photos : [hotel.thumbnail];

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <button
        onClick={() => navigate(-1)}
        className="mb-6 flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-brand-600"
      >
        <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
          <path d="M12.7 15.3a1 1 0 01-1.4 0l-5-5a1 1 0 010-1.4l5-5a1 1 0 111.4 1.4L8.42 9.6H16a1 1 0 110 2H8.42l4.28 4.3a1 1 0 010 1.4z" />
        </svg>
        Back
      </button>

      {/* Large hero image */}
      <div className="relative h-[420px] w-full overflow-hidden rounded-3xl shadow-card animate-fade-in">
        <img
          src={photos[activePhoto]}
          alt={`${hotel.name} view ${activePhoto + 1}`}
          className="h-full w-full object-cover"
        />
        <button
          onClick={() => toggleFavorite(hotel)}
          className="absolute top-4 right-4 flex items-center gap-2 rounded-full bg-white/90 px-4 py-2.5 text-sm font-semibold shadow-soft backdrop-blur transition hover:scale-105 active:scale-95"
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill={favorited ? '#3766f2' : 'none'}
            stroke={favorited ? '#3766f2' : '#334155'}
            strokeWidth="2"
          >
            <path d="M12 21s-6.7-4.35-9.3-8.1C.7 9.7 1.6 5.9 5 4.6c2-.75 4.1.1 5.2 2 .3.5.5 1 .5 1s.2-.5.5-1c1.1-1.9 3.2-2.75 5.2-2 3.4 1.3 4.3 5.1 2.3 8.3C18.7 16.65 12 21 12 21z" />
          </svg>
          {favorited ? 'Saved' : 'Add to Favorites'}
        </button>
      </div>

      {/* Photo gallery thumbnails */}
      {photos.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-3 sm:grid-cols-6">
          {photos.slice(0, 6).map((photo, idx) => (
            <button
              key={idx}
              onClick={() => setActivePhoto(idx)}
              className={`h-20 overflow-hidden rounded-xl ring-2 transition ${
                idx === activePhoto ? 'ring-brand-600' : 'ring-transparent hover:ring-brand-200'
              }`}
            >
              <img src={photo} alt={`Thumbnail ${idx + 1}`} className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}

      {/* Info */}
      <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-brand-950 sm:text-3xl">
            {hotel.name}
          </h1>
          <p className="mt-2 flex items-center gap-1.5 text-slate-500">
            <svg width="16" height="16" viewBox="0 0 20 20" fill="currentColor">
              <path d="M10 1a6 6 0 00-6 6c0 4.5 6 12 6 12s6-7.5 6-12a6 6 0 00-6-6zm0 8.5A2.5 2.5 0 1110 4.5a2.5 2.5 0 010 5z" />
            </svg>
            {hotel.location}
          </p>
          <div className="mt-3 flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 w-fit text-sm font-semibold text-amber-600">
            <StarIcon />
            {parseFloat(hotel.rating).toFixed(1)} rating
          </div>
        </div>

        <div className="rounded-2xl bg-brand-50 px-6 py-4 text-right">
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-400">
            Starting from
          </p>
          <p className="font-display text-3xl font-bold text-brand-700">
            ₹{parseFloat(hotel.price).toLocaleString('en-IN', { maximumFractionDigits: 0 })}
          </p>
          <p className="text-xs text-slate-400">per night</p>
        </div>
      </div>

      <div className="mt-8 border-t border-slate-100 pt-8">
        <h2 className="font-display text-lg font-semibold text-brand-950">About this hotel</h2>
        <p className="mt-3 leading-relaxed text-slate-600">{hotel.description}</p>
      </div>
    </div>
  );
}
