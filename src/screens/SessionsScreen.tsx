
import React, { useCallback, useMemo, useState } from 'react';
import {
  FlatList,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { useFocusEffect, useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/RootNavigator';

import FilterChip from '../components/FilterChip';
import SessionCard from '../components/SessionCard';
import StatusView from '../components/StatusView';
import { useSessions } from '../hooks/useSessions';
import { useFilterStore } from '../store/filterStore';
import { filterSessions } from '../utils/filterSessions';
import { getMyBookings } from '../services/bookingsApi';
import type { Category, Day } from '../types/tutoring';

const categories: (Category | 'All')[] = [
  'All',
  'Programming',
  'Math',
  'Science',
  'Languages',
  'Business',
];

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
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const { sessions, loading, error, refresh } = useSessions();

  const [bookedSessionIds, setBookedSessionIds] = useState<number[]>([]);

  const {
    selectedCategory,
    selectedDay,
    searchQuery,
    setCategory,
    setDay,
    setSearchQuery,
  } = useFilterStore();

  const loadBookings = async () => {
    try {
      const bookings = await getMyBookings();

      setBookedSessionIds(
        bookings.map((booking) => booking.session_id)
      );
    } catch (error) {
      console.error('Failed to load bookings:', error);
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadBookings();
    }, [])
  );

  const filteredSessions = useMemo(
    () =>
      filterSessions(sessions, {
        searchQuery,
        selectedCategory,
        selectedDay,
      }),
    [sessions, searchQuery, selectedCategory, selectedDay]
  );

  const renderHeader = () => (
    <View>
      <View style={styles.header}>
        <Text style={styles.title}>Explore Sessions</Text>
        <Text style={styles.subtitle}>
          Find a tutoring session that fits your schedule.
        </Text>
      </View>

      <TextInput
        style={styles.searchInput}
        placeholder="Search subject, tutor, or topic..."
        placeholderTextColor="#888888"
        value={searchQuery}
        onChangeText={setSearchQuery}
      />

      <Text style={styles.sectionTitle}>Categories</Text>

      <FlatList
        horizontal
        data={categories}
        keyExtractor={(item) => item}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterList}
        renderItem={({ item }) => (
          <FilterChip
            label={item}
            selected={selectedCategory === item}
            onPress={() => setCategory(item)}
          />
        )}
      />

      <Text style={styles.sectionTitle}>Available Days</Text>

      <FlatList
        horizontal
        data={days}
        keyExtractor={(item) => item}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.filterList}
        renderItem={({ item }) => (
          <FilterChip
            label={item === 'All' ? 'All Days' : item}
            selected={selectedDay === item}
            onPress={() => setDay(item)}
          />
        )}
      />

      <View style={styles.resultsHeader}>
        <Text style={styles.resultsTitle}>
          Tutoring Sessions
        </Text>

        <Text style={styles.resultCount}>
          {filteredSessions.length} found
        </Text>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {loading ? (
        <FlatList
          data={[]}
          ListHeaderComponent={renderHeader}
          ListEmptyComponent={
            <StatusView
              loading
              message="Loading sessions..."
            />
          }
          refreshing={loading}
          onRefresh={refresh}
          showsVerticalScrollIndicator={false}
        />
      ) : error ? (
        <FlatList
          data={[]}
          ListHeaderComponent={renderHeader}
          ListEmptyComponent={
            <StatusView
              error={error}
              message={error}
              onRetry={refresh}
            />
          }
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <FlatList
          data={filteredSessions}
          keyExtractor={(item) => String(item.id)}
          ListHeaderComponent={renderHeader}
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
          contentContainerStyle={styles.sessionList}
          showsVerticalScrollIndicator={false}
          refreshing={loading}
          onRefresh={refresh}
          ListEmptyComponent={
            <StatusView
              empty
              message="No tutoring sessions match your filters."
            />
          }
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

  searchInput: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    marginBottom: 18,
    paddingHorizontal: 16,
    paddingVertical: 13,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E4E7DF',
    fontSize: 14,
    color: '#263A2D',
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#263A2D',
    marginHorizontal: 20,
    marginBottom: 6,
  },

  filterList: {
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 8,
    gap: 10,
    alignItems: 'center',
  },

  resultsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
    marginBottom: 10,
  },

  resultsTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#263A2D',
    marginLeft: 20,
  },

  resultCount: {
    color: '#777777',
    fontSize: 12,
    marginRight: 20,
  },

  sessionList: {
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
});
