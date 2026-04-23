import { api } from '@/api/client';
import { AuthResponse } from '@/types';

export async function loginAdmin(payload: { login: string; password: string }) {
  const { data } = await api.post('/api/auth/login', payload, {
    headers: { 'Content-Type': 'application/json' },
  });
  return (data?.data ?? data) as AuthResponse;
}

export async function getProfile() {
  const { data } = await api.get('/api/auth/profile');
  return data?.data ?? data;
}

export async function logout() {
  const { data } = await api.post('/api/auth/logout');
  return data;
}
