import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import axios from 'axios';

import Todos from './pages/Todos';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Categories from './pages/Categories';
import ProtectedRoute from './components/ProtectedRoute';
import AppLayout from './components/AppLayout';
import { apiClient } from './api/axios';
import type { AuthUser } from './features/auth/auth.types';
import {
  logout,
  restoreUser,
  restoreUserFailed,
} from './features/auth/authSlice';
import { useAppDispatch, useAppSelector } from './hooks/redux';

function App() {
  const dispatch = useAppDispatch();
  const token = useAppSelector((state) => state.auth.token);
  const user = useAppSelector((state) => state.auth.user);

  useEffect(() => {
    if (!token || user) {
      return;
    }

    const controller = new AbortController();

    apiClient
      .get<AuthUser>('/auth/me', { signal: controller.signal })
      .then(({ data }) => dispatch(restoreUser(data)))
      .catch((error: unknown) => {
        if (controller.signal.aborted) {
          return;
        }

        if (axios.isAxiosError(error) && error.response?.status === 401) {
          dispatch(logout());
        } else {
          dispatch(restoreUserFailed());
        }
      });

    return () => controller.abort();
  }, [dispatch, token, user]);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/todos" element={<Todos />} />
            <Route path="/categories" element={<Categories />} />
          </Route>
        </Route>

        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<h1>404 - Page Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
