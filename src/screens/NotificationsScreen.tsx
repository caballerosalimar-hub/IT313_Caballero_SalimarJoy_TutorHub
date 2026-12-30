
import React, { useEffect, useState } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  StyleSheet,
  Pressable,
  Switch,
  ActivityIndicator,
  Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';

type NotificationSettings = {
  bookingUpdates: boolean;
  sessionReminders: boolean;
  scheduleChanges: boolean;
  announcements: boolean;
};

const STORAGE_KEY = 'tutorhub_notification_settings';

const defaultSettings: NotificationSettings = {
  bookingUpdates: true,
  sessionReminders: true,
  scheduleChanges: true,
  announcements: false,
};

export default function NotificationsScreen() {
  const navigation = useNavigation();

  const [settings, setSettings] =
    useState<NotificationSettings>(defaultSettings);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const savedSettings = await AsyncStorage.getItem(STORAGE_KEY);

        if (savedSettings) {
          setSettings({
            ...defaultSettings,
            ...JSON.parse(savedSettings),
          });
        }
      } catch {
        Alert.alert(
          'Error',
          'Unable to load notification preferences.'
        );
      } finally {
        setLoading(false);
      }
    };

    loadSettings();
  }, []);

  const updateSetting = async (
    key: keyof NotificationSettings,
    value: boolean
  ) => {
    const updatedSettings = {
      ...settings,
      [key]: value,
    };

    setSettings(updatedSettings);

    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedSettings)
      );
    } catch {
      setSettings(settings);
      Alert.alert(
        'Save Failed',
        'Unable to save your notification preference.'
      );
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#708B72" />
        <Text style={styles.loadingText}>
          Loading preferences...
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Pressable
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons
            name="arrow-back"
            size={23}
            color="#263A2D"
          />
        </Pressable>

        <Text style={styles.headerTitle}>Notifications</Text>
      </View>

      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Ionicons
            name="notifications-outline"
            size={38}
            color="#708B72"
          />
        </View>

        <Text style={styles.title}>Notification Preferences</Text>

        <Text style={styles.description}>
          Choose which TutorHub updates you want to receive.
        </Text>

        <View style={styles.settingsCard}>
          <NotificationItem
            icon="calendar-outline"
            title="Booking Updates"
            description="Updates about your tutoring bookings."
            value={settings.bookingUpdates}
            onValueChange={(value) =>
              updateSetting('bookingUpdates', value)
            }
          />

          <NotificationItem
            icon="alarm-outline"
            title="Session Reminders"
            description="Reminders about your upcoming sessions."
            value={settings.sessionReminders}
            onValueChange={(value) =>
              updateSetting('sessionReminders', value)
            }
          />

          <NotificationItem
            icon="time-outline"
            title="Schedule Changes"
            description="Updates when a session schedule changes."
            value={settings.scheduleChanges}
            onValueChange={(value) =>
              updateSetting('scheduleChanges', value)
            }
          />

          <NotificationItem
            icon="megaphone-outline"
            title="Announcements"
            description="TutorHub news and general announcements."
            value={settings.announcements}
            onValueChange={(value) =>
              updateSetting('announcements', value)
            }
            last
          />
        </View>

        <Text style={styles.note}>
          Your preferences are saved automatically on this device.
        </Text>
      </View>
    </SafeAreaView>
  );
}

function NotificationItem({
  icon,
  title,
  description,
  value,
  onValueChange,
  last = false,
}: {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  title: string;
  description: string;
  value: boolean;
  onValueChange: (value: boolean) => void;
  last?: boolean;
}) {
  return (
    <View style={[styles.item, last && styles.lastItem]}>
      <View style={styles.itemIcon}>
        <Ionicons name={icon} size={21} color="#708B72" />
      </View>

      <View style={styles.itemText}>
        <Text style={styles.itemTitle}>{title}</Text>
        <Text style={styles.itemDescription}>{description}</Text>
      </View>

      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{
          false: '#D6D6D6',
          true: '#A8BBA8',
        }}
        thumbColor={value ? '#708B72' : '#F4F4F4'}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F8F4',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#F8F8F4',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 12,
    color: '#777777',
    fontSize: 14,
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
  },
  iconContainer: {
    width: 85,
    height: 85,
    borderRadius: 43,
    backgroundColor: '#E9EFE7',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 25,
    marginBottom: 20,
  },
  title: {
    fontSize: 21,
    fontWeight: '700',
    color: '#263A2D',
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    color: '#777777',
    textAlign: 'center',
    lineHeight: 21,
    marginTop: 8,
    marginBottom: 25,
  },
  settingsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    paddingHorizontal: 15,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 17,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    gap: 10,
  },
  lastItem: {
    borderBottomWidth: 0,
  },
  itemIcon: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#E9EFE7',
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemText: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#263A2D',
  },
  itemDescription: {
    fontSize: 11,
    color: '#888888',
    marginTop: 4,
    lineHeight: 16,
  },
  note: {
    fontSize: 12,
    color: '#888888',
    textAlign: 'center',
    marginTop: 20,
    lineHeight: 18,
  },
});
