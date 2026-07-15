import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthUser {
  id: string;
  ehb_user_id: string;
  email: string;
  full_name: string;
}

interface AuthState {
  user: AuthUser | null;
  access_token: string | null;
}

// Read the persisted user from sessionStorage (client only). Used by
// AuthHydrator AFTER mount — NOT in initialState — so the server render and the
// first client render match (both null) and React does not throw a hydration
// mismatch. The token stays in initialState (it renders no text, so it is safe).
export function loadPersistedUser(): AuthUser | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = sessionStorage.getItem('jps_user');
    return raw ? (JSON.parse(raw) as AuthUser) : null;
  } catch {
    return null;
  }
}

const initialState: AuthState = {
  user: null,
  access_token:
    typeof window !== 'undefined' ? sessionStorage.getItem('jps_token') ?? null : null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials(state, action: PayloadAction<{ user: AuthUser; access_token: string }>) {
      state.user = action.payload.user;
      state.access_token = action.payload.access_token;
      if (typeof window !== 'undefined') {
        sessionStorage.setItem('jps_token', action.payload.access_token);
        sessionStorage.setItem('jps_user', JSON.stringify(action.payload.user));
      }
    },
    setUser(state, action: PayloadAction<AuthUser | null>) {
      state.user = action.payload;
    },
    clearCredentials(state) {
      state.user = null;
      state.access_token = null;
      if (typeof window !== 'undefined') {
        sessionStorage.removeItem('jps_token');
        sessionStorage.removeItem('jps_user');
      }
    },
  },
});

export const { setCredentials, setUser, clearCredentials } = authSlice.actions;
export default authSlice.reducer;
