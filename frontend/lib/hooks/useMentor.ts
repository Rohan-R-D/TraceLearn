import { useQuery } from '@tanstack/react-query';
import { getHint } from '../api/mentor';

export const useMentor = (submissionId: string | undefined) => {
  return useQuery({
    queryKey: ['hint', submissionId],
    queryFn: () => getHint(submissionId!),
    enabled: !!submissionId,
  });
};
