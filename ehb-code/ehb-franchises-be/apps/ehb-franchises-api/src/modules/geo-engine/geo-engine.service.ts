import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { FranchiseService } from '../franchise/franchise.service';
import { FranchiseDocument } from '../franchise/franchise.schema';
import { haversineKm, geoClusterKey, fromGeoPoint, alpha3ToAlpha2 } from '@ehb-franchises/utils';
import type { GeoPoint, LatLng } from '@ehb-franchises/types';

/**
 * GeoEngineService — radius math, geo-cluster region keys, nearest-franchise
 * matching. Pure geography: it never creates or mutates franchises (that is the
 * allocation engine's job). All distance work delegates to the haversine
 * helpers in franchises-utils (the 2dsphere index has been replaced by
 * app-side filtering pending PostGIS).
 */
/** Minimal shape of the optional offline reverse-geocoder. */
interface ReverseGeocoder {
  get_country(lat: number, lng: number): { code?: string; name?: string } | null;
}

@Injectable()
export class GeoEngineService {
  private readonly logger = new Logger(GeoEngineService.name);
  private readonly defaultCountry: string;
  /** Lazily-loaded offline reverse geocoder; null once we know it's unavailable. */
  private geocoder: ReverseGeocoder | null | undefined = undefined;

  constructor(
    private readonly franchiseService: FranchiseService,
    private readonly config: ConfigService,
  ) {
    this.defaultCountry = (this.config.get<string>('DEFAULT_COUNTRY') ?? 'PK').toUpperCase();
  }

  /** Stable geo-cluster region key for a point (approved Phase 0: region = geo-cluster). */
  regionKeyFor(point: LatLng): string {
    return geoClusterKey(point);
  }

  /**
   * Resolve a point to an ISO 3166-1 alpha-2 country code (e.g. "PK").
   * Uses the optional country-reverse-geocoding package (offline polygons).
   * Falls back to DEFAULT_COUNTRY when the package is absent or the point can't
   * be matched (ocean / borders), so allocation never fails on geocoding.
   */
  countryFor(point: LatLng): string {
    const gc = this.loadGeocoder();
    if (gc) {
      try {
        const res = gc.get_country(point.lat, point.lng);
        // The geocoder emits ISO alpha-3 (e.g. "OMN"); normalise to alpha-2 ("OM").
        const iso2 = res?.code ? alpha3ToAlpha2(res.code) : null;
        if (iso2) return iso2;
      } catch (err) {
        this.logger.warn(`countryFor reverse-geocode failed: ${String(err)}`);
      }
    }
    return this.defaultCountry;
  }

  /** Load (and cache) the optional reverse geocoder. Soft-fails to null. */
  private loadGeocoder(): ReverseGeocoder | null {
    if (this.geocoder !== undefined) return this.geocoder;
    try {
      // Optional dependency - dynamically required so the build/runtime works
      // even when it isn't installed (we then fall back to DEFAULT_COUNTRY).
      // eslint-disable-next-line @typescript-eslint/no-var-requires
      const mod = require('country-reverse-geocoding');
      this.geocoder = mod.country_reverse_geocoding() as ReverseGeocoder;
      this.logger.log('Reverse geocoder loaded (country-reverse-geocoding)');
    } catch {
      this.logger.warn(
        `country-reverse-geocoding not installed - countryFor() uses DEFAULT_COUNTRY=${this.defaultCountry}`,
      );
      this.geocoder = null;
    }
    return this.geocoder;
  }

  /**
   * Nearest Sub franchise whose CENTRE is within `radiusKm` of the point.
   * Uses the nearest-Sub query, then re-checks the precise haversine distance
   * against the franchise's own radius_km.
   */
  async findCoveringSubFranchise(
    point: LatLng,
    radiusKm: number,
  ): Promise<{ franchise: FranchiseDocument; distanceKm: number } | null> {
    const candidate = await this.franchiseService.findNearestSub(
      point.lng,
      point.lat,
      radiusKm,
    );
    if (!candidate) return null;

    const distanceKm = haversineKm(point, fromGeoPoint(candidate.center as unknown as GeoPoint));
    if (distanceKm > candidate.radius_km) return null;

    return { franchise: candidate, distanceKm };
  }

  /** Distance in km from a point to a franchise centre. */
  distanceToFranchise(point: LatLng, franchise: FranchiseDocument): number {
    return haversineKm(point, fromGeoPoint(franchise.center as unknown as GeoPoint));
  }

  /**
   * ALL Sub franchises whose territory covers the point. Used when parallel
   * Subs share a centre (organisational siblings in the same territory). The
   * caller picks one with available capacity, or creates a new parallel only
   * if every existing one is full.
   *
   * Sorted by `created_at` ASC so the oldest Sub — the "territory anchor" —
   * comes first. New parallels inherit that anchor's centre and radius.
   */
  async findAllCoveringSubs(
    point: LatLng,
    maxRadiusKm: number,
  ): Promise<FranchiseDocument[]> {
    const candidates = await this.franchiseService.findSubsWithinKm(
      point.lng,
      point.lat,
      maxRadiusKm,
    );
    const covering = candidates.filter((f) => {
      const d = haversineKm(point, fromGeoPoint(f.center as unknown as GeoPoint));
      return d <= f.radius_km;
    });
    covering.sort((a, b) => a.created_at.getTime() - b.created_at.getTime());
    return covering;
  }
}
