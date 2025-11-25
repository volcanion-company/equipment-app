import React, { useEffect } from 'react';
import { Redirect, useSegments, useRootNavigationState } from 'expo-router';
import { useAppSelector } from '@store/hooks';

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, isLoading } = useAppSelector((state) => state.auth);
  const segments = useSegments();
  const navigationState = useRootNavigationState();

  useEffect(() => {
    if (!navigationState?.key || isLoading) return;

    const inAuthGroup = segments[0] === '(auth)';

    if (!isAuthenticated && !inAuthGroup) {
      // Redirect to login if not authenticated
      return;
    }
  }, [isAuthenticated, segments, navigationState, isLoading]);

  if (isLoading) {
    return null; // or a loading screen
  }

  if (!isAuthenticated) {
    return <Redirect href="/login" />;
  }

  return <>{children}</>;
}
