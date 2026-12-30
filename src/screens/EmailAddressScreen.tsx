
import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Pressable,
  ActivityIndicator,
  Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { supabase } from '../utils/supabase';

export default function EmailAddressScreen() {
  const navigation = useNavigation();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadEmail = async () => {
      try {
        const { data, error } = await supabase.auth.getUser();

        if (error) {
          throw error;
        }

        setEmail(data.user?.email ?? '');
      } catch (error) {
        Alert.alert(
          'Error',
          error instanceof Error
            ? error.message
            : 'Unable to load your email address.'
        );
      } finally {
        setLoading(false);
      }
    };

    loadEmail();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={23} color="#263A2D" />
        </Pressable>

        <Text style={styles.headerTitle}>Email Address</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Ionicons
            name="mail-outline"
            size={38}
            color="#708B72"
          />
        </View>

        <Text style={styles.title}>Your Email Address</Text>

        <Text style={styles.description}>
          This is the email address associated with your TutorHub account.
        </Text>

        <View style={styles.emailCard}>
          <Text style={styles.label}>REGISTERED EMAIL</Text>

          {loading ? (
            <ActivityIndicator color="#708B72" />
          ) : (
            <Text style={styles.email}>
              {email || 'No email address found'}
            </Text>
          )}

          <View style={styles.statusRow}>
            <Ionicons
              name="checkmark-circle"
              size={17}
              color="#708B72"
            />
            <Text style={styles.statusText}>
              Registered account email
            </Text>
          </View>
        </View>

        <Text style={styles.note}>
          Your registered email is used for account access and
          important TutorHub communications.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F8F4',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    marginRight: 15,
    padding: 4,
  },
  headerTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#263A2D',
  },
  content: {
    padding: 22,
    alignItems: 'center',
  },
  iconContainer: {
    width: 85,
    height: 85,
    borderRadius: 43,
    backgroundColor: '#E9EFE7',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 35,
    marginBottom: 22,
  },
  title: {
    fontSize: 21,
    fontWeight: '700',
    color: '#263A2D',
  },
  description: {
    fontSize: 14,
    color: '#777777',
    textAlign: 'center',
    lineHeight: 21,
    marginTop: 9,
    marginBottom: 28,
  },
  emailCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#E8EAE5',
  },
  label: {
    fontSize: 11,
    fontWeight: '700',
    color: '#888888',
    letterSpacing: 1,
    marginBottom: 13,
  },
  email: {
    fontSize: 16,
    fontWeight: '600',
    color: '#263A2D',
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginTop: 17,
  },
  statusText: {
    fontSize: 12,
    color: '#708B72',
  },
  note: {
    fontSize: 12,
    color: '#888888',
    textAlign: 'center',
    lineHeight: 19,
    marginTop: 22,
  },
});
