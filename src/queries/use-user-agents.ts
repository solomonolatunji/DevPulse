import { useQuery } from '@tanstack/react-query';

import { wakaApi } from '@/api/waka-api';
import type { WakaTimeUserAgent } from '@/interfaces';

const fetchAllUserAgents = async () => {
  const firstPage = await wakaApi.getUserAgents(1);
  const totalPages = firstPage.total_pages ?? 1;
  const agents: WakaTimeUserAgent[] = [...(firstPage.data ?? [])];

  if (totalPages > 1) {
    const pageRequests = Array.from({ length: totalPages - 1 }, (_, index) =>
      wakaApi.getUserAgents(index + 2),
    );
    const remainingPages = await Promise.all(pageRequests);
    for (const page of remainingPages) {
      agents.push(...(page.data ?? []));
    }
  }

  return {
    ...firstPage,
    data: agents,
  };
};

export function useUserAgents() {
  return useQuery({
    queryKey: ['userAgents'],
    queryFn: fetchAllUserAgents,
    staleTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
}
