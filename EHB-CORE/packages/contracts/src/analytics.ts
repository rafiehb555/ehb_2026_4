/** UAE — analytics contracts. Vol 2 §13, Vol 5 §2.9. Advisory only. */

export interface KpiValue {
  name: string;
  scope: string;
  value: number;
}

export interface Forecast {
  target: string;
  horizon: number;
  current: number;
  projected: number;
  method: string;
  advisory: true; // never auto-executes (Vol 2 §13)
}

export interface DashboardData {
  role: string;
  kpis: KpiValue[];
  generatedAt: string;
}
