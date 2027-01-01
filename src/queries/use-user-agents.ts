import { useQuery } from '@tanstack/react-query';

import { wakaApi } from '@/api/waka-api';

export function useUserAgents() {
  return useQuery({
    queryKey: ['userAgents'],
    queryFn: () => wakaApi.getUserAgents(),
    staleTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
}
