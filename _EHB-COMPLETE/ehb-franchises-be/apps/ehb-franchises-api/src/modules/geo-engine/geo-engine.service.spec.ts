import { GeoEngineService } from './geo-engine.service';

/**
 * GeoEngineService.countryFor resolves a point to an ISO2 country via the
 * optional offline reverse geocoder, falling back to DEFAULT_COUNTRY.
 */
describe('GeoEngineService.countryFor', () => {
  const makeConfig = (defaultCountry?: string) => ({
    get: (key: string, fb?: unknown) =>
      key === 'DEFAULT_COUNTRY' ? defaultCountry ?? fb : fb,
  });

  it('normalises the geocoder alpha-3 code to alpha-2 (OMN -> OM)', () => {
    const svc = new GeoEngineService({} as never, makeConfig('PK') as never);
    // The real country-reverse-geocoding package emits ISO alpha-3 codes.
    (svc as unknown as { geocoder: unknown }).geocoder = {
      get_country: () => ({ code: 'OMN', name: 'Oman' }),
    };
    expect(svc.countryFor({ lat: 19.8, lng: 55.95 })).toBe('OM');
  });

  it('falls back to DEFAULT_COUNTRY when the geocoder is unavailable', () => {
    const svc = new GeoEngineService({} as never, makeConfig('US') as never);
    (svc as unknown as { geocoder: unknown }).geocoder = null;
    expect(svc.countryFor({ lat: 0, lng: -30 })).toBe('US');
  });

  it('falls back to DEFAULT_COUNTRY when the geocoder cannot match the point', () => {
    const svc = new GeoEngineService({} as never, makeConfig('PK') as never);
    (svc as unknown as { geocoder: unknown }).geocoder = { get_country: () => null };
    expect(svc.countryFor({ lat: 0, lng: -30 })).toBe('PK');
  });

  it('defaults to PK when DEFAULT_COUNTRY is unset', () => {
    const svc = new GeoEngineService({} as never, makeConfig() as never);
    (svc as unknown as { geocoder: unknown }).geocoder = null;
    expect(svc.countryFor({ lat: 0, lng: -30 })).toBe('PK');
  });
});
