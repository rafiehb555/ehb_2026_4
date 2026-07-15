// ─── ehb-franchises pure geo + helper utilities ───────────────────────────────
// No business logic, no DB access — just deterministic, unit-testable helpers.
// Imported across modules via the @ehb-franchises/utils path alias.

import * as bcrypt from 'bcrypt';
import type { GeoPoint, LatLng, FranchiseLevel } from '@ehb-franchises/types';

const EARTH_RADIUS_KM = 6371;

const toRad = (deg: number): number => (deg * Math.PI) / 180;

/**
 * Great-circle (haversine) distance between two lat/lng points, in kilometres.
 * This is the core primitive behind the 10 KM radius rule.
 */
export function haversineKm(a: LatLng, b: LatLng): number {
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);

  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;

  return 2 * EARTH_RADIUS_KM * Math.asin(Math.sqrt(h));
}

/** True when point `b` lies within `radiusKm` of point `a`. */
export function isWithinRadius(a: LatLng, b: LatLng, radiusKm: number): boolean {
  return haversineKm(a, b) <= radiusKm;
}

/** Convert a plain lat/lng to a GeoJSON Point (coordinates = [lng, lat]). */
export function toGeoPoint(p: LatLng): GeoPoint {
  return { type: 'Point', coordinates: [p.lng, p.lat] };
}

/** Convert a GeoJSON Point back to a plain lat/lng. */
export function fromGeoPoint(g: GeoPoint): LatLng {
  return { lat: g.coordinates[1], lng: g.coordinates[0] };
}

/** Centroid (mean lat/lng) of a set of points — used when balancing/splitting. */
export function centroid(points: LatLng[]): LatLng {
  if (points.length === 0) throw new Error('centroid: no points provided');
  const sum = points.reduce(
    (acc, p) => ({ lat: acc.lat + p.lat, lng: acc.lng + p.lng }),
    { lat: 0, lng: 0 },
  );
  return { lat: sum.lat / points.length, lng: sum.lng / points.length };
}

/**
 * Snap a free-form lat/lng to a coarse geo-cluster key.
 * Region keys group nearby franchises so the hierarchy rules
 * (>10 Subs → Corporate, >5 Corporates → Master) operate on a stable bucket.
 * Default precision 1 ≈ ~11 km cells; tune via `precision`.
 */
