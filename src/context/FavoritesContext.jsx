import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';

const FavoritesContext = createContext(null);
const STORAGE_KEY = 'stayfolio_favorites';

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch (err) {
      console.error('Failed to read favorites from localStorage:', err);
      return [];
    }
  });

  // Keep localStorage in sync whenever favorites change.
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch (err) {
      console.error('Failed to save favorites to localStorage:', err);
    }
  }, [favorites]);

  const isFavorite = useCallback(
    (hotelId) => favorites.some((hotel) => hotel.id === hotelId),
    [favorites]
  );

  const addFavorite = useCallback((hotel) => {
    setFavorites((prev) => {
      if (prev.some((h) => h.id === hotel.id)) return prev;
      return [...prev, hotel];
    });
  }, []);

  const removeFavorite = useCallback((hotelId) => {
    setFavorites((prev) => prev.filter((hotel) => hotel.id !== hotelId));
  }, []);

  const toggleFavorite = useCallback(
    (hotel) => {
      if (isFavorite(hotel.id)) {
        removeFavorite(hotel.id);
      } else {
        addFavorite(hotel);
      }
    },
    [isFavorite, addFavorite, removeFavorite]
  );

  const value = useMemo(
    () => ({ favorites, isFavorite, addFavorite, removeFavorite, toggleFavorite }),
    [favorites, isFavorite, addFavorite, removeFavorite, toggleFavorite]
  );

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites must be used within a FavoritesProvider');
  }
  return context;
}
