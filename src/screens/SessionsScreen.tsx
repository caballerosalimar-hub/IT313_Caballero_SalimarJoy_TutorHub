
import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  FlatList,
  RefreshControl,
  Pressable,
} from 'react-native';

import {
  useFocusEffect,
  useNavigation,
} from '@react-navigation/native';

import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import SessionCard from '../components/SessionCard';
import StatusView from '../components/StatusView';

import { useSessions } from '../hooks/useSessions';
import { useFilterStore } from '../store/filterStore';

import { filterSessions } from '../utils/filterSessions';
import { getMyBookings } from '../services/bookingsApi';

import type { RootStackParamList } from '../navigation/RootNavigator';
import type { Day } from '../types/tutoring';

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const categories = [
  'All',
  'Programming',
  'Math',
  'Science',
  'Languages',
  'Business',
] as const;

const days: (Day | 'All')[] = [
  'All',
  'Mon',
  'Tue',
  'Wed',
  'Thu',
  'Fri',
  'Sat',
];

export default function SessionsScreen() {
  const navigation = useNavigation<NavigationProp>();

  const { sessions, loading, error, refresh } = useSessions();

  const {
    searchQuery,
    selectedCategory,
    selectedDay,
    setSearchQuery,
    setCategory,
    setDay,
  } = useFilterStore();

  const [bookedSessionIds, setBookedSessionIds] = useState<number[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  const loadBookings = useCallback(async () => {
    try {
      const bookings = await getMyBookings();

      setBookedSessionIds(
        bookings.map((booking) => booking.session_id)
      );
    } catch (err) {
      console.log('Unable to load bookings:', err);
    }
  }, []);

  // Refresh sessions and booking statuses whenever Explore is focused.
  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      const loadExploreData = async () => {
        try {
          await Promise.all([
            refresh(),
            loadBookings(),
          ]);
        } finally {
          if (!isActive) {
            return;
          }
        }
      };

      void loadExploreData();

      return () => {
        isActive = false;
      };
    }, [refresh, loadBookings])
  );

  const filteredSessions = filterSessions(sessions, {
    searchQuery,
    selectedCategory,
    selectedDay,
  });

  const handleRefresh = async () => {
    setRefreshing(true);

    try {
      await Promise.all([
        refresh(),
        loadBookings(),
      ]);
    } finally {
      setRefreshing(false);
    }
  };

  if (loading && sessions.length === 0) {
    return <StatusView loading />;
  }

  if (error && sessions.length === 0) {
    return (
      <StatusView
        error={error}
        onRetry={refresh}
      />
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={filteredSessions}
        keyExtractor={(item) => String(item.id)}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor="#708B72"
          />
        }
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View>
            <Text style={styles.greeting}>
              Hello, Student!
            </Text>

            <Text style={styles.heading}>
              Find Your Study Session
            </Text>

            <Text style={styles.subtitle}>
              Learn together. Grow together.
            </Text>

            <TextInput
              style={styles.searchInput}
              placeholder="Search subjects or tutors..."
              placeholderTextColor="#999999"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />

            <Text style={styles.sectionTitle}>
              Categories
            </Text>

            <View style={styles.chipContainer}>
              {categories.map((category) => {
                const selected =
                  selectedCategory === category;

                return (
                  <Pressable
                    key={category}
                    onPress={() => setCategory(category)}
                    style={[
                      styles.chip,
                      selected && styles.selectedChip,
                    ]}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        selected && styles.selectedChipText,
                      ]}
                    >
                      {category}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Text style={styles.sectionTitle}>
              Filter by Day
            </Text>

            <View style={styles.chipContainer}>
              {days.map((day) => {
                const selected = selectedDay === day;

                return (
                  <Pressable
                    key={day}
                    onPress={() => setDay(day)}
                    style={[
                      styles.chip,
                      selected && styles.selectedChip,
                    ]}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        selected && styles.selectedChipText,
                      ]}
                    >
                      {day}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <View style={styles.sessionHeader}>
              <Text style={styles.sectionTitle}>
                Available Sessions
              </Text>

              <Text style={styles.sessionCount}>
                {filteredSessions.length} found
              </Text>
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <SessionCard
            session={item}
            booked={bookedSessionIds.includes(item.id)}
            onPress={() =>
              navigation.navigate('SessionDetails', {
                sessionId: item.id,
              })
            }
          />
        )}
        ListEmptyComponent={
          <StatusView
            empty
            message="Try changing your search, category, or day filter."
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F8F4',
  },
  listContent: {
    padding: 20,
    paddingTop: 50,
    paddingBottom: 30,
  },
  greeting: {
    fontSize: 14,
    color: '#708B72',
    fontWeight: '600',
  },
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#263A2D',
    marginTop: 6,
  },
  subtitle: {
    fontSize: 13,
    color: '#888888',
    marginTop: 5,
    marginBottom: 20,
  },
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 13,
    fontSize: 14,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#263A2D',
    marginTop: 22,
    marginBottom: 12,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  selectedChip: {
    backgroundColor: '#708B72',
    borderColor: '#708B72',
  },
  chipText: {
    fontSize: 12,
    color: '#555555',
    fontWeight: '500',
  },
  selectedChipText: {
    color: '#FFFFFF',
  },
  sessionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sessionCount: {
    fontSize: 12,
    color: '#888888',
  },
});
