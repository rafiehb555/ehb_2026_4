import { NamingService } from './naming.service';

/**
 * NamingService mints (code, display_name) and bumps an atomic per-(level,region)
 * counter. Country franchises are keyed by the ISO2 country code, not a geo cell.
 */
describe('NamingService', () => {
  let upsert: jest.Mock;
  let service: NamingService;

  beforeEach(() => {
    upsert = jest.fn().mockResolvedValue({ seq: 1 });
    const prisma = { counter: { upsert: (...a: unknown[]) => upsert(...a) } };
    service = new NamingService(prisma as never);
  });

  it('mints a Country code keyed by ISO2 (CNT-PK-001) and counter id country:PK', async () => {
    const out = await service.allocate({
      level: 'country',
      point: { lat: 31.52, lng: 74.36 },
      regionKey: 'pk', // lower-case on purpose — should be upper-cased
    });

    expect(out.code).toBe('CNT-PK-001');
    expect(out.region_label).toBe('PK');
    expect(upsert).toHaveBeenCalledWith(
      expect.objectContaining({ where: { id: 'country:PK' } }),
    );
  });

  it('mints a Sub code from the geo-cluster region label (SUB-LHR-001)', async () => {
    const out = await service.allocate({
      level: 'sub',
      point: { lat: 31.5, lng: 74.4 },
      regionKey: 'geo:31.5,74.4', // maps to LHR in REGION_LABELS
    });

    expect(out.code).toBe('SUB-LHR-001');
    expect(out.region_label).toBe('LHR');
    expect(upsert).toHaveBeenCalledWith(
      expect.objectContaining({ where: { id: 'sub:LHR' } }),
    );
  });
});
