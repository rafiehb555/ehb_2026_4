'use client';

/**
 * Last-resort error boundary. Renders only when the ROOT layout itself
 * throws — at that point the app's global CSS isn't applied, so this uses
 * inline styles and provides its own <html>/<body>.
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#f4f6fb',
          color: '#0b2545',
          fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
        }}
      >
        <div style={{ textAlign: 'center', padding: 24, maxWidth: 460 }}>
          <div
            style={{
              fontSize: 26,
              fontWeight: 800,
              letterSpacing: '-0.02em',
              marginBottom: 24,
            }}
          >
            gosellr
          </div>
          <h1 style={{ fontSize: 26, fontWeight: 800, margin: '0 0 8px' }}>
            Something went wrong
          </h1>
          <p style={{ color: '#5b6b82', margin: '0 0 24px', lineHeight: 1.5 }}>
            A critical error stopped GoSellr from loading. Please try again.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            style={{
              height: 44,
              padding: '0 20px',
              borderRadius: 999,
              border: 'none',
              background: '#1f6feb',
              color: '#fff',
              fontWeight: 600,
              fontSize: 14,
              cursor: 'pointer',
            }}
          >
            Try again
          </button>
          {error?.digest && (
            <p style={{ marginTop: 24, fontSize: 12, color: '#8a98ac' }}>
              Error reference: {error.digest}
            </p>
          )}
        </div>
      </body>
    </html>
  );
}
