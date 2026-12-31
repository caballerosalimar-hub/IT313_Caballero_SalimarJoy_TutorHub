
import { useCallback, useEffect, useState } from 'react';
import { getSessions } from '../services/sessionsApi';
import type { TutorSession } from '../types/tutoring';

export function useSessions() {
  const [sessions, setSessions] = useState<TutorSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchSessions = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const data = await getSessions();
      setSessions(data);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to load tutoring sessions.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchSessions();
  }, [fetchSessions]);

  return {
    sessions,
    loading,
    error,
    refresh: fetchSessions,
  };
}
