
import React, { useCallback, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Pressable,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import {
  useFocusEffect,
} from '@react-navigation/native';

import { getSessionById } from '../services/sessionsApi';
import {
  createBooking,
  getMyBookings,
} from '../services/bookingsApi';

import type { TutorSession } from '../types/tutoring';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/RootNavigator';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'SessionDetails'
>;

const convertTimeToMinutes = (time: string): number => {
  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
};

const hasTimeConflict = (
  first: TutorSession,
  second: TutorSession
): boolean => {
  if (first.day !== second.day) {
    return false;
  }

  const firstStart = convertTimeToMinutes(first.start_time);
  const firstEnd = convertTimeToMinutes(first.end_time);
  const secondStart = convertTimeToMinutes(second.start_time);
  const secondEnd = convertTimeToMinutes(second.end_time);

  return firstStart < secondEnd && secondStart < firstEnd;
};

export default function SessionDetailsScreen({
  route,
  navigation,
}: Props) {
  const { sessionId } = route.params;

  const [session, setSession] = useState<TutorSession | undefined>();
  const [loading, setLoading] = useState(true);
  const [booked, setBooked] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);

  // Reload session information whenever this screen is focused.
  const loadSession = useCallback(async () => {
    try {
      const [sessionData, bookings] = await Promise.all([
        getSessionById(sessionId),
        getMyBookings(),
      ]);

      setSession(sessionData);

      setBooked(
        bookings.some(
          (booking) => booking.session_id === sessionId
        )
      );
    } catch (error) {
      Alert.alert(
        'Error',
        error instanceof Error
          ? error.message
          : 'Unable to load session details.'
      );
    } finally {
      setLoading(false);
    }
  }, [sessionId]);

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const refreshSession = async () => {
        try {
          const [sessionData, bookings] = await Promise.all([
            getSessionById(sessionId),
            getMyBookings(),
          ]);

          if (!isActive) return;

          setSession(sessionData);

          setBooked(
            bookings.some(
              (booking) => booking.session_id === sessionId
            )
          );
        } catch (error) {
          if (isActive) {
            Alert.alert(
              'Error',
              error instanceof Error
                ? error.message
                : 'Unable to load session details.'
            );
          }
        } finally {
          if (isActive) {
            setLoading(false);
          }
        }
      };

      void refreshSession();

      return () => {
        isActive = false;
      };
    }, [sessionId])
  );

  const handleBooking = async () => {
    if (!session || bookingLoading) return;

    if (booked) {
      Alert.alert(
        'Already Booked',
        'You have already booked this tutoring session.'
      );
      return;
    }

    if (session.seats <= 0) {
      Alert.alert(
        'Session Full',
        'Sorry, this tutoring session has no available seats left. Please choose another session.'
      );
      return;
    }

    try {
      setBookingLoading(true);

      // Check existing bookings.
      const bookings = await getMyBookings();

      const alreadyBooked = bookings.some(
        (booking) => booking.session_id === session.id
      );

      if (alreadyBooked) {
        setBooked(true);

        Alert.alert(
          'Already Booked',
          'You have already booked this tutoring session.'
        );
        return;
      }

      // Retrieve previously booked session details.
      const existingSessions = await Promise.all(
        bookings.map((booking) =>
          getSessionById(booking.session_id)
        )
      );

      // Check schedule conflicts.
      const conflictingSession = existingSessions.find(
        (existingSession) =>
          existingSession &&
          hasTimeConflict(session, existingSession)
      );

      if (conflictingSession) {
        Alert.alert(
          'Booking Conflict',
          `You already have a tutoring session scheduled on ${conflictingSession.day} from ${conflictingSession.start_time} to ${conflictingSession.end_time}.\n\nPlease choose a session with a different schedule.`
        );
        return;
      }

      // Create booking through Supabase.
      await createBooking(session.id);

      setBooked(true);

      // Reload the latest session information from Supabase.
      const updatedSession = await getSessionById(session.id);

      if (updatedSession) {
        setSession(updatedSession);
      }

      Alert.alert(
        'Booking Successful!',
        `You have successfully booked ${session.subject}.`,
        [
          {
            text: 'View My Bookings',
            onPress: () =>
              navigation.navigate('MainTabs', {
                screen: 'My Bookings',
              }),
          },
          {
            text: 'OK',
            style: 'cancel',
          },
        ]
      );
    } catch (error) {
      Alert.alert(
        'Booking Failed',
        error instanceof Error
          ? error.message
          : 'Unable to complete your booking.'
      );

      // Refresh session information in case the seats changed.
      await loadSession();
    } finally {
      setBookingLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#708B72" />
        <Text style={styles.loadingText}>
          Loading session details...
        </Text>
      </View>
    );
  }

  if (!session) {
    return (
      <View style={styles.center}>
        <Text style={styles.notFound}>
          Session not found.
        </Text>

        <Pressable onPress={() => navigation.goBack()}>
          <Text style={styles.backLink}>Go Back</Text>
        </Pressable>
      </View>
    );
  }

  const isFull = session.seats <= 0;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backText}>
            ‹ Back to Explore
          </Text>
        </Pressable>

        <View style={styles.header}>
          <Text style={styles.category}>
            {session.category}
          </Text>

          <Text style={styles.subject}>
            {session.subject}
          </Text>

          <Text style={styles.tutor}>
            Tutor: {session.tutor}
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            About This Session
          </Text>

          <Text style={styles.description}>
            {session.description}
          </Text>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>
            Session Information
          </Text>

          <InfoRow label="Day" value={session.day} />

          <InfoRow
            label="Time"
            value={`${session.start_time} - ${session.end_time}`}
          />

          <InfoRow label="Room" value={session.room} />

          <InfoRow
            label="Available Seats"
            value={
              isFull
                ? 'Session Full'
                : `${session.seats} ${
                    session.seats === 1 ? 'seat' : 'seats'
                  } available`
            }
          />
        </View>

        <Pressable
          style={[
            styles.bookButton,
            (booked || isFull) && styles.disabledButton,
          ]}
          onPress={handleBooking}
          disabled={booked || isFull || bookingLoading}
        >
          {bookingLoading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.bookButtonText}>
              {booked
                ? 'Already Booked'
                : isFull
                  ? 'Session Full'
                  : 'Book This Session'}
            </Text>
          )}
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

