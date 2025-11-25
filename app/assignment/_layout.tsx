import React from 'react';
import { Stack } from 'expo-router';
import { useTheme } from 'react-native-paper';

export default function AssignmentLayout() {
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
          title: 'Assignments',
        }}
      />
      <Stack.Screen
        name="my"
        options={{
          title: 'My Assignments',
        }}
      />
      <Stack.Screen
        name="create"
        options={{
          title: 'Assign Equipment',
        }}
      />
      <Stack.Screen
        name="detail"
        options={{
          title: 'Assignment Details',
        }}
      />
    </Stack>
  );
}
