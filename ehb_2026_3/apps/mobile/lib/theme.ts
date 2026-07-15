/**
 * Shared theme tokens — Mobile v2.
 *
 * Used by Home / Chat / Modules / Profile screens + bottom nav.
 * Mirror of apps/web/lib/dmo/theme.ts (subset).
 */
export const COLORS = {
  bg:        '#0C0E1A',
  card:      '#13162A',
  cardSoft:  '#1A1D33',
  border:    'rgba(255,255,255,0.08)',
  gold:      '#F0B90B',
  goldDark:  '#BA7517',
  goldText:  '#412402',
  text:      '#E8EAF4',
  textDim:   '#C8CADD',
  muted:     '#8E92A8',
  green:     '#5DCAA5',
  purple:    '#7F77DD',
  red:       '#F09595',
  amber:     '#F0A030',
};

export const MODULES = [
  { code: 'WMS', label: 'Health',    color: '#A32D2D', icon: '🩺', route: '/wms' },
  { code: 'OLS', label: 'Lawyer',    color: '#534AB7', icon: '⚖️', route: '/ols' },
  { code: 'HPS', label: 'Tutor',     color: '#1D9E75', icon: '📚', route: '/hps' },
  { code: 'JPS', label: 'Resume',    color: '#185FA5', icon: '💼', route: '/jps' },
  { code: 'GSM', label: 'Business',  color: '#F0B90B', icon: '📈', route: '/gsm' },
  { code: 'FRX', label: 'Franchise', color: '#C44D8B', icon: '🏪', route: '/frx' },
];

export const TABS = [
  { key: 'home',    label: 'Home',    icon: '🏠' },
  { key: 'chat',    label: 'Chat',    icon: '💬' },
  { key: 'modules', label: 'Modules', icon: '🧩' },
  { key: 'profile', label: 'Profile', icon: '👤' },
] as const;

export type TabKey = typeof TABS[number]['key'];
