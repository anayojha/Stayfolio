import { useState, useEffect, useMemo, useCallback } from 'react';
import { getHotels } from '../services/api';

const PAGE_SIZE = 9;

const DEFAULT_FILTERS = {
  location: '',
  minPrice: '',
  maxPrice: '',
  minRating: '',
  maxRating: '',
};

/**
 * Fetches the complete hotel dataset once, then performs search, filtering,
 * sorting and pagination entirely in React state on the client. This keeps
 * the app correct even though the public demo API's query params
 * (location, min_price, search, order_by, etc.) aren't reliably honored
 * by the hosted backend.
 */
export function useHotels() {
  const [allHotels, setAllHotels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [sortBy, setSortBy] = useState('default');
  const [currentPage, setCurrentPage] = useState(1);

  const fetchHotels = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getHotels();
      setAllHotels(data);
    } catch (err) {
      console.error('Failed to fetch hotels:', err);
      setError('We could not load hotels right now. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHotels();
  }, [fetchHotels]);

  // Reset to page 1 whenever the active query changes.
  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, filters, sortBy]);

  const filteredHotels = useMemo(() => {
    let result = [...allHotels];

    // Search by hotel name OR location (case-insensitive, matches API's icontains search)
    if (searchTerm.trim()) {
      const term = searchTerm.trim().toLowerCase();
      result = result.filter(
        (hotel) =>
          hotel.name?.toLowerCase().includes(term) ||
          hotel.location?.toLowerCase().includes(term)
      );
    }

    if (filters.location.trim()) {
      const loc = filters.location.trim().toLowerCase();
      result = result.filter((hotel) => hotel.location?.toLowerCase().includes(loc));
    }

    if (filters.minPrice !== '') {
      result = result.filter((hotel) => parseFloat(hotel.price) >= parseFloat(filters.minPrice));
    }

    if (filters.maxPrice !== '') {
      result = result.filter((hotel) => parseFloat(hotel.price) <= parseFloat(filters.maxPrice));
    }

    if (filters.minRating !== '') {
      result = result.filter((hotel) => parseFloat(hotel.rating) >= parseFloat(filters.minRating));
    }

    if (filters.maxRating !== '') {
      result = result.filter((hotel) => parseFloat(hotel.rating) <= parseFloat(filters.maxRating));
    }

    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
        break;
      case 'price-desc':
        result.sort((a, b) => parseFloat(b.price) - parseFloat(a.price));
        break;
      case 'rating-desc':
        result.sort((a, b) => parseFloat(b.rating) - parseFloat(a.rating));
        break;
      case 'alphabetical':
        result.sort((a, b) => a.name?.localeCompare(b.name));
        break;
      default:
        break;
    }

    return result;
  }, [allHotels, searchTerm, filters, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredHotels.length / PAGE_SIZE));

  const paginatedHotels = useMemo(() => {
    const start = (currentPage - 1) * PAGE_SIZE;
    return filteredHotels.slice(start, start + PAGE_SIZE);
  }, [filteredHotels, currentPage]);

  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
    setSearchTerm('');
    setSortBy('default');
  }, []);

  return {
    hotels: paginatedHotels,
    totalResults: filteredHotels.length,
    loading,
    error,
    retry: fetchHotels,
    searchTerm,
    setSearchTerm,
    filters,
    setFilters,
    sortBy,
    setSortBy,
    currentPage,
    setCurrentPage,
    totalPages,
    resetFilters,
  };
}
