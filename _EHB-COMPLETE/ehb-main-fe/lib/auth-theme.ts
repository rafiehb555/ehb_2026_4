/**
 * Theme tokens for the SSO login / register screens.
 *
 * Two independent axes:
 *   1. authTheme(isLight)            — light vs dark surface/text/border tokens.
 *      The redirecting platform passes `?theme=light` (e.g. JPS, a light app) so
 *      the EHB login/register + the "Checking session" splash match where the
 *      user came from. No `theme` param (or `theme=dark`) keeps the EHB dark look.
 *   2. accentTheme(platform, isLight) — the BRAND accent, keyed on the redirecting
 *      platform (`?redirect=<platform>`). So when a user arrives from JPS (teal),
 *      the login accent (logo, button, links, focus ring) is teal — not EHB purple.
 *      Unknown / no platform falls back to the EHB purple accent.
 *
 * Semantic colors (red error / green success) stay constant; only `successText`
 * is darkened in light mode for readable contrast.
 */
export interface AuthTheme {
  page: string;
  surface: string;
  surfaceBorder: string;
  textPrimary: string;
  textSecondary: string;
  textSpan: string;
  textMuted: string;
  divider: string;
  iconFill: string;
  splashText: string;
  successText: string;  // green "account created" banner text
}

export function authTheme(isLight: boolean, platform?: string): AuthTheme {
  // Brand-tinted surfaces so the screen feels like the redirecting app in BOTH
  // modes: JPS = teal, everything else (incl. EHB default) = purple. The brand
  // colour lives in the backgrounds + the accent; text stays neutral slate for
  // readability (so a teal redirect never looks purple, and vice-versa).
  const brand: 'teal' | 'purple' = platform === 'jps' ? 'teal' : 'purple';

  if (isLight) {
    return {
      page: brand === 'teal' ? '#E7F4F1' : '#ECEAF6',   // soft mint / soft lavender
      surface: '#FFFFFF',
      surfaceBorder: 'rgba(20,22,45,0.16)',
      textPrimary: '#1A1B2E',
      textSecondary: '#54586F',
      textSpan: '#3A3D5C',
      textMuted: '#787C95',
      divider: 'rgba(20,22,45,0.12)',
      iconFill: '#2A2C42',
      splashText: '#54586F',
      successText: '#2E7D32',
    };
  }

  return {
    page:    brand === 'teal' ? '#0F1E1B' : '#161327',   // dark teal / dark purple
    surface: brand === 'teal' ? '#15241E' : '#1E1A30',
    surfaceBorder: 'rgba(255,255,255,0.08)',
    textPrimary: '#EEF1F6',
    textSecondary: '#8E93A3',
    textSpan: '#B0B4C2',
    textMuted: '#565A6B',
    divider: 'rgba(255,255,255,0.07)',
    iconFill: '#FFFFFF',
    splashText: '#9CA1AF',
    successText: '#4CAF50',
  };
}

export interface AccentTheme {
  gradient: string;          // logo mark fill
  solid: string;             // spinner, feature-pill dot
  button: string;            // primary submit button bg
  buttonText: string;        // text on the submit button
  ring: string;              // input focus border
  ringSoft: string;          // pill / "redirected from" banner border
  pillBg: string;            // pill / banner background tint
  text: string;              // accent links + banner text (contrast-adjusted per mode)
  rightPanel: string;        // desktop branded side panel gradient
  rightPanelBorder: string;  // branded side panel border
  glow1: string;             // decorative radial glow on the side panel
  glow2: string;
}

export function accentTheme(platform: string | undefined, isLight: boolean): AccentTheme {
  switch (platform) {
    // JPS — teal brand (matches ehb-jps-fe tailwind `primary` scale).
    case 'jps':
      return {
        gradient: 'linear-gradient(135deg, #2DD4BF 0%, #0D9488 100%)',
        solid: '#0D9488',
        button: '#0D9488',
        buttonText: '#FFFFFF',
        ring: 'rgba(13,148,136,0.55)',
        ringSoft: isLight ? 'rgba(13,148,136,0.30)' : 'rgba(13,148,136,0.22)',
        pillBg: isLight ? 'rgba(13,148,136,0.10)' : 'rgba(13,148,136,0.14)',
        text: isLight ? '#0F766E' : '#2DD4BF',
        rightPanel: isLight
          ? 'linear-gradient(135deg, #E6FAF6 0%, #D3F2EC 50%, #E9FBF7 100%)'
          : 'linear-gradient(135deg, #0B1F1C 0%, #0C2A26 50%, #0E3A33 100%)',
        rightPanelBorder: isLight ? 'rgba(13,148,136,0.22)' : 'rgba(13,148,136,0.18)',
        glow1: 'rgba(13,148,136,0.18)',
        glow2: 'rgba(45,212,191,0.14)',
      };
    // Default — EHB purple / lavender (unchanged original look).
    default:
      return {
        gradient: 'linear-gradient(135deg, #7C6EFF 0%, #B59BF5 100%)',
        solid: '#7C6EFF',
        button: '#C4B5FD',
        buttonText: '#160D30',
        ring: 'rgba(124,110,255,0.5)',
        ringSoft: isLight ? 'rgba(124,110,255,0.22)' : 'rgba(124,110,255,0.15)',
        pillBg: isLight ? 'rgba(124,110,255,0.10)' : 'rgba(124,110,255,0.08)',
        text: isLight ? '#6D5BD0' : '#B59BF5',
        rightPanel: isLight
          ? 'linear-gradient(135deg, #EDEFFA 0%, #E6E3F6 50%, #EFEAFA 100%)'
          : 'linear-gradient(135deg, #13141F 0%, #181030 50%, #1E1245 100%)',
        rightPanelBorder: isLight ? 'rgba(124,110,255,0.22)' : 'rgba(124,110,255,0.15)',
        glow1: 'rgba(124,110,255,0.20)',
        glow2: 'rgba(181,155,245,0.12)',
      };
  }
}