export function geoClusterKey(p: LatLng, precision = 1): string {
  const lat = p.lat.toFixed(precision);
  const lng = p.lng.toFixed(precision);
  return `geo:${lat},${lng}`;
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function comparePassword(plain: string, hashed: string): Promise<boolean> {
  return bcrypt.compare(plain, hashed);
}

// ─── Region label resolution + code/display_name builders ────────────────────
// Pure helpers — naming.service consumes these and pairs them with a Mongo
// counter to mint atomic sequence numbers per (level, region) pair.

/**
 * Pakistan starter map. Geo-cluster key (default precision 1) -> short label.
 * Add a row here to give a new region a friendly code prefix; the fallback
 * `sanitizeGeoKeyForLabel()` handles everything else deterministically so
 * nothing ever blocks waiting on this map to grow.
 */
export const REGION_LABELS: Readonly<Record<string, string>> = Object.freeze({
  'geo:33.7,73.0': 'ISB', // Islamabad
  'geo:31.5,74.4': 'LHR', // Lahore
  'geo:24.9,67.0': 'KHI', // Karachi
  'geo:31.4,73.1': 'FSD', // Faisalabad
  'geo:25.4,68.4': 'HYD', // Hyderabad
  'geo:33.6,73.0': 'RWP', // Rawalpindi (close to Islamabad in geo-cluster terms)
});

/** Turn a sanitized geo-key into a deterministic letters-and-digits label. */
function sanitizeGeoKeyForLabel(regionKey: string): string {
  // 'geo:31.5,74.4' -> 'G315-744'  (drop minus signs, keep digits)
  return (
    'G' +
    regionKey
      .replace(/^geo:/, '')
      .replace(/[^\d,]/g, '')
      .replace(',', '-')
  );
}

/**
 * Region key (e.g. 'geo:31.5,74.4') -> human-readable label (e.g. 'LHR').
 * Falls back to a sanitized form when the region is not in REGION_LABELS.
 */
export function getRegionLabel(regionKey: string): string {
  return REGION_LABELS[regionKey] ?? sanitizeGeoKeyForLabel(regionKey);
}

export type FranchiseLevelPrefix = 'SUB' | 'COR' | 'MAS' | 'CNT';

const LEVEL_PREFIX: Record<FranchiseLevel, FranchiseLevelPrefix> = {
  sub: 'SUB',
  corporate: 'COR',
  master: 'MAS',
  country: 'CNT',
};

/**
 * Build the immutable franchise code:  <PREFIX>-<REGION>-<NNN>
 * Examples: SUB-LHR-001, COR-LHR-001, MAS-LHR-001, CNT-PK-001.
 * `sequence` comes from an atomic counter so two parallel creations
 * never collide. For a Country franchise the region label is the ISO2
 * country code (e.g. CNT-PK-001).
 */
export function buildFranchiseCode(
  level: FranchiseLevel,
  regionLabel: string,
  sequence: number,
): string {
  const seq = String(sequence).padStart(3, '0');
  return `${LEVEL_PREFIX[level]}-${regionLabel}-${seq}`;
}

/**
 * Build the default display_name. Owner can later change this via the
 * rename endpoint — `code` is the immutable handle, this is just a starter.
 */
export function buildDefaultDisplayName(
  level: FranchiseLevel,
  regionLabel: string,
  sequence: number,
): string {
  const seq = String(sequence).padStart(3, '0');
  if (level === 'country') {
    // Country region label is the ISO2 code — show the name alongside it.
    return `Country Franchise · ${countryName(regionLabel)} (${regionLabel}) · #${seq}`;
  }
  const label = { sub: 'Sub', corporate: 'Corporate', master: 'Master', country: 'Country' }[level];
  return `${label} Franchise · ${regionLabel} · #${seq}`;
}


// ─── ISO 3166-1 alpha-3 -> alpha-2 (reverse-geocoders often emit alpha-3) ─────
export const ISO3_TO_ISO2: Readonly<Record<string, string>> = Object.freeze({ ABW: 'AW', AFG: 'AF', AGO: 'AO', AIA: 'AI', ALA: 'AX', ALB: 'AL', AND: 'AD', ARE: 'AE', ARG: 'AR', ARM: 'AM', ASM: 'AS', ATA: 'AQ', ATF: 'TF', ATG: 'AG', AUS: 'AU', AUT: 'AT', AZE: 'AZ', BDI: 'BI', BEL: 'BE', BEN: 'BJ', BES: 'BQ', BFA: 'BF', BGD: 'BD', BGR: 'BG', BHR: 'BH', BHS: 'BS', BIH: 'BA', BLM: 'BL', BLR: 'BY', BLZ: 'BZ', BMU: 'BM', BOL: 'BO', BRA: 'BR', BRB: 'BB', BRN: 'BN', BTN: 'BT', BVT: 'BV', BWA: 'BW', CAF: 'CF', CAN: 'CA', CCK: 'CC', CHE: 'CH', CHL: 'CL', CHN: 'CN', CIV: 'CI', CMR: 'CM', COD: 'CD', COG: 'CG', COK: 'CK', COL: 'CO', COM: 'KM', CPV: 'CV', CRI: 'CR', CUB: 'CU', CUW: 'CW', CXR: 'CX', CYM: 'KY', CYP: 'CY', CZE: 'CZ', DEU: 'DE', DJI: 'DJ', DMA: 'DM', DNK: 'DK', DOM: 'DO', DZA: 'DZ', ECU: 'EC', EGY: 'EG', ERI: 'ER', ESH: 'EH', ESP: 'ES', EST: 'EE', ETH: 'ET', FIN: 'FI', FJI: 'FJ', FLK: 'FK', FRA: 'FR', FRO: 'FO', FSM: 'FM', GAB: 'GA', GBR: 'GB', GEO: 'GE', GGY: 'GG', GHA: 'GH', GIB: 'GI', GIN: 'GN', GLP: 'GP', GMB: 'GM', GNB: 'GW', GNQ: 'GQ', GRC: 'GR', GRD: 'GD', GRL: 'GL', GTM: 'GT', GUF: 'GF', GUM: 'GU', GUY: 'GY', HKG: 'HK', HMD: 'HM', HND: 'HN', HRV: 'HR', HTI: 'HT', HUN: 'HU', IDN: 'ID', IMN: 'IM', IND: 'IN', IOT: 'IO', IRL: 'IE', IRN: 'IR', IRQ: 'IQ', ISL: 'IS', ISR: 'IL', ITA: 'IT', JAM: 'JM', JEY: 'JE', JOR: 'JO', JPN: 'JP', KAZ: 'KZ', KEN: 'KE', KGZ: 'KG', KHM: 'KH', KIR: 'KI', KNA: 'KN', KOR: 'KR', KWT: 'KW', LAO: 'LA', LBN: 'LB', LBR: 'LR', LBY: 'LY', LCA: 'LC', LIE: 'LI', LKA: 'LK', LSO: 'LS', LTU: 'LT', LUX: 'LU', LVA: 'LV', MAC: 'MO', MAF: 'MF', MAR: 'MA', MCO: 'MC', MDA: 'MD', MDG: 'MG', MDV: 'MV', MEX: 'MX', MHL: 'MH', MKD: 'MK', MLI: 'ML', MLT: 'MT', MMR: 'MM', MNE: 'ME', MNG: 'MN', MNP: 'MP', MOZ: 'MZ', MRT: 'MR', MSR: 'MS', MTQ: 'MQ', MUS: 'MU', MWI: 'MW', MYS: 'MY', MYT: 'YT', NAM: 'NA', NCL: 'NC', NER: 'NE', NFK: 'NF', NGA: 'NG', NIC: 'NI', NIU: 'NU', NLD: 'NL', NOR: 'NO', NPL: 'NP', NRU: 'NR', NZL: 'NZ', OMN: 'OM', PAK: 'PK', PAN: 'PA', PCN: 'PN', PER: 'PE', PHL: 'PH', PLW: 'PW', PNG: 'PG', POL: 'PL', PRI: 'PR', PRK: 'KP', PRT: 'PT', PRY: 'PY', PSE: 'PS', PYF: 'PF', QAT: 'QA', REU: 'RE', ROU: 'RO', RUS: 'RU', RWA: 'RW', SAU: 'SA', SDN: 'SD', SEN: 'SN', SGP: 'SG', SGS: 'GS', SHN: 'SH', SJM: 'SJ', SLB: 'SB', SLE: 'SL', SLV: 'SV', SMR: 'SM', SOM: 'SO', SPM: 'PM', SRB: 'RS', SSD: 'SS', STP: 'ST', SUR: 'SR', SVK: 'SK', SVN: 'SI', SWE: 'SE', SWZ: 'SZ', SXM: 'SX', SYC: 'SC', SYR: 'SY', TCA: 'TC', TCD: 'TD', TGO: 'TG', THA: 'TH', TJK: 'TJ', TKL: 'TK', TKM: 'TM', TLS: 'TL', TON: 'TO', TTO: 'TT', TUN: 'TN', TUR: 'TR', TUV: 'TV', TWN: 'TW', TZA: 'TZ', UGA: 'UG', UKR: 'UA', UMI: 'UM', URY: 'UY', USA: 'US', UZB: 'UZ', VAT: 'VA', VCT: 'VC', VEN: 'VE', VGB: 'VG', VIR: 'VI', VNM: 'VN', VUT: 'VU', WLF: 'WF', WSM: 'WS', YEM: 'YE', ZAF: 'ZA', ZMB: 'ZM', ZWE: 'ZW' });

/**
 * Normalise a country code to ISO 3166-1 alpha-2 (e.g. "OMN" -> "OM", "pk" -> "PK").
 * Accepts alpha-2 (returned as-is, upper-cased) or alpha-3. Returns null if unknown.
 */
export function alpha3ToAlpha2(code: string): string | null {
  const up = (code ?? '').toUpperCase().trim();
  if (/^[A-Z]{2}$/.test(up)) return up;
  return ISO3_TO_ISO2[up] ?? null;
}

/**
 * Human-readable English country name for an ISO 3166-1 alpha-2 code
 * (e.g. "PK" -> "Pakistan", "OM" -> "Oman"). Uses Intl.DisplayNames (built into
 * Node + browsers); falls back to the code itself if it can't be resolved.
 */
export function countryName(iso2: string): string {
  const code = (iso2 ?? '').toUpperCase().trim();
  if (!/^[A-Z]{2}$/.test(code)) return iso2;
  try {
    const name = new Intl.DisplayNames(['en'], { type: 'region' }).of(code);
    return name && name !== code && !/^Unknown/i.test(name) ? name : code;
  } catch {
    return code;
  }
}
