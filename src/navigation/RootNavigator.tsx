
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import TabNavigator from './TabNavigator';
import SessionDetailsScreen from '../screens/SessionDetailsScreen';

export type RootStackParamList = {
  MainTabs: {
    screen?: 'Explore' | 'My Bookings' | 'Profile';
  } | undefined;
  SessionDetails: { sessionId: number };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootNavigator() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen
        name="MainTabs"
        component={TabNavigator}
      />

      <Stack.Screen
        name="SessionDetails"
        component={SessionDetailsScreen}
      />
    </Stack.Navigator>
  );
}
