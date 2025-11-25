import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthState, User, AuthResponse } from '@/types/auth.types';

const initialState: AuthState = {
  accessToken: null,
  refreshToken: null,
  userInfo: null,
  isAuthenticated: false,
  isLoading: true,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials: (state, action: PayloadAction<AuthResponse>) => {
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.userInfo = action.payload.user;
      state.isAuthenticated = true;
      state.isLoading = false;

      // Persist to AsyncStorage
      AsyncStorage.setItem('accessToken', action.payload.accessToken);
      AsyncStorage.setItem('refreshToken', action.payload.refreshToken);
      AsyncStorage.setItem('userInfo', JSON.stringify(action.payload.user));
    },
    
    setTokens: (state, action: PayloadAction<{ accessToken: string; refreshToken: string }>) => {
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      
      AsyncStorage.setItem('accessToken', action.payload.accessToken);
      AsyncStorage.setItem('refreshToken', action.payload.refreshToken);
    },
    
    updateUser: (state, action: PayloadAction<User>) => {
      state.userInfo = action.payload;
      AsyncStorage.setItem('userInfo', JSON.stringify(action.payload));
    },
    
    logout: (state) => {
      state.accessToken = null;
      state.refreshToken = null;
      state.userInfo = null;
      state.isAuthenticated = false;
      state.isLoading = false;

      // Clear AsyncStorage
      AsyncStorage.multiRemove(['accessToken', 'refreshToken', 'userInfo']);
    },
    
    restoreAuth: (state, action: PayloadAction<AuthResponse>) => {
      state.accessToken = action.payload.accessToken;
      state.refreshToken = action.payload.refreshToken;
      state.userInfo = action.payload.user;
      state.isAuthenticated = true;
      state.isLoading = false;
    },
    
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
  },
});

export const { 
  setCredentials, 
  setTokens, 
  updateUser, 
  logout, 
  restoreAuth,
  setLoading 
} = authSlice.actions;

export default authSlice.reducer;
