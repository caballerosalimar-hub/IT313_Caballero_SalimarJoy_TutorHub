import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Pressable,
} from 'react-native';

import { getSessionById } from '../services/sessionsApi';
import type { TutorSession } from '../types/tutoring';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/RootNavigator';

type Props = NativeStackScreenProps<
  RootStackParamList,
  'SessionDetails'
>;

export default function SessionDetailsScreen({
  route,
  navigation,
}: Props) {
  const { sessionId } = route.params;

  const [session, setSession] = useState<TutorSession | undefined>();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSession = async () => {
      try {
        const data = await getSessionById(sessionId);
        setSession(data);
      } finally {
        setLoading(false);
      }
    };

    loadSession();
  }, [sessionId]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#708B72" />
        <Text style={styles.loadingText}>Loading session details...</Text>
      </View>
    );
  }

  if (!session) {
    return (
      <View style={styles.center}>
        <Text style={styles.notFound}>Session not found.</Text>
        <Pressable onPress={() => navigation.goBack()}>
          <Text style={styles.backLink}>Go Back</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Pressable
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backText}>‹ Back to Explore</Text>
        </Pressable>

        <View style={styles.header}>
          <Text style={styles.category}>{session.category}</Text>
          <Text style={styles.subject}>{session.subject}</Text>
          <Text style={styles.tutor}>Tutor: {session.tutor}</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>About This Session</Text>
          <Text style={styles.description}>
            {session.description}
          </Text>

          <View style={styles.divider} />

          <Text style={styles.sectionTitle}>Session Information</Text>

          <InfoRow label="Day" value={session.day} />
          <InfoRow
            label="Time"
            value={`${session.start_time} - ${session.end_time}`}
          />
          <InfoRow label="Room" value={session.room} />
          <InfoRow label="Available Seats" value={String(session.seats)} />
        </View>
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
        backgroundColor: '#f8f8f4',
    },
    content: {
        padding: 20,
        paddingBottom: 40,
    },
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f8f8f4',
        padding: 20,
    },
    loadingText: {
        marginTop: 12,
        color: '#777777',
    },
    notFound: {
        fontSize: 18,
        color: '#263a2d',
        fontWeight: '600',
    },
    backButton: {
        marginBottom: 24,
    },
    backText: {
        color: '#708b72',
        fontSize: 16,
        fontWeight: '600',
    },
    backLink: {
        color: '#708b72',
        marginTop: 12,
        fontWeight: '600',
    },
    header: {
        marginBottom: 24,
    },
    category: {
        color: '#708b72',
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
    color: '#263a2d',
    fontSize: 14,
    fontWeight: '600',
  },
});