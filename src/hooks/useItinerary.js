import { useQuery } from '@tanstack/react-query';
import { apiPost } from '../utils/api';

function storageKey(cityId, preferences) {
  return `itinerary:${cityId}:${JSON.stringify(preferences || {})}`;
}

export function useItinerary({ cityId, preferences }) {
  return useQuery({
    queryKey: ['itinerary', cityId, preferences],
    queryFn: async () => {
      const key = storageKey(cityId, preferences);
      try {
        const cached = typeof window !== 'undefined' ? localStorage.getItem(key) : null;
        if (cached) {
          return JSON.parse(cached);
        }
      } catch (err) {
        console.error(err);
      }

      const data = await apiPost('/api/itinerary', { cityId, preferences });
      try {
        if (typeof window !== 'undefined') {
          localStorage.setItem(key, JSON.stringify(data));
        }
      } catch (err) {
        console.error(err);
      }
      return data;
    },
    enabled: Boolean(cityId),
    staleTime: 1000 * 60 * 60,
  });
}


