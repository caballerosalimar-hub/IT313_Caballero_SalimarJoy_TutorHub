
import React, { useCallback, useEffect, useState } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Pressable,
  Alert,
  ActivityIndicator,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { supabase } from '../utils/supabase';
import type { RootStackParamList } from '../navigation/RootNavigator';

export default function ProfileScreen() {
  const [loading, setLoading] = useState(false);
  const [profileLoading, setProfileLoading] = useState(true);
  const [name, setName] = useState('Student');
  const [email, setEmail] = useState('');

  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const loadProfile = useCallback(async () => {
    try {
      setProfileLoading(true);

      const { data, error } = await supabase.auth.getUser();

      if (error) {
        console.error('Profile loading error:', error.message);
        return;
      }

      if (!data.user) {
        return;
      }

      setName(data.user.user_metadata?.full_name || 'Student');
      setEmail(data.user.email || '');
    } catch (error) {
      console.error('Unable to load profile:', error);
    } finally {
      setProfileLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProfile();
  }, [loadProfile]);

  const handleLogout = () => {
    Alert.alert(
      'Log Out',
      'Are you sure you want to log out of TutorHub?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Log Out',
          style: 'destructive',
          onPress: async () => {
            try {
              setLoading(true);

              const { error } = await supabase.auth.signOut();

              if (error) {
                Alert.alert('Logout Failed', error.message);
                return;
              }

              // RootNavigator automatically displays Login
              // when the Supabase session is cleared.
            } catch (error) {
              Alert.alert(
                'Logout Error',
                error instanceof Error
                  ? error.message
                  : 'Something went wrong. Please try again.'
              );
            } finally {
              setLoading(false);
            }
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>My Profile</Text>
          <Text style={styles.subtitle}>
            Manage your personal information and account.
          </Text>
        </View>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            {profileLoading ? (
              <ActivityIndicator size="large" color="#708B72" />
            ) : (
              <Ionicons
                name="person"
                size={42}
                color="#708B72"
              />
            )}
          </View>

          <Text style={styles.name}>
            {profileLoading ? 'Loading...' : name}
          </Text>

          <Text style={styles.email}>
            {profileLoading ? '' : email}
          </Text>

          <View style={styles.roleBadge}>
            <Text style={styles.roleText}>STUDENT</Text>
          </View>
        </View>

        {/* Account Information */}
        <Text style={styles.sectionTitle}>
          Account Information
        </Text>

        <View style={styles.menuCard}>
          <ProfileItem
            icon="person-outline"
            label="Personal Information"
            onPress={() => navigation.navigate('PersonalInformation')}
          />

          <ProfileItem
            icon="mail-outline"
            label="Email Address"
            onPress={() => navigation.navigate('EmailAddress')}
          />

          <ProfileItem
            icon="school-outline"
            label="Student Information"
            onPress={() => navigation.navigate('StudentInformation')}
            last
          />
        </View>

        {/* Settings */}
        <Text style={styles.sectionTitle}>Settings</Text>

        <View style={styles.menuCard}>
          <ProfileItem
            icon="notifications-outline"
            label="Notifications"
            onPress={() => navigation.navigate('Notifications')}
          />

          <ProfileItem
            icon="lock-closed-outline"
            label="Privacy and Security"
            onPress={() => navigation.navigate('PrivacySecurity')}
          />

          <ProfileItem
            icon="help-circle-outline"
            label="Help and Support"
            onPress={() => navigation.navigate('HelpSupport')}
            last
          />
        </View>

        {/* Logout */}
        <Pressable
          style={({ pressed }) => [
            styles.logoutButton,
            pressed && styles.pressed,
          ]}
          onPress={handleLogout}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#C45B55" />
          ) : (
            <>
              <Ionicons
                name="log-out-outline"
                size={20}
                color="#C45B55"
              />

              <Text style={styles.logoutText}>Log Out</Text>
            </>
          )}
        </Pressable>

        <Text style={styles.version}>
          TutorHub Version 1.0.0
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function ProfileItem({
  icon,
  label,
  onPress,
  last = false,
}: {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  label: string;
  onPress: () => void;
  last?: boolean;
}) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.menuItem,
        last && styles.lastMenuItem,
        pressed && styles.menuItemPressed,
      ]}
      onPress={onPress}
    >
      <View style={styles.menuLeft}>
        <Ionicons
          name={icon}
          size={21}
          color="#708B72"
        />

        <Text style={styles.menuLabel}>{label}</Text>
      </View>

      <Ionicons
        name="chevron-forward"
        size={18}
        color="#AAAAAA"
      />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F8F4',
  },
  content: {
    paddingBottom: 25,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#263A2D',
  },
  subtitle: {
    fontSize: 14,
    color: '#777777',
    marginTop: 6,
    lineHeight: 20,
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    paddingVertical: 28,
    paddingHorizontal: 20,
    borderRadius: 18,
    alignItems: 'center',
    marginBottom: 28,
    elevation: 2,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
  },
  avatar: {
    width: 88,
    height: 88,
    borderRadius: 44,
    backgroundColor: '#E9EFE7',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    color: '#263A2D',
  },
  email: {
    fontSize: 14,
    color: '#888888',
    marginTop: 6,
  },
  roleBadge: {
    backgroundColor: '#E9EFE7',
    paddingHorizontal: 16,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 13,
  },
  roleText: {
    color: '#708B72',
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 1,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#263A2D',
    marginHorizontal: 20,
    marginBottom: 12,
  },
  menuCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    borderRadius: 15,
    paddingHorizontal: 16,
    marginBottom: 26,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 18,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  lastMenuItem: {
    borderBottomWidth: 0,
  },
  menuItemPressed: {
    opacity: 0.6,
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
  },
  menuLabel: {
    fontSize: 14,
    color: '#444444',
    fontWeight: '500',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    padding: 17,
    borderRadius: 13,
    gap: 9,
    borderWidth: 1,
    borderColor: '#F2E2E0',
  },
  pressed: {
    opacity: 0.7,
  },
  logoutText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#C45B55',
  },
  version: {
    textAlign: 'center',
    color: '#AAAAAA',
    fontSize: 12,
    marginTop: 22,
  },
});
