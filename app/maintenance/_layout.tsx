import React from 'react';
import { Stack } from 'expo-router';
import { useTheme } from 'react-native-paper';

export default function MaintenanceLayout() {
  const theme = useTheme();

  return (
    <Stack
      screenOptions={{
        headerStyle: {
          backgroundColor: theme.colors.surface,
        },
        headerTintColor: theme.colors.onSurface,
      }}
    >
      <Stack.Screen
        name="list"
        options={{
          title: 'Maintenance Requests',
        }}
      />
      <Stack.Screen
        name="detail"
        options={{
          title: 'Maintenance Details',
        }}
      />
      <Stack.Screen
        name="create"
        options={{
          title: 'New Maintenance Request',
        }}
      />
    </Stack>
  );
}
