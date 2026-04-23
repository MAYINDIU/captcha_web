import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { getProfile, loginAdmin, logout as logoutRequest } from '@/api/auth';
import { readStoredAuth, writeStoredAuth } from '@/api/client';
import { AuthUser } from '@/types';

interface AuthContextValue {
  token: string | null;
  user: AuthUser | null;
  loading: boolean;
  login: (payload: { login: string; password: string }) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = readStoredAuth();
    if (!stored?.token) {
      setLoading(false);
      return;
    }

    setToken(stored.token);
    setUser(stored.user ?? null);
    getProfile()
      .then((profile) => {
        setUser(profile);
        writeStoredAuth({ token: stored.token, user: profile });
      })
      .catch(() => {
        writeStoredAuth(null);
        setToken(null);
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      token,
      user,
      loading,
      login: async (payload) => {
        const response = await loginAdmin(payload);
        setToken(response.token);
        setUser(response.user);
        writeStoredAuth({ token: response.token, user: response.user });
      },
      logout: async () => {
        try {
          await logoutRequest();
        } catch {}
        setToken(null);
        setUser(null);
        writeStoredAuth(null);
      },
    }),
    [loading, token, user],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
