import { MD3LightTheme, MD3DarkTheme } from 'react-native-paper';

export const lightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: '#2196F3',
    secondary: '#03DAC6',
    tertiary: '#F50057',
    error: '#F44336',
    background: '#F5F5F5',
    surface: '#FFFFFF',
    surfaceVariant: '#E0E0E0',
    onPrimary: '#FFFFFF',
    onSecondary: '#000000',
    onSurface: '#000000',
    onSurfaceVariant: '#424242',
    outline: '#BDBDBD',
  },
};

export const darkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: '#2196F3',
    secondary: '#03DAC6',
    tertiary: '#F50057',
    error: '#F44336',
    background: '#121212',
    surface: '#1E1E1E',
    surfaceVariant: '#2C2C2C',
    onPrimary: '#FFFFFF',
    onSecondary: '#000000',
    onSurface: '#FFFFFF',
    onSurfaceVariant: '#E0E0E0',
    outline: '#424242',
  },
};

// Status colors
export const STATUS_COLORS = {
  New: '#2196F3', // Blue
  InUse: '#4CAF50', // Green
  Broken: '#F44336', // Red
  Repairing: '#FFC107', // Yellow/Amber
  Disposed: '#9E9E9E', // Gray
};

// Priority colors
export const PRIORITY_COLORS = {
  Low: '#4CAF50',
  Medium: '#FFC107',
  High: '#FF9800',
  Urgent: '#F44336',
};

// Assignment status colors
export const ASSIGNMENT_STATUS_COLORS = {
  Active: '#4CAF50',
  Returned: '#2196F3',
  Lost: '#F44336',
  Damaged: '#FF9800',
};

// Inventory status colors
export const INVENTORY_STATUS_COLORS = {
  Match: '#4CAF50',
  NotMatch: '#FF9800',
  Missing: '#F44336',
};

// Maintenance status colors
export const MAINTENANCE_STATUS_COLORS = {
  Pending: '#FFC107',
  InProgress: '#2196F3',
  Completed: '#4CAF50',
  Cancelled: '#9E9E9E',
};
