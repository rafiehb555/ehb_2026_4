'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function NotFound() {
  const router = useRouter();

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 14,
        background: '#05060F',
        color: '#f1f1f1',
        fontFamily: 'Inter, system-ui, sans-serif',
        padding: 24,
        textAlign: 'center',
      }}
    >
      <p style={{ fontSize: 56, fontWeight: 800, margin: 0, color: '#C4B5FD' }}>404</p>
      <h1 style={{ fontSize: 20, fontWeight: 700, margin: 0 }}>Page not found</h1>
      <p style={{ fontSize: 13, color: '#8890AA', maxWidth: 360 }}>The page you are looking for does not exist or may have been moved.</p>
      <div style={{ display: 'flex', gap: 12, marginTop: 6 }}>
        <Link href="/" style={{ borderRadius: 12, padding: '10px 20px', fontSize: 14, fontWeight: 600, background: '#C4B5FD', color: '#160D30', textDecoration: 'none' }}>Go home</Link>
        <button onClick={() => router.back()} style={{ borderRadius: 12, padding: '10px 20px', fontSize: 14, fontWeight: 600, background: 'transparent', color: '#C4B5FD', border: '1px solid rgba(124,110,255,0.4)', cursor: 'pointer' }}>Go back</button>
      </div>
    </div>
  );
}
