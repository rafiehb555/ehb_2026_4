import {
  createApi,
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react';
import type { RootState } from '../index';
import { logout } from '../auth.slice';

const rawBaseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_GOSELLR_API_URL ?? 'http://localhost:3002/api',
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.token;
    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    return headers;
  },
});

/**
 * Base query with 401 handling. When an authenticated request comes back
 * Unauthorized, the session is expired/invalid — clear it so (1) auth-gated
 * queries stop refetching (no request storm) and (2) route guards redirect to
 * /login. Guarded by isAuthenticated so login/callback 401s (wrong password,
 * pre-auth flows) are left untouched.
 */
const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const result = await rawBaseQuery(args, api, extraOptions);
  if (result.error?.status === 401) {
    const { auth } = api.getState() as RootState;
    if (auth.isAuthenticated) {
      api.dispatch(logout());
    }
  }
  return result;
};

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  tagTypes: [
    'Product', 'Auth', 'Seller', 'Rider', 'Cart', 'Order',
    'Wishlist', 'HomeStats', 'DeliveryRequest', 'AvailableRiders',
    'Notification', 'NotificationCount',
  ],
  endpoints: () => ({}),
});
