/**
 * Mobile API client — typed wrapper around fetch
 *
 * Phase 5. Used by all screens.
 * - Auto-attaches JWT from secure store
 * - Retries 1x on 401 (refresh)
 * - Falls back to offline KB cache when network down
 */
import * as SecureStore from 'expo-secure-store';
import Constants from 'expo-constants';
import { saveOffline, readOffline } from './offlineKb';

const API_BASE: string = (Constants.expoConfig?.extra as any)?.apiBase || 'http://localhost:5000';
const TOKEN_KEY = 'ehb_token';

interface RequestOpts {
  method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  body?: unknown;
  headers?: Record<string, string>;
  cacheKey?: string;     // if provided, will save success response and serve cache on offline
  retry401?: boolean;
}

async function request<T = unknown>(path: string, opts: RequestOpts = {}): Promise<T> {
  const token = await SecureStore.getItemAsync(TOKEN_KEY);
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(opts.headers || {}),
  };
  if (token) headers.Authorization = `Bearer ${token}`;

  try {
    const r = await fetch(`${API_BASE}${path}`, {
      method: opts.method || 'GET',
      headers,
      body: opts.body ? JSON.stringify(opts.body) : undefined,
    });

    if (r.status === 401 && opts.retry401 !== false) {
      // Token expired — caller should call refreshToken via auth context
      throw new Error('unauthorized');
    }

    if (!r.ok) {
      const text = await r.text().catch(() => '');
      throw new Error(`api_error_${r.status}: ${text.slice(0, 200)}`);
    }

    const data = (await r.json()) as T;
    if (opts.cacheKey) await saveOffline(opts.cacheKey, data);
    return data;
  } catch (e: any) {
    // Offline fallback
    if (opts.cacheKey && (e?.message?.includes('Network request failed') || e?.message?.includes('Failed to fetch'))) {
      const cached = await readOffline<T>(opts.cacheKey);
      if (cached) return cached;
    }
    throw e;
  }
}

/* ----------------------------- typed APIs ------------------------------- */

export const api = {
  health:        () => request<{ ok: boolean }>('/api/health'),

  ai: {
    route: (query: string, ctx: { intents?: string[]; stl?: number[] } = {}) =>
      request<{ ok: boolean; message: string; module?: string }>('/api/ai/route', {
        method: 'POST',
        body: { query, ...ctx },
        cacheKey: `ai-${query.slice(0, 50)}`,
      }),
    quota: () => request<{ ok: boolean; data: { dailyUsed: number; dailyLimit: number; tier: string } }>('/api/ai/quota'),
  },

  user: {
    me: () => request<{ ok: boolean; data: { id: string; name: string; email: string; stl_level: number } }>('/api/users/me', {
      cacheKey: 'user-me',
    }),
  },

  modules: {
    list: () => request<{ ok: boolean; data: { code: string; label: string }[] }>('/api/ai/modules', {
      cacheKey: 'modules-list',
    }),
  },

  kb: {
    search: (query: string, topK = 3) =>
      request<{ ok: boolean; data: { matches: { docName: string; snippet: string; score: number }[] } }>('/api/kb/search', {
        method: 'POST',
        body: { query, topK },
      }),
  },

  notifications: {
    register: (expoPushToken: string) =>
      request<{ ok: boolean }>('/api/notifications/register', {
        method: 'POST',
        body: { expoPushToken, platform: 'mobile' },
      }),
  },
};

export default api;
