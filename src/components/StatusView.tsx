import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  Pressable,
} from 'react-native';

type StatusViewProps = {
  loading?: boolean;
  error?: string | null;
  empty?: boolean;
  message?: string;
  onRetry?: () => void;
};

export default function StatusView({
  loading = false,
  error = null,
  empty = false,
  message,
  onRetry,
}: StatusViewProps) {
  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#547A5A" />
        <Text style={styles.message}>Loading sessions...</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.icon}>!</Text>
        <Text style={styles.title}>Something went wrong</Text>
        <Text style={styles.message}>{error}</Text>

        {onRetry && (
          <Pressable style={styles.button} onPress={onRetry}>
            <Text style={styles.buttonText}>Try Again</Text>
          </Pressable>
        )}
      </View>
    );
  }

  if (empty) {
    return (
      <View style={styles.container}>
        <Text style={styles.icon}>⌕</Text>
        <Text style={styles.title}>No sessions found</Text>
        <Text style={styles.message}>
          {message || 'Try changing your search or category filter.'}
        </Text>
      </View>
    );
  }

  return null;
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        justifyContent: 'center',
        padding: 30,
    },
    icon: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#547a5a',
        marginBottom: 10,
    },
    title: {
        fontSize: 16,
        fontWeight: '700',
        color: '#344b38',
        marginBottom: 8,
    },
    message: {
        fontSize: 13,
        color: '#777777',
        textAlign: 'center',
        marginTop: 8,
    },
    button: {
        backgroundColor: '#547a5a',
        paddingHorizontal: 22,
        paddingVertical: 10,
        borderRadius: 8,
        marginTop: 16,
    },
    buttonText: {
        color: '#ffffff',
        fontWeight: '600',
    },
});