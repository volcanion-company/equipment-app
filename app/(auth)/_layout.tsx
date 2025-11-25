import React, { useEffect } from 'react';
import { Redirect, Slot } from 'expo-router';
import { useAppSelector } from '@store/hooks';

export default function AuthLayout() {
  const { isAuthenticated, isLoading } = useAppSelector((state) => state.auth);

  // If already authenticated, redirect to tabs
  if (!isLoading && isAuthenticated) {
    return <Redirect href="/(tabs)" />;
  }

  return <Slot />;
}
