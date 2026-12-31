
import { useQuery } from '@tanstack/react-query';
import { getMyBookings } from '../services/bookingsApi';
import { getSessionById } from '../services/sessionsApi';
import type { TutorSession } from '../types/tutoring';

export function useMyBookings() {
  return useQuery({
    queryKey: ['myBookings'],
    queryFn: async (): Promise<TutorSession[]> => {
      const bookings = await getMyBookings();

      const sessionResults = await Promise.all(
        bookings.map((booking) =>
          getSessionById(booking.session_id)
        )
      );

      return sessionResults.filter(
        (session): session is TutorSession =>
          session !== undefined
      );
    },
  });
}
