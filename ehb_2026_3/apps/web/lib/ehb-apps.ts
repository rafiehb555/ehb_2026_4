/**
 * EHB V1-001 live app map — the real running frontends (separate project at
 * D:\ehb_2026_4\EHB-V1-001\EHB-V1-001). The home page / sidebar / nav link
 * directly to these so clicking a department opens its running app.
 * Ports from START-NEW-FRONTENDS.bat / START-EHB-ALL.bat.
 */

export interface EhbApp {
  key: string;
  label: string;
  icon: string;
  url: string;
  note?: string;
  admin?: boolean;
}

export const EHB_APPS: EhbApp[] = [
  { key: 'gosellr', label: 'GoSellr', icon: '🛒', url: 'http://localhost:4002', note: 'Marketplace' },
  { key: 'pss', label: 'PSS', icon: '🛡️', url: 'http://localhost:4001', note: 'Identity' },
  { key: 'jps', label: 'JPS Jobs', icon: '💼', url: 'http://localhost:4006', note: 'Workforce' },
  { key: 'franchises', label: 'Franchises', icon: '🏢', url: 'http://localhost:4010', note: 'Network' },
  { key: 'main', label: 'EHB Main', icon: '🌐', url: 'http://localhost:4000', note: 'Main web' },
  { key: 'landing', label: 'Landing', icon: '🚀', url: 'http://localhost:3000', note: 'Public site' },
];

// Backoffice = Admin Panel
export const EHB_ADMIN: EhbApp = {
  key: 'admin',
  label: 'Admin Panel',
  icon: '🛠️',
  url: 'http://localhost:4011',
  note: 'Backoffice',
  admin: true,
};
