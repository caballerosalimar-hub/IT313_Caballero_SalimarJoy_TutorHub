import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Pressable,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Text style={styles.title}>My Profile</Text>
          <Text style={styles.subtitle}>
            Manage your personal information and account.
          </Text>
        </View>

        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Ionicons name="person" size={42} color="#708B72" />
          </View>

          <Text style={styles.name}>Student Name</Text>
          <Text style={styles.email}>student@example.com</Text>

          <View style={styles.roleBadge}>
            <Text style={styles.roleText}>Student</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Account Information</Text>

        <View style={styles.menuCard}>
          <ProfileItem
            icon="person-outline"
            label="Personal Information"
          />

          <ProfileItem
            icon="mail-outline"
            label="Email Address"
          />

          <ProfileItem
            icon="school-outline"
            label="Student Information"
          />
        </View>

        <Text style={styles.sectionTitle}>Settings</Text>

        <View style={styles.menuCard}>
          <ProfileItem
            icon="notifications-outline"
            label="Notifications"
          />

          <ProfileItem
            icon="lock-closed-outline"
            label="Privacy and Security"
          />

          <ProfileItem
            icon="help-circle-outline"
            label="Help and Support"
          />
        </View>

        <Pressable style={styles.logoutButton}>
          <Ionicons name="log-out-outline" size={20} color="#C45B55" />
          <Text style={styles.logoutText}>Log Out</Text>
        </Pressable>

        <Text style={styles.version}>TutorHub Version 1.0.0</Text>
      </ScrollView>
    </SafeAreaView>
  );
}

function ProfileItem({
  icon,
  label,
}: {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  label: string;
}) {
  return (
    <Pressable style={styles.menuItem}>
      <View style={styles.menuLeft}>
        <Ionicons name={icon} size={21} color="#708B72" />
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
        backgroundColor: '#f8f8f4',
    },
    header: {
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 18,
    },
    title: {
        fontSize: 14,
        fontWeight: '700',
        color: '#263a2d',
    },
    subtitle: {
        fontSize: 14,
    color: '#777777',
    marginTop: 5,
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    padding: 25,
    borderRadius: 16,
    alignItems: 'center',
    marginBottom: 25,
  },
  avatar: {
    width: 85,
    height: 85,
    borderRadius: 45,
    backgroundColor: '#E9EFE7',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 14,
  },
  name: {
    fontSize: 20,
    fontWeight: '700',
    color: '#263A2D',
  },
  email: {
    fontSize: 14,
    color: '#888888',
    marginTop: 5,
  },
  roleBadge: {
    backgroundColor: '#E9EFE7',
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 20,
    marginTop: 12,
  },
  roleText: {
    color: '#708B72',
    fontSize: 12,
    fontWeight: '700',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#263A2D',
    marginHorizontal: 20,
    marginBottom: 10,
  },
  menuCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    borderRadius: 14,
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 17,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  menuLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
},
menuLabel: {
    fontSize: 14,
    color: '#444444',
},
logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ffffff',
    marginHorizontal: 20,
    padding: 16,
    borderRadius: 12,
    gap: 8,
},
logoutText: {
    fontSize: 15,
    fontWeight: '600',
    color: '#c45b55',
},
version: {
    textAlign: 'center',
    color: '#aaaaaa',
    fontSize: 12,
    marginVertical: 20,
},
});