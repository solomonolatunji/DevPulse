import { useQuery } from '@tanstack/react-query';

import { wakaService } from '@/api/waka-api';

export function useUserAgents() {
  return useQuery({
    queryKey: ['userAgents'],
    queryFn: () => wakaService.getUserAgents(),
    staleTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
}
