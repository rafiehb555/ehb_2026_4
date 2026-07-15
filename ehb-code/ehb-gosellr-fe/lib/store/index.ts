import { configureStore, combineReducers, type Action } from '@reduxjs/toolkit';
import { baseApi } from './api/base-api';
import authReducer, { logout, setCredentials } from './auth.slice';

const combinedReducer = combineReducers({
  auth: authReducer,
  [baseApi.reducerPath]: baseApi.reducer,
});

/**
 * Root reducer that wipes the RTK Query cache whenever the session changes —
 * on logout AND on a new login (setCredentials). Without this, cached data
 * (cart, orders, etc.) from the previous account survives, so the next account
 * that logs in sees the previous user's data. Resetting the `api` slice to
 * undefined re-initialises it with an empty cache. The action still flows
 * through to the auth reducer below, so login/logout behave normally.
 */
const rootReducer = (
  state: ReturnType<typeof combinedReducer> | undefined,
  action: Action,
): ReturnType<typeof combinedReducer> => {
  if ((action.type === logout.type || action.type === setCredentials.type) && state) {
    return combinedReducer(
      { ...state, [baseApi.reducerPath]: undefined as never },
      action,
    );
  }
  return combinedReducer(state, action);
};

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(baseApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
