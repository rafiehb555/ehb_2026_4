import {
  haversineKm,
  isWithinRadius,
  toGeoPoint,
  fromGeoPoint,
  centroid,
  geoClusterKey,
  buildFranchiseCode,
  buildDefaultDisplayName,
  alpha3ToAlpha2,
  countryName,
} from './index';
import type { LatLng } from '@ehb-franchises/types';

describe('franchises-utils', () => {
  // ── Lahore & Karachi: well-known ground truth ~1180 km apart ─────────────
  const LAHORE: LatLng = { lat: 31.5204, lng: 74.3587 };
  const KARACHI: LatLng = { lat: 24.8607, lng: 67.0011 };
  // Two points within 10 km of Lahore for radius tests.
  const NEAR_LAHORE_5KM: LatLng = { lat: 31.5654, lng: 74.3587 }; // ~5 km N
  const NEAR_LAHORE_50KM: LatLng = { lat: 31.97, lng: 74.36 };    // ~50 km N

  describe('haversineKm', () => {
    it('returns 0 for the same point', () => {
      expect(haversineKm(LAHORE, LAHORE)).toBe(0);
    });

    it('matches the Lahore-Karachi great-circle distance within 1%', () => {
      const d = haversineKm(LAHORE, KARACHI);
      expect(d).toBeGreaterThan(1170);
      expect(d).toBeLessThan(1190);
    });

    it('is symmetric', () => {
      expect(haversineKm(LAHORE, KARACHI)).toBeCloseTo(haversineKm(KARACHI, LAHORE), 5);
    });
  });

  describe('isWithinRadius — Sub franchise 10 km rule', () => {
    it('returns true for a point ~5 km from the centre', () => {
      expect(isWithinRadius(LAHORE, NEAR_LAHORE_5KM, 10)).toBe(true);
    });

    it('returns false for a point ~50 km away (outside 10 km Sub coverage)', () => {
      expect(isWithinRadius(LAHORE, NEAR_LAHORE_50KM, 10)).toBe(false);
    });

    it('treats the boundary point inclusively', () => {
      // Distance ~5 km should obviously be within both 10 km and 5.1 km radii.
      expect(isWithinRadius(LAHORE, NEAR_LAHORE_5KM, 5.1)).toBe(true);
    });
  });

  describe('GeoJSON conversions', () => {
    it('round-trips lat/lng through GeoJSON Point', () => {
      const point = toGeoPoint(LAHORE);
      expect(point.type).toBe('Point');
      expect(point.coordinates).toEqual([LAHORE.lng, LAHORE.lat]);
      const back = fromGeoPoint(point);
      expect(back.lat).toBeCloseTo(LAHORE.lat);
      expect(back.lng).toBeCloseTo(LAHORE.lng);
    });
  });

  describe('centroid', () => {
    it('returns the mean of a set of points', () => {
      const c = centroid([
        { lat: 0, lng: 0 },
        { lat: 10, lng: 20 },
        { lat: 20, lng: 40 },
      ]);
      expect(c).toEqual({ lat: 10, lng: 20 });
    });

    it('throws on empty input — caller bug', () => {
      expect(() => centroid([])).toThrow();
    });
  });

  describe('geoClusterKey — region key for hierarchy rules', () => {
    it('produces stable keys at default precision (~11 km bucket)', () => {
      const a = geoClusterKey({ lat: 31.5204, lng: 74.3587 });
      const b = geoClusterKey({ lat: 31.5454, lng: 74.3787 });
      expect(a).toBe(b); // both round to 31.5, 74.4
    });

    it('separates points in different clusters', () => {
      expect(geoClusterKey(LAHORE)).not.toBe(geoClusterKey(KARACHI));
    });
  });

  describe('franchise code + display-name builders', () => {
    it('builds codes per level with the right prefix', () => {
      expect(buildFranchiseCode('sub', 'LHR', 1)).toBe('SUB-LHR-001');
      expect(buildFranchiseCode('corporate', 'LHR', 2)).toBe('COR-LHR-002');
      expect(buildFranchiseCode('master', 'LHR', 3)).toBe('MAS-LHR-003');
    });

    it('builds a Country code keyed by ISO2 country', () => {
      expect(buildFranchiseCode('country', 'PK', 1)).toBe('CNT-PK-001');
      expect(buildFranchiseCode('country', 'PK', 42)).toBe('CNT-PK-042');
    });

    it('builds human display names including the Country tier', () => {
      expect(buildDefaultDisplayName('sub', 'LHR', 1)).toContain('Sub Franchise');
      expect(buildDefaultDisplayName('country', 'PK', 1)).toBe('Country Franchise \u00b7 Pakistan (PK) \u00b7 #001');
    });
  });


  describe('alpha3ToAlpha2 — reverse-geocoder code normalisation', () => {
    it('maps ISO alpha-3 to alpha-2 (the geocoder emits alpha-3)', () => {
      expect(alpha3ToAlpha2('OMN')).toBe('OM');
      expect(alpha3ToAlpha2('PAK')).toBe('PK');
      expect(alpha3ToAlpha2('ARE')).toBe('AE');
    });
    it('passes through alpha-2 (upper-cased) and rejects unknowns', () => {
      expect(alpha3ToAlpha2('pk')).toBe('PK');
      expect(alpha3ToAlpha2('OM')).toBe('OM');
      expect(alpha3ToAlpha2('ZZZ')).toBeNull();
      expect(alpha3ToAlpha2('')).toBeNull();
    });
  });


  describe('countryName — ISO2 -> English name', () => {
    it('resolves common countries', () => {
      expect(countryName('PK')).toBe('Pakistan');
      expect(countryName('OM')).toBe('Oman');
      expect(countryName('om')).toBe('Oman');
    });
    it('falls back to the code for invalid input', () => {
      expect(countryName('ZZ')).toBe('ZZ');
      expect(countryName('X')).toBe('X');
    });
  });

});
