/**
 * EHB Home Page (2026-07-03).
 * Keeps the OLD React chrome (PublicNav top bar + HomeSidebar) via AppShell, and
 * renders the NEW EHB-HOME.html design as the MAIN CONTENT — embedded chrome-less
 * (public/EHB-HOME.html?embed=1 hides its own top bar + sidebar). Per founder:
 * old top bar + sidebar stay, only the home content design becomes the new design.
 */

export const metadata = { title: 'EHB Home' };

export default function HomePage() {
  return (
    <iframe
      src="/EHB-HOME.html?embed=1"
      title="EHB Home"
      style={{
        width: '100%',
        height: 'calc(100vh - 64px)',
        border: 'none',
        display: 'block',
        background: '#0C0E1A',
      }}
    />
  );
}
