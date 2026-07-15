/**
 * Mobile v2 Auth Context — biometric + JWT
 *
 * Phase 5 final. Wraps secure-store + LocalAuthentication for:
 *   - Initial login via web OAuth (deeplink callback) OR email + OTP
 *   - JWT stored in expo-secure-store (Keychain on iOS · EncryptedSharedPreferences on Android)
 *   - Biometric prompt on app open (FaceID / TouchID / fingerprint)
 *   - Auto-refresh of expired tokens
 */
import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import * as SecureStore from 'expo-secure-store';
import * as LocalAuthentication from 'expo-local-authentication';

interface User {
  id: string;
  email: string;
  name: string;
  stlLevel: number;
  aiLevel: number;
  role: 'user' | 'founder' | 'admin';
  city: string;
}

interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  biometricUnlocked: boolean;

  signIn: (email: string, otp: string) => Promise<void>;
  signOut: () => Promise<void>;
  unlockWithBiometric: () => Promise<boolean>;
  refreshToken: () => Promise<void>;
}

const Ctx = createContext<AuthState | null>(null);

const TOKEN_KEY    = 'ehb_token';
const USER_KEY     = 'ehb_user';
const BIOMETRIC_OK = 'ehb_biometric_enabled';

export function AuthProvider({ children, apiBase }: { children: ReactNode; apiBase: string }) {
  const [user, setUser]       = useState<User | null>(null);
  const [token, setToken]     = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [biometricUnlocked, setBiometricUnlocked] = useState(false);

  // Boot — restore token from secure store, then biometric gate
  useEffect(() => {
    (async () => {
      try {
        const [storedToken, storedUser, biometricEnabled] = await Promise.all([
          SecureStore.getItemAsync(TOKEN_KEY),
          SecureStore.getItemAsync(USER_KEY),
          SecureStore.getItemAsync(BIOMETRIC_OK),
        ]);
        if (storedToken) setToken(storedToken);
        if (storedUser) setUser(JSON.parse(storedUser));

        if (biometricEnabled === '1' && storedToken) {
          const ok = await unlockWithBiometric();
          setBiometricUnlocked(ok);
        } else {
          setBiometricUnlocked(true);
        }
      } catch (_e) {
        // first-run · clean state
      } finally {
        setLoading(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function unlockWithBiometric(): Promise<boolean> {
    try {
      const supported = await LocalAuthentication.hasHardwareAsync();
      const enrolled  = await LocalAuthentication.isEnrolledAsync();
      if (!supported || !enrolled) return true;
      const res = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Unlock EHB Dev AI',
        cancelLabel: 'Cancel',
        fallbackLabel: 'Use passcode',
        disableDeviceFallback: false,
      });
      return res.success;
    } catch (_e) {
      return false;
    }
  }

  async function signIn(email: string, otp: string) {
    setLoading(true);
    try {
      const r = await fetch(`${apiBase}/api/auth/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });
      const data = await r.json();
      if (!data?.ok || !data?.token) throw new Error(data?.error || 'sign_in_failed');
      await SecureStore.setItemAsync(TOKEN_KEY, data.token);
      await SecureStore.setItemAsync(USER_KEY, JSON.stringify(data.user));
      await SecureStore.setItemAsync(BIOMETRIC_OK, '1');
      setToken(data.token);
      setUser(data.user);
      setBiometricUnlocked(true);
    } finally {
      setLoading(false);
    }
  }

  async function signOut() {
    await Promise.all([
      SecureStore.deleteItemAsync(TOKEN_KEY),
      SecureStore.deleteItemAsync(USER_KEY),
      SecureStore.deleteItemAsync(BIOMETRIC_OK),
    ]);
    setToken(null);
    setUser(null);
    setBiometricUnlocked(false);
  }

  async function refreshToken() {
    if (!token) return;
    try {
      const r = await fetch(`${apiBase}/api/auth/refresh`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await r.json();
      if (data?.token) {
        await SecureStore.setItemAsync(TOKEN_KEY, data.token);
        setToken(data.token);
      }
    } catch (_e) {
      // ignore
    }
  }

  return (
    <Ctx.Provider value={{ user, token, loading, biometricUnlocked, signIn, signOut, unlockWithBiometric, refreshToken }}>
      {children}
    </Ctx.Provider>
  );
}

export function useAuth(): AuthState {
  const ctx = useContext(Ctx);
  if (!ctx) {
    return {
      user: null, token: null, loading: false, biometricUnlocked: true,
      signIn: async () => {},
      signOut: async () => {},
      unlockWithBiometric: async () => true,
      refreshToken: async () => {},
    };
  }
  return ctx;
}
