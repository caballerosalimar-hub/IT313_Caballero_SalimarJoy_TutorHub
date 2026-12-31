
import { useQuery } from '@tanstack/react-query';
import { getSessions } from '../services/sessionsApi';

export function useSessions() {
  const {
    data: sessions = [],
    isLoading: loading,
    error,
    refetch,
  } = useQuery({
    queryKey: ['sessions'],
    queryFn: getSessions,
  });

  return {
    sessions,
    loading,
    error: error
      ? error instanceof Error
        ? error.message
        : 'Failed to load tutoring sessions.'
      : null,
    refresh: async () => {
      await refetch();
    },
  };
}
