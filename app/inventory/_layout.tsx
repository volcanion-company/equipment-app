import React from 'react';
import { Stack } from 'expo-router';
import { useTheme } from 'react-native-paper';

export default function InventoryLayout() {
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
        name="detail"
        options={{
          title: 'Inventory Check Details',
        }}
      />
      <Stack.Screen
        name="create"
        options={{
          title: 'New Inventory Check',
        }}
      />
      <Stack.Screen
        name="scan"
        options={{
          title: 'Scan Equipment',
          headerShown: false,
        }}
      />
    </Stack>
  );
}
