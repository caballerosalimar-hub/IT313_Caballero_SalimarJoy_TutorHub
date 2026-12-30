
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Pressable,
} from 'react-native';

import type { TutorSession } from '../types/tutoring';

type SessionCardProps = {
  session: TutorSession;
  booked: boolean;
  onPress: () => void;
};

export default function SessionCard({
  session,
  booked,
  onPress,
}: SessionCardProps) {
  const isFull = session.seats <= 0;

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.pressed,
      ]}
    >
      <View style={styles.header}>
        <View
          style={[
            styles.initialCircle,
            { backgroundColor: session.color },
          ]}
        >
          <Text style={styles.initial}>
            {session.subject.charAt(0).toUpperCase()}
          </Text>
        </View>

        <View style={styles.titleContainer}>
          <Text style={styles.subject}>{session.subject}</Text>
          <Text style={styles.tutor}>Tutor: {session.tutor}</Text>
        </View>

        {booked && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Booked</Text>
          </View>
        )}
      </View>

      <View style={styles.categoryContainer}>
        <Text style={styles.category}>{session.category}</Text>
      </View>

      <Text style={styles.description}>{session.description}</Text>

      <View style={styles.footer}>
        <Text style={styles.schedule}>
          {session.day} · {session.start_time} - {session.end_time}
        </Text>

        <Text style={styles.room}>Room: {session.room}</Text>

        <View
          style={[
            styles.seatContainer,
            isFull && styles.fullSeatContainer,
          ]}
        >
          <Text
            style={[
              styles.seatText,
              isFull && styles.fullSeatText,
            ]}
          >
            {isFull
              ? 'Session Full'
              : `${session.seats} ${
                  session.seats === 1 ? 'seat' : 'seats'
                } available`}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
    elevation: 2,
  },
  pressed: {
    opacity: 0.8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  initialCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  initial: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },
  titleContainer: {
    flex: 1,
  },
  subject: {
    fontSize: 16,
    fontWeight: '700',
    color: '#344B38',
  },
  tutor: {
    fontSize: 12,
    color: '#777777',
    marginTop: 3,
  },
  badge: {
    backgroundColor: '#E5F0E7',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 12,
  },
  badgeText: {
    color: '#547A5A',
    fontSize: 11,
    fontWeight: '600',
  },
  categoryContainer: {
    alignSelf: 'flex-start',
    backgroundColor: '#F0F4EF',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    marginTop: 14,
  },
  category: {
    color: '#547A5A',
    fontSize: 11,
    fontWeight: '600',
  },
  description: {
    fontSize: 13,
    color: '#666666',
    lineHeight: 19,
    marginTop: 12,
  },
  footer: {
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
    marginTop: 14,
    paddingTop: 12,
  },
  schedule: {
    fontSize: 12,
    color: '#344B38',
    fontWeight: '600',
  },
  room: {
    fontSize: 12,
    color: '#888888',
    marginTop: 5,
  },
  seatContainer: {
    alignSelf: 'flex-start',
    backgroundColor: '#E9EFE7',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
    marginTop: 10,
  },
  seatText: {
    color: '#547A5A',
    fontSize: 12,
    fontWeight: '700',
  },
  fullSeatContainer: {
    backgroundColor: '#FCE8E8',
  },
  fullSeatText: {
    color: '#C0392B',
  },
});
