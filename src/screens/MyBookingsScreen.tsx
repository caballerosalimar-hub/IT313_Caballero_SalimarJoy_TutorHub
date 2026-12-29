import React from "react";
import {
    SafeAreaView,
    StyleSheet,
    Text,
    View,
} from 'react-native';

import { Ionicons } from "@expo/vector-icons";

export default function MyBookingScreen() {
    const bookings: never[] =[];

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
      ) : (
        <View />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#f8f8f4',
    },
    header: {
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 14,
    },
    title: {
        fontSize: 26,
        fontWeight: '700',
        color: '#263a2d',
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
});