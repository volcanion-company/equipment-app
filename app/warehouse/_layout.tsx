import React from 'react';
import { Stack } from 'expo-router';
import { useTheme } from 'react-native-paper';

export default function WarehouseLayout() {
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
          title: 'Warehouses',
        }}
      />
      <Stack.Screen
        name="transactions"
        options={{
          title: 'Warehouse Transactions',
        }}
      />
      <Stack.Screen
        name="import"
        options={{
          title: 'Import Equipment',
        }}
      />
      <Stack.Screen
        name="export"
        options={{
          title: 'Export Equipment',
        }}
      />
    </Stack>
  );
}
