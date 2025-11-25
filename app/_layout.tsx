import React, { useEffect } from 'react';
import { SplashScreen, Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Provider as ReduxProvider } from 'react-redux';
import { PaperProvider } from 'react-native-paper';
import { QueryClientProvider } from '@tanstack/react-query';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { store } from '@store/index';
import { queryClient } from '@services/queryClient';
import { useAppSelector, useAppDispatch } from '@store/hooks';
import { restoreAuth, setLoading } from '@store/slices/authSlice';
import { lightTheme, darkTheme } from '@constants/theme';
import { AuthResponse } from '@types';

// Prevent splash screen from auto-hiding
SplashScreen.preventAutoHideAsync();

function RootLayoutNav() {
  const dispatch = useAppDispatch();
  const { isLoading } = useAppSelector((state) => state.auth);
  const isDark = useAppSelector((state) => state.theme.isDark);

  useEffect(() => {
    async function loadStoredAuth() {
      try {
        const accessToken = await AsyncStorage.getItem('accessToken');
        const refreshToken = await AsyncStorage.getItem('refreshToken');
        const userInfoStr = await AsyncStorage.getItem('userInfo');

        if (accessToken && refreshToken && userInfoStr) {
          const userInfo = JSON.parse(userInfoStr);
          const authData: AuthResponse = {
            accessToken,
            refreshToken,
            user: userInfo,
          };
          dispatch(restoreAuth(authData));
        } else {
          dispatch(setLoading(false));
        }
      } catch (error) {
        console.error('Failed to load auth from storage:', error);
        dispatch(setLoading(false));
      } finally {
        await SplashScreen.hideAsync();
      }
    }

    loadStoredAuth();
  }, []);

  const theme = isDark ? darkTheme : lightTheme;

  return (
    <PaperProvider theme={theme}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="login" />
        <Stack.Screen name="register" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="equipment" />
        <Stack.Screen name="warehouse" />
        <Stack.Screen name="assignment" />
        <Stack.Screen name="inventory" />
        <Stack.Screen name="maintenance" />
      </Stack>
    </PaperProvider>
  );
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ReduxProvider store={store}>
        <QueryClientProvider client={queryClient}>
          <RootLayoutNav />
        </QueryClientProvider>
      </ReduxProvider>
    </GestureHandlerRootView>
  );
}
