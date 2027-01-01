import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { wakaApi } from '@/api/waka-api';
import type { CreateDataDumpPayload } from '@/interfaces';

export function useDataDumps() {
  return useQuery({
    queryKey: ['dataDumps'],
    queryFn: () => wakaApi.getDataDumps(),
    staleTime: 60 * 1000,
    refetchInterval: (query) => {
      const hasProcessing = query.state.data?.data?.some(
        (dump) => dump.is_processing,
      );
      return hasProcessing ? 15 * 1000 : false;
    },
  });
}

export function useCreateDataDump() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateDataDumpPayload) =>
      wakaApi.createDataDump(payload),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['dataDumps'] });
    },
  });
}
