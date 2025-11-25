import React from 'react';
import { Stack } from 'expo-router';
import { useTheme } from 'react-native-paper';

export default function EquipmentLayout() {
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
          title: 'Equipment Details',
        }}
      />
      <Stack.Screen
        name="create"
        options={{
          title: 'Add Equipment',
        }}
      />
      <Stack.Screen
        name="edit"
        options={{
          title: 'Edit Equipment',
        }}
      />
    </Stack>
  );
}
