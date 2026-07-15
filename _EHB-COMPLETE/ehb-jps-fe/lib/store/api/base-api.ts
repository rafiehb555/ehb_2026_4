import {
  createApi,
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react';
import type { RootState } from '../store';
import { clearCredentials } from '../auth.slice';
import { toast } from '@/components/ui/toaster';
import { currentTheme } from '@/lib/use-theme';

const rawBaseQuery = fetchBaseQuery({
  baseUrl: `${process.env.NEXT_PUBLIC_JPS_API_URL ?? 'http://localhost:3006'}`,
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.access_token
      ?? (typeof window !== 'undefined' ? sessionStorage.getItem('jps_token') : null);
    if (token) headers.set('Authorization', `Bearer ${token}`);
    return headers;
  },
});

// De-duplicate global error toasts/redirects: when several queries fail at once,
// act only ONCE per error type within a short window.
const TOAST_WINDOW_MS = 4000;
const lastShown: Record<string, number> = {};
function allowOnce(key: string): boolean {
  const now = Date.now();
  if (now - (lastShown[key] ?? 0) < TOAST_WINDOW_MS) return false;
  lastShown[key] = now;
  return true;
}

// Centralized auth/network error handling for every JPS API call:
//   401         -> verify token via /auth/me; if truly dead, clear creds + redirect to EHB login
//   403         -> forbidden (logged in, no permission): toast ONLY, never log out
//   FETCH_ERROR -> offline / network failure: toast
const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const result = await rawBaseQuery(args, api, extraOptions);

  if (result.error) {
    const status = result.error.status;
    if (status === 401) {
      // A single endpoint's 401 does NOT prove the token is dead - it can be a
      // broken/unimplemented endpoint. Verify with /auth/me; only clear creds +
      // redirect if that also rejects the token (token genuinely expired).
      const check = await rawBaseQuery('/auth/me', api, extraOptions);
      const tokenDead = check.error?.status === 401;
      if (tokenDead && allowOnce('401')) {
        api.dispatch(clearCredentials());
        if (typeof window !== 'undefined') {
          const ehbUrl = process.env.NEXT_PUBLIC_EHB_URL ?? 'http://localhost:4000';
          window.location.href = `${ehbUrl}/login?redirect=jps&theme=${currentTheme()}`;
        }
      }
    } else if (status === 403) {
      if (allowOnce('403')) {
        toast({
          title: 'Access denied',
          description: "You don't have permission to perform this action.",
          variant: 'destructive',
        });
      }
    } else if (status === 'FETCH_ERROR') {
      if (allowOnce('network')) {
        toast({
          title: 'Network error',
          description: 'Check your connection and try again.',
          variant: 'destructive',
        });
      }
    }
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: 'baseApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Profile'],
  endpoints: () => ({}),
});
