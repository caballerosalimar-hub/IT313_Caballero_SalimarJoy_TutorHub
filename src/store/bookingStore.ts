
import { create } from 'zustand';
import type { TutorSession, Booking } from '../types/tutoring';

type BookingState = {
  bookings: Booking[];

  addBooking: (session: TutorSession, studentId: string) => void;
  cancelBooking: (sessionId: number) => void;
  isBooked: (sessionId: number) => boolean;
};

export const useBookingStore = create<BookingState>((set, get) => ({
  bookings: [],

  addBooking: (session, studentId) => {
    const alreadyBooked = get().bookings.some(
      (booking) => booking.session_id === session.id
    );

    if (alreadyBooked) {
      return;
    }

    const newBooking: Booking = {
      id: Date.now(),
      user_id: studentId,
      session_id: session.id,
      student_id: studentId,
      topic: session.subject,
      checked_in: false,
      created_at: new Date().toISOString(),
    };

    set((state) => ({
      bookings: [...state.bookings, newBooking],
    }));
  },

  cancelBooking: (sessionId) => {
    set((state) => ({
      bookings: state.bookings.filter(
        (booking) => booking.session_id !== sessionId
      ),
    }));
  },

  isBooked: (sessionId) => {
    return get().bookings.some(
      (booking) => booking.session_id === sessionId
    );
  },
}));
