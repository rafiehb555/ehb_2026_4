'use client';

import { useEffect } from 'react';
import { useAppDispatch } from '@/lib/store/hooks';
import { setUser, loadPersistedUser } from '@/lib/store/auth.slice';

// Rehydrates the persisted user into the store after mount. Keeping this out of
// initialState ensures SSR and the first client render are identical (user =
// null), avoiding the "Text content does not match" hydration error.
export function AuthHydrator() {
  const dispatch = useAppDispatch();
  useEffect(() => {
    const user = loadPersistedUser();
    if (user) dispatch(setUser(user));
  }, [dispatch]);
  return null;
}
