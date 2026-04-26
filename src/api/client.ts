import axios from 'axios';

const storageKey = 'earning-admin-auth';

export interface StoredAuth {
  token: string;
  user?: any;
}

export function readStoredAuth(): StoredAuth | null {
  try {
    const raw = localStorage.getItem(storageKey);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function writeStoredAuth(payload: StoredAuth | null) {
  if (!payload) {
    localStorage.removeItem(storageKey);
    return;
  }
  localStorage.setItem(storageKey, JSON.stringify(payload));
}

export const api = axios.create({
  baseURL: (import.meta as any).env?.VITE_API_BASE_URL || 'https://alhamarahomesbd.com/captcha_backend/public',
  headers: {
    Accept: 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const auth = readStoredAuth();
  if (auth?.token) {
    config.headers.Authorization = `Bearer ${auth.token}`;
  }
  return config;
});
