import { useNavigate } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import HotelCard from '../components/HotelCard';
import EmptyState from '../components/EmptyState';

export default function Favorites() {
  const { favorites } = useFavorites();
  const navigate = useNavigate();

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="font-display text-2xl font-bold text-brand-950 sm:text-3xl">
          Your Favorites
        </h1>
        <p className="mt-1 text-slate-500">
          {favorites.length > 0
            ? `${favorites.length} saved ${favorites.length === 1 ? 'stay' : 'stays'}`
            : 'Stays you save will show up here.'}
        </p>
      </div>

      {favorites.length === 0 ? (
        <EmptyState
          title="No favorites yet"
          message="Tap the heart icon on any hotel to save it here for later."
          actionLabel="Browse hotels"
          onAction={() => navigate('/')}
        />
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {favorites.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>
      )}
    </div>
  );
}
