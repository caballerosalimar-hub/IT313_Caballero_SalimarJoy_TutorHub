import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import { View, Text, StyleSheet } from 'react-native';

import SessionsScreen from "../screens/SessionsScreen";

const Tab = createBottomTabNavigator();

function MyBookingScreen() {
    return (
        <View style={styles.placeholder}>
            <Ionicons name="calendar-outline" size={48} color="#708b72" />
            <Text style={styles.title}>My Bookings</Text>
            <Text style={styles.subtitle}>
                Your tutoring bookings will appear here.
            </Text>
        </View>
    );
}

function ProfileScreen() {
    return (
        <View style={styles.placeholder}>
            <Ionicons name="person-outline" size={48} color="#708b72" />
            <Text style={styles.title}>My Profile</Text>
            <Text style={styles.subtitle}>
                Your account information will appear here.
            </Text>
        </View>
    );
}

export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#708B72',
        tabBarInactiveTintColor: '#999999',
        tabBarStyle: {
          height: 65,
          paddingBottom: 8,
          paddingTop: 8,
          backgroundColor: '#FFFFFF',
          borderTopColor: '#E5E5E5',
        },
      }}
    >
      <Tab.Screen
        name="Explore"
        component={SessionsScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="search-outline" color={color} size={size} />
          ),
        }}
      />

      <Tab.Screen
        name="My Bookings"
        component={MyBookingScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="calendar-outline" color={color} size={size} />
          ),
        }}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person-outline" color={color} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
    placeholder: {
        flex: 1,
        backgroundColor: '#f8f8f4',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    title: {
        fontSize: 22,
        fontWeight: '700',
        color: '#263a2d',
        marginTop: 15,
    },
    subtitle: {
        fontSize: 14,
        color: '#777777',
        marginTop: 8,
        textAlign: 'center',
    },
});