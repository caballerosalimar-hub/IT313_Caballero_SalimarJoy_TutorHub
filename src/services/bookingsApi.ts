
import { supabase } from '../utils/supabase';

export type UserBooking = {
  id: number;
  user_id: string;
  session_id: number;
  checked_in: boolean;
  created_at: string;
};

export const getMyBookings = async (): Promise<UserBooking[]> => {
  const { data: userData, error: userError } =
    await supabase.auth.getUser();

  if (userError || !userData.user) {
    throw new Error('You must be logged in to view your bookings.');
  }

  const { data, error } = await supabase
    .from('bookings')
    .select('*')
    .eq('user_id', userData.user.id)
    .order('created_at', { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as UserBooking[];
};

export const createBooking = async (
  sessionId: number
): Promise<UserBooking> => {
  const { data, error } = await supabase.rpc(
    'book_tutoring_session',
    {
      p_session_id: sessionId,
    }
  );

  if (error) {
    throw new Error(error.message);
  }

  return data as UserBooking;
};

export const cancelBooking = async (
  sessionId: number
): Promise<void> => {
  const { error } = await supabase.rpc(
    'cancel_tutoring_booking',
    {
      p_session_id: sessionId,
    }
  );

  if (error) {
    throw new Error(error.message);
  }
};
