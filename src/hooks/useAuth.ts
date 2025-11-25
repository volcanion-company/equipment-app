import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { authService } from '@services/auth.service';
import { LoginCredentials, RegisterData } from '@/types';
import { useAppDispatch } from '@store/hooks';
import { setCredentials, logout as logoutAction } from '@store/slices/authSlice';
import { router } from 'expo-router';

export const useLogin = () => {
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: (credentials: LoginCredentials) => authService.login(credentials),
    onSuccess: (data) => {
      dispatch(setCredentials(data));
      router.replace('/(tabs)');
    },
  });
};

export const useRegister = () => {
  const dispatch = useAppDispatch();

  return useMutation({
    mutationFn: (data: RegisterData) => authService.register(data),
    onSuccess: (data) => {
      dispatch(setCredentials(data));
      router.replace('/(tabs)');
    },
  });
};

export const useLogout = () => {
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: () => {
      dispatch(logoutAction());
      queryClient.clear();
      router.replace('/login');
    },
  });
};

export const useCurrentUser = () => {
  return useQuery({
    queryKey: ['currentUser'],
    queryFn: () => authService.getCurrentUser(),
    enabled: false, // Only fetch when explicitly called
  });
};
