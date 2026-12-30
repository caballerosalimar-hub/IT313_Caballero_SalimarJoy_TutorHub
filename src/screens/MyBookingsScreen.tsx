
import React, { useCallback, useState } from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  FlatList,
  Alert,
  Pressable,
  ActivityIndicator,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect } from '@react-navigation/native';

import {
  getMyBookings,
  cancelBooking,
  type UserBooking,
} from '../services/bookingsApi';

import { getSessionById } from '../services/sessionsApi';
import type { TutorSession } from '../types/tutoring';
import SessionCard from '../components/SessionCard';

export default function MyBookingsScreen() {
  const [bookedSessions, setBookedSessions] = useState<TutorSession[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadBookings = async () => {
    try {
      const bookings: UserBooking[] = await getMyBookings();

      const sessionResults = await Promise.all(
        bookings.map((booking) => getSessionById(booking.session_id))
      );

      setBookedSessions(
        sessionResults.filter(
          (session): session is TutorSession => session !== undefined
        )
      );
    } catch (error) {
      Alert.alert(
        'Unable to Load Bookings',
        error instanceof Error
          ? error.message
          : 'Please try again.'
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadBookings();
    }, [])
  );

  const handleRefresh = () => {
    setRefreshing(true);
    loadBookings();
  };

  const handleCancelBooking = (
    sessionId: number,
    subject: string
  ) => {
    Alert.alert(
      'Cancel Booking',
      `Are you sure you want to cancel your booking for ${subject}?`,
      [
        {
          text: 'Keep Booking',
          style: 'cancel',
        },
        {
          text: 'Yes, Cancel',
          style: 'destructive',
          onPress: async () => {
            try {
              await cancelBooking(sessionId);

              setBookedSessions((previous) =>
                previous.filter((session) => session.id !== sessionId)
              );

              Alert.alert(
                'Booking Cancelled',
                `Your booking for ${subject} has been cancelled.`
              );
            } catch (error) {
              Alert.alert(
                'Cancellation Failed',
                error instanceof Error
                  ? error.message
                  : 'Unable to cancel your booking.'
              );
            }
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.emptyContainer}>
          <ActivityIndicator size="large" color="#708B72" />
          <Text style={styles.emptySubtitle}>
            Loading your bookings...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Bookings</Text>
        <Text style={styles.subtitle}>
          Keep track of your tutoring sessions.
        </Text>
      </View>

      {bookedSessions.length === 0 ? (
        <View style={styles.emptyContainer}>
          <View style={styles.iconCircle}>
            <Ionicons
              name="calendar-outline"
              size={42}
              color="#708B72"
            />
          </View>

          <Text style={styles.emptyTitle}>No Bookings Yet</Text>

          <Text style={styles.emptySubtitle}>
            You haven't booked any tutoring sessions.
            Explore available sessions and book one to get started.
          </Text>
        </View>
      ) : (
        <FlatList
          data={bookedSessions}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContent}
          refreshing={refreshing}
          onRefresh={handleRefresh}
          renderItem={({ item }) => (
            <View style={styles.bookingItem}>
              <SessionCard
                session={item}
                booked={true}
                onPress={() => {}}
              />

              <Pressable
                style={styles.cancelButton}
                onPress={() =>
                  handleCancelBooking(item.id, item.subject)
                }
              >
                <Ionicons
                  name="close-circle-outline"
                  size={18}
                  color="#B94B4B"
                />
                <Text style={styles.cancelButtonText}>
                  Cancel Booking
                </Text>
              </Pressable>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F8F4',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 14,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#263A2D',
  },
  subtitle: {
    fontSize: 14,
    color: '#777777',
    marginTop: 5,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 35,
    paddingBottom: 60,
  },
  iconCircle: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#E9EFE7',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#263A2D',
    marginBottom: 10,
  },
  emptySubtitle: {
    fontSize: 14,
    color: '#777777',
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 10,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  bookingItem: {
    marginBottom: 18,
  },
  cancelButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    backgroundColor: '#FBECEC',
    padding: 13,
    borderRadius: 10,
    marginTop: 10,
  },
  cancelButtonText: {
    color: '#B94B4B',
    fontSize: 14,
    fontWeight: '600',
  },
});
