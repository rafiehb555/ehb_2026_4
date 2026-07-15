'use client';

import { useEffect, useState } from 'react';

// Shown when the browser goes offline during a session. In normal flow (not
// fixed) so it takes its own space at the top. Starts "online" (false) so the
// server and first client render match (hydration-safe).
export function OfflineBanner() {
  const [offline, setOffline] = useState(false);

  useEffect(() => {
    const update = () => setOffline(!navigator.onLine);
    update();
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    return () => {
      window.removeEventListener('online', update);
      window.removeEventListener('offline', update);
    };
  }, []);

  if (!offline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        width: '100%',
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        background: '#EF4444',
        color: '#fff',
        fontSize: 13,
        fontWeight: 500,
        padding: '8px 16px',
        textAlign: 'center',
        fontFamily: 'Inter, system-ui, sans-serif',
      }}
    >
      You are offline. Some features may not work until your connection returns.
    </div>
  );
}
