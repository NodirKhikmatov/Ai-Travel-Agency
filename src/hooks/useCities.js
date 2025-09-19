import { useQuery } from '@tanstack/react-query';
import { apiGet } from '../utils/api';

export function useCities() {
  return useQuery({
    queryKey: ['cities'],
    queryFn: () => apiGet('/api/cities'),
    staleTime: 1000 * 60 * 60,
  });
}


