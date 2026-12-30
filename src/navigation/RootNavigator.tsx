
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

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
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{
        headerShown: false,
      }}
    >
      {/* Authentication */}
      <Stack.Screen
        name="Login"
        component={LoginScreen}
      />

      <Stack.Screen
        name="Register"
        component={RegisterScreen}
      />

      {/* Main Application */}
      <Stack.Screen
        name="MainTabs"
        component={TabNavigator}
      />

      <Stack.Screen
        name="SessionDetails"
        component={SessionDetailsScreen}
      />

      {/* Profile Screens */}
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
    </Stack.Navigator>
  );
}
