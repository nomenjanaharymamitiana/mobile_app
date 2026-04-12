import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { THEME } from '../types/network';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Tabs
        screenOptions={{
          headerStyle: {
            backgroundColor: THEME.background,
            borderBottomWidth: 1,
            borderBottomColor: THEME.border,
          },
          headerTintColor: THEME.primary,
          headerTitleStyle: {
            fontWeight: '900',
            letterSpacing: 2,
            textTransform: 'uppercase',
          },
          tabBarStyle: {
            backgroundColor: THEME.background,
            borderTopWidth: 1,
            borderTopColor: THEME.border,
            height: 60,
            paddingBottom: 8,
          },
          tabBarActiveTintColor: THEME.primary,
          tabBarInactiveTintColor: THEME.textSecondary,
          tabBarLabelStyle: {
            fontSize: 10,
            fontWeight: 'bold',
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: 'Dashboard',
            tabBarIcon: ({ color, size }) => <Ionicons name="stats-chart" size={size} color={color} />,
          }}
        />
        <Tabs.Screen
          name="packets"
          options={{
            title: 'Packets',
            tabBarIcon: ({ color, size }) => <Ionicons name="list" size={size} color={color} />,
          }}
        />
        <Tabs.Screen
          name="settings"
          options={{
            title: 'Settings',
            tabBarIcon: ({ color, size }) => <Ionicons name="settings" size={size} color={color} />,
          }}
        />
        <Tabs.Screen
          name="packet/[id]"
          options={{
            href: null, // Hide from tab bar
            title: 'Details',
          }}
        />
      </Tabs>
    </>
  );
}
