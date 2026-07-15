'use client';
import { Provider } from 'react-redux';
import { store } from './store/store';
import { Toaster } from '@/components/ui/toaster';
import { AuthHydrator } from '@/lib/auth-hydrator';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <AuthHydrator />
      {children}
      <Toaster />
    </Provider>
  );
}
