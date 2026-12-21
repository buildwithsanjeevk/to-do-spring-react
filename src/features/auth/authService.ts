import { apiClient } from '../../api/axios';

import type { AuthUser, LoginRequest, LoginResponse } from './auth.types';

interface CurrentUserOptions {
  signal?: AbortSignal;
  token?: string;
}

export async function getCurrentUser({
  signal,
  token,
}: CurrentUserOptions = {}): Promise<AuthUser> {
  const { data } = await apiClient.get<AuthUser>('/auth/me', {
    signal,
    ...(token ? { headers: { Authorization: `Bearer ${token}` } } : {}),
  });

  return data;
}

export async function loginAndFetchUser(
  credentials: LoginRequest,
  signal?: AbortSignal,
): Promise<{ token: string; user: AuthUser }> {
  const { data } = await apiClient.post<LoginResponse>(
    '/auth/login',
    credentials,
    {
      signal,
    },
  );

  const user = await getCurrentUser({ signal, token: data.accessToken });

  return { token: data.accessToken, user };
}
