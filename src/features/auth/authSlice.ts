import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AuthUser } from './auth.types';

interface AuthState {
  token: string | null;
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  loadError: boolean;
}

const token = localStorage.getItem('accessToken');

const initialState: AuthState = {
  token,
  user: null,
  isAuthenticated: !!token,
  isLoading: !!token,
  loadError: false,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.token = null;
      state.user = null;
      state.isAuthenticated = false;
      state.isLoading = false;
      state.loadError = false;
      localStorage.removeItem('accessToken');
    },

    loginSucess: (
      state,
      action: PayloadAction<{ token: string; user: AuthUser }>,
    ) => {
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.isAuthenticated = true;
      state.isLoading = false;
      state.loadError = false;

      localStorage.setItem('accessToken', action.payload.token);
    },

    restoreUser: (state, action: PayloadAction<AuthUser>) => {
      state.user = action.payload;
      state.isAuthenticated = true;
      state.isLoading = false;
      state.loadError = false;
    },

    restoreUserFailed: (state) => {
      state.isLoading = false;
      state.loadError = true;
    },
  },
});

export const { loginSucess, logout, restoreUser, restoreUserFailed } =
  authSlice.actions;

export default authSlice.reducer;
