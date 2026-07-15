/**
 * EHB Home Page — now serves the new EHB-HOME.html design (2026-07-03).
 * Old React home sections replaced per founder request; the previous version is
 * preserved in the ehb-home copy + backup. The root route ("/") is marked bare in
 * AppShell so the new design provides its own top bar + sidebar (no double chrome).
 * New/real data is developed inside public/EHB-HOME.html.
 */

export const metadata = { title: 'EHB Home' };

export default function HomePage() {
  return (
    <iframe
      src="/EHB-HOME.html"
      title="EHB Home"
      style={{ position: 'fixed', inset: 0, width: '100vw', height: '100vh', border: 'none', display: 'block' }}
    />
  );
}
