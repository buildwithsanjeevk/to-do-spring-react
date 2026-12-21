import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
import categoruReducer from '../features/category/categorySlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    category: categoruReducer,
  },
});

export type Rootstate = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
