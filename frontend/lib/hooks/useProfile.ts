import { useQuery } from '@tanstack/react-query';
import { getProfile } from '../api/profile';

export const useProfile = (userId: string | undefined) => {
  return useQuery({
    queryKey: ['profile', userId],
    queryFn: () => getProfile(userId!),
    enabled: !!userId,
  });
};
