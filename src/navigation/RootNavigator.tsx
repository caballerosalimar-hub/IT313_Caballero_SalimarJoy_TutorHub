
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  View,
  StyleSheet,
} from 'react-native';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { supabase } from '../utils/supabase';

import TabNavigator from './TabNavigator';

import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import SessionDetailsScreen from '../screens/SessionDetailsScreen';

import PersonalInformationScreen from '../screens/PersonalInformationScreen';
import EmailAddressScreen from '../screens/EmailAddressScreen';
import StudentInformationScreen from '../screens/StudentInformationScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import PrivacySecurityScreen from '../screens/PrivacySecurityScreen';
import HelpSupportScreen from '../screens/HelpSupportScreen';

export type RootStackParamList = {
  Login: undefined;
  Register: undefined;

  MainTabs: {
    screen?: 'Explore' | 'My Bookings' | 'Profile';
  } | undefined;

  SessionDetails: {
    sessionId: number;
  };

  PersonalInformation: undefined;
  EmailAddress: undefined;
  StudentInformation: undefined;
  Notifications: undefined;
  PrivacySecurity: undefined;
  HelpSupport: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);

  useEffect(() => {
    // Listen for login and logout changes.
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setIsAuthenticated(!!session);
    });

    // Check the saved Supabase session.
    supabase.auth.getSession().then(({ data, error }) => {
      if (error) {
        console.error('Session check failed:', error.message);
        setIsAuthenticated(false);
        return;
      }

      setIsAuthenticated(!!data.session);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  // Show loading screen while checking the saved session.
  if (isAuthenticated === null) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#708B72" />
      </View>
    );
  }

  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      {isAuthenticated ? (
        <>
          <Stack.Screen
            name="MainTabs"
            component={TabNavigator}
          />

          <Stack.Screen
            name="SessionDetails"
            component={SessionDetailsScreen}
          />

          <Stack.Screen
            name="PersonalInformation"
            component={PersonalInformationScreen}
          />

          <Stack.Screen
            name="EmailAddress"
            component={EmailAddressScreen}
          />

          <Stack.Screen
            name="StudentInformation"
            component={StudentInformationScreen}
          />

          <Stack.Screen
            name="Notifications"
            component={NotificationsScreen}
          />

          <Stack.Screen
            name="PrivacySecurity"
            component={PrivacySecurityScreen}
          />

          <Stack.Screen
            name="HelpSupport"
            component={HelpSupportScreen}
          />
        </>
      ) : (
        <>
          <Stack.Screen
            name="Login"
            component={LoginScreen}
          />

          <Stack.Screen
            name="Register"
            component={RegisterScreen}
          />
        </>
      )}
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    backgroundColor: '#F8F8F4',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
