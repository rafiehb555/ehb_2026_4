'use client';

import { useEffect } from 'react';

// Root-level error boundary (renders its own html/body). Last safety net so a
// crash does not leave a blank screen. Only shown in production builds.
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('[EHB] Global error:', error);
  }, [error]);

  return (
    <html lang="en">
      <body style={{ margin: 0 }}>
        <div
          style={{
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 16,
            background: '#05060F',
            color: '#f1f1f1',
            fontFamily: 'Inter, system-ui, sans-serif',
            padding: 24,
            textAlign: 'center',
          }}
        >
          <div style={{ height: 56, width: 56, borderRadius: 16, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(239,68,68,0.12)', color: '#EF4444', fontSize: 28, fontWeight: 700 }}>!</div>
          <div>
            <h1 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>Something went wrong</h1>
            <p style={{ fontSize: 13, color: '#8890AA', maxWidth: 380, marginTop: 8 }}>An unexpected error occurred. Please try again.</p>
            {error.digest && <p style={{ fontSize: 11, color: '#5b5f74', marginTop: 4 }}>Error ID: {error.digest}</p>}
          </div>
          <div style={{ display: 'flex', gap: 12 }}>
            <button onClick={() => reset()} style={{ borderRadius: 12, padding: '10px 20px', fontSize: 14, fontWeight: 600, background: '#C4B5FD', color: '#160D30', border: 'none', cursor: 'pointer' }}>Try again</button>
            <button onClick={() => (window.location.href = '/')} style={{ borderRadius: 12, padding: '10px 20px', fontSize: 14, fontWeight: 600, background: 'transparent', color: '#C4B5FD', border: '1px solid rgba(124,110,255,0.4)', cursor: 'pointer' }}>Home</button>
          </div>
        </div>
      </body>
    </html>
  );
}
