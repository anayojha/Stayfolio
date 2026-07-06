import axios from 'axios';

// Never hardcode URLs anywhere else in the app — everything routes through here.
const BASE_URL = 'https://demohotelsapi.pythonanywhere.com';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
});

/**
 * Fetch the full hotel list from the API.
 *
 * NOTE: The public demo API documents query params (location, price,
 * min_price, max_price, rating, min_rating, max_rating, search, limit,
 * skip, order_by) but does not reliably apply them server-side on the
 * hosted demo instance. To keep the app correct regardless of backend
 * behavior, we always fetch the complete dataset once and perform
 * search / filter / sort / pagination entirely on the frontend
 * (see src/hooks/useHotels.js).
 */
export const getHotels = async () => {
  const response = await apiClient.get('/hotels/');
  // The API wraps the array in a { status, count, data } envelope.
  return response.data?.data ?? [];
};

/**
 * Fetch a single hotel by id — used only on the Hotel Details page.
 */
export const getHotelById = async (id) => {
  const response = await apiClient.get(`/hotels/${id}/`);
  return response.data?.data ?? response.data;
};

export default apiClient;
