
import React from 'react';
import {
  SafeAreaView,
  StyleSheet,
  Text,
  View,
  FlatList,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useBookingStore } from '../store/bookingStore';
import { useSessions } from '../hooks/useSessions';
import SessionCard from '../components/SessionCard';

export default function MyBookingsScreen() {
  const bookings = useBookingStore((state) => state.bookings);
  const { sessions, loading } = useSessions();

  const bookedSessions = sessions.filter((session) =>
    bookings.some((booking) => booking.session_id === session.id)
  );

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>My Bookings</Text>
        <Text style={styles.subtitle}>
          Keep track of your tutoring sessions.
        </Text>
      </View>

      {bookings.length === 0 ? (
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
      ) : loading ? (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptySubtitle}>
            Loading your bookings...
          </Text>
        </View>
      ) : (
        <FlatList
          data={bookedSessions}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={styles.listContent}
          renderItem={({ item }) => (
            <SessionCard
              session={item}
              booked={true}
              onPress={() => {}}
            />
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
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
});