function InfoRow({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F8F4',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8F8F4',
    padding: 20,
  },
  loadingText: {
    marginTop: 12,
    color: '#777777',
  },
  notFound: {
    fontSize: 18,
    color: '#263A2D',
    fontWeight: '600',
  },
  backButton: {
    marginBottom: 24,
  },
  backText: {
    color: '#708B72',
    fontSize: 16,
    fontWeight: '600',
  },
  backLink: {
    color: '#708B72',
    marginTop: 12,
    fontWeight: '600',
  },
  header: {
    marginBottom: 24,
  },
  category: {
    color: '#708B72',
    fontWeight: '700',
    fontSize: 13,
    marginBottom: 8,
    textTransform: 'uppercase',
  },
  subject: {
    fontSize: 28,
    fontWeight: '700',
    color: '#263A2D',
  },
  tutor: {
    fontSize: 15,
    color: '#777777',
    marginTop: 10,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#263A2D',
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    lineHeight: 23,
    color: '#666666',
  },
  divider: {
    height: 1,
    backgroundColor: '#EEEEEE',
    marginVertical: 20,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  infoLabel: {
    color: '#888888',
    fontSize: 14,
  },
  infoValue: {
    color: '#263A2D',
    fontSize: 14,
    fontWeight: '600',
  },
  bookButton: {
    backgroundColor: '#708B72',
    padding: 17,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 24,
  },
  disabledButton: {
    backgroundColor: '#AAB9AA',
  },
  bookButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
});
