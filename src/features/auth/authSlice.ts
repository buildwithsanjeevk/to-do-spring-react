import axios from 'axios';

import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { AuthUser, LoginRequest } from './auth.types';

import { getCurrentUser, loginAndFetchUser } from './authService';

interface AuthRequestError {
  status?: number;
  message: string;
}

function toAuthRequestError(error: unknown): AuthRequestError {
  if (axios.isAxiosError<{ message?: string }>(error)) {
    return {
      status: error.response?.status,
      message:
        error.response?.data?.message ||
        'Request failed, please try again later',
    };
  }
  return { message: 'Something went wrong, please try again later' };
}
export const fetchCurrentUser = createAsyncThunk<AuthUser, void>(
  'auth/fetchCurrentUser',
  async (_, { signal, rejectWithValue }) => {
    try {
      return await getCurrentUser({ signal });
    } catch (err) {
      if (signal.aborted) {
        throw err;
      }
      return rejectWithValue(toAuthRequestError(err));
    }
  },
);

export const loginUser = createAsyncThunk<
  { token: string; user: AuthUser },
  LoginRequest,
  { rejectValue: AuthRequestError }
>('auth/login', async (credentials, { signal, rejectWithValue }) => {
  try {
    return await loginAndFetchUser(credentials, signal);
  } catch (err) {
    if (signal.aborted) throw err;
    return rejectWithValue(toAuthRequestError(err));
  }
});

const token = localStorage.getItem('accessToken');

interface AuthState {
  token: string | null;
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  loadError: boolean;

  isLoginLoading: boolean;
  loginError: string | null;
}

const initialState: AuthState = {
  token,
  user: null,
  isAuthenticated: Boolean(token),
  isLoading: Boolean(token),
  loadError: false,

  isLoginLoading: false,
  loginError: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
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
    logout: (state) => {
      state.token = null;
      state.user = null;
      state.isAuthenticated = false;
      state.isLoading = false;
      state.loadError = false;

      localStorage.removeItem('accessToken');
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCurrentUser.pending, (state) => {
        state.isLoading = true;
        state.loadError = false;
      })
      .addCase(fetchCurrentUser.fulfilled, (state, acction) => {
        state.user = acction.payload;
        state.isAuthenticated = true;
        state.isLoading = false;
        state.loadError = false;
      })
      .addCase(fetchCurrentUser.rejected, (state, action) => {
        if (action.meta.aborted) return;
        state.isLoading = false;

        state.isAuthenticated = false;
        state.user = null;
        state.isLoading = false;
        state.loadError = true;
        localStorage.removeItem('accessToken');
      })
      .addCase(loginUser.pending, (state) => {
        state.isLoginLoading = true;
        state.loginError = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isLoginLoading = false;
        state.loginError = null;
        state.loadError = false;
        localStorage.setItem('accessToken', action.payload.token);
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isAuthenticated = false;
        state.isLoginLoading = false;
        if (action.meta.aborted) return;

        state.loginError =
          action.payload?.message ?? action.error.message ?? 'Login failed.';
      });
  },
});

export const { logout, restoreUser, restoreUserFailed } = authSlice.actions;
export default authSlice.reducer;
