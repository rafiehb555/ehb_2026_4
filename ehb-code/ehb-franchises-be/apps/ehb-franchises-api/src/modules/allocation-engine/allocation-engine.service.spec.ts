import { AllocationEngineService } from './allocation-engine.service';

/**
 * AllocationEngineService (Prisma era). Covers:
 *   - new territory  -> mints Country (root) -> Corporate -> Master -> Sub
 *   - covering Sub has room -> just links the store
 *   - compliance refusal -> blocks the new territory
 *   - all covering Subs full -> mints a parallel Sub (inherits country_code)
 */
describe('AllocationEngineService', () => {
  let findFirst: jest.Mock;
  let create: jest.Mock;
  let update: jest.Mock;
  let regionKeyFor: jest.Mock;
  let findAllCoveringSubs: jest.Mock;
  let countryFor: jest.Mock;
  let validate: jest.Mock;
  let allocate: jest.Mock;
  let link: jest.Mock;
  let countByFranchise: jest.Mock;
  let auditWrite: jest.Mock;
  let findById: jest.Mock;
  let findChildren: jest.Mock;
  let service: AllocationEngineService;

  beforeEach(() => {
    findFirst = jest.fn().mockResolvedValue(null);
    // echo the written data back with a synthetic id when none is supplied
    create = jest.fn((arg: { data: Record<string, unknown> }) => ({
      id: (arg.data.id as string) ?? `${arg.data.level}-id`,
      ...arg.data,
    }));
    update = jest.fn().mockResolvedValue({});
    regionKeyFor = jest.fn().mockReturnValue('geo:31.5,74.4');
    findAllCoveringSubs = jest.fn().mockResolvedValue([]);
    countryFor = jest.fn().mockReturnValue('PK');
    validate = jest.fn().mockResolvedValue({ ok: true, violations: [] });
    allocate = jest.fn(({ level }: { level: string }) => ({
      code: `${level}-CODE`,
      display_name: `${level} name`,
      region_key: 'rk',
      region_label: 'PK',
      sequence: 1,
    }));
    link = jest.fn().mockResolvedValue({});
    countByFranchise = jest.fn().mockResolvedValue(1);
    auditWrite = jest.fn().mockResolvedValue(undefined);
    findById = jest.fn();
    findChildren = jest.fn().mockResolvedValue([]);

    const prisma = { franchise: { findFirst, create, update } };
    const franchiseService = { findById, findChildren };
    const storeLinkService = { link, countByFranchise, findByFranchise: jest.fn().mockResolvedValue([]) };
    const geoEngine = { regionKeyFor, findAllCoveringSubs, countryFor };
    const compliance = { validateNewSubFranchise: validate };
    const audit = { write: auditWrite };
    const naming = { allocate };
    const config = { get: (_k: string, fb?: unknown) => fb };

    service = new AllocationEngineService(
      prisma as never,
      franchiseService as never,
      storeLinkService as never,
      geoEngine as never,
      compliance as never,
      audit as never,
      naming as never,
      config as never,
    );
  });

  it('mints Country -> Corporate -> Master -> Sub for a brand-new territory', async () => {
    const result = await service.allocateStore({
      storeId: 'store-1',
      sourcePlatform: 'gosellr',
      location: { lat: 31.52, lng: 74.36 },
    });

    expect(countryFor).toHaveBeenCalledWith({ lat: 31.52, lng: 74.36 });
    // Country root created first, keyed by ISO2.
    expect(create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({ level: 'country', parent_id: null, country_code: 'PK' }),
      }),
    );
    // Corporate parents to the Country and carries its country_code.
    expect(create).toHaveBeenCalledWith(
      expect.objectContaining({
        data: expect.objectContaining({
          level: 'corporate',
          parent_id: 'country-id',
          country_code: 'PK',
        }),
      }),
    );
    // Master + Sub also carry the country_code.
    expect(create).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ level: 'master', country_code: 'PK' }) }),
    );
    expect(create).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ level: 'sub', country_code: 'PK', radius_km: 10 }) }),
    );
    expect(auditWrite).toHaveBeenCalledWith(
      expect.objectContaining({ action: 'hierarchy.country_created' }),
    );
    expect(result.created_new_franchise).toBe(true);
    expect(result.created_new_corporate).toBe(true);
    expect(result.created_new_master).toBe(true);
  });

  it('reuses an existing Country franchise instead of creating a second one', async () => {
    findFirst.mockResolvedValue({ id: 'existing-country', country_code: 'PK', level: 'country' });

    await service.allocateStore({
      storeId: 'store-2',
      sourcePlatform: 'gosellr',
      location: { lat: 31.52, lng: 74.36 },
    });

    // No country.* create when one already exists; corporate parents to it.
    expect(create).not.toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ level: 'country' }) }),
    );
    expect(create).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ level: 'corporate', parent_id: 'existing-country' }) }),
    );
  });

  it('links the store when a covering Sub has room (no new franchise)', async () => {
    findAllCoveringSubs.mockResolvedValue([
      { id: 'sub-1', store_count: 3, country_code: 'PK', center: { type: 'Point', coordinates: [74.36, 31.52] } },
    ]);
    countByFranchise.mockResolvedValue(4);

    const result = await service.allocateStore({
      storeId: 'store-3',
      sourcePlatform: 'gosellr',
      location: { lat: 31.521, lng: 74.36 },
    });

    expect(link).toHaveBeenCalled();
    expect(update).toHaveBeenCalledWith(
      expect.objectContaining({ where: { id: 'sub-1' } }),
    );
    expect(countryFor).not.toHaveBeenCalled();
    expect(create).not.toHaveBeenCalled();
    expect(result.created_new_franchise).toBe(false);
    expect(auditWrite).toHaveBeenCalledWith(expect.objectContaining({ action: 'store.assigned' }));
  });

  it('blocks a new territory when compliance refuses', async () => {
    validate.mockResolvedValue({ ok: false, violations: ['overlap'] });

    await expect(
      service.allocateStore({
        storeId: 'store-4',
        sourcePlatform: 'gosellr',
        location: { lat: 31.52, lng: 74.36 },
      }),
    ).rejects.toThrow(/Compliance violation/);
    expect(create).not.toHaveBeenCalled();
  });

  it('mints a parallel Sub that inherits the anchor country_code when all Subs are full', async () => {
    const anchor = {
      id: 'sub-full',
      parent_id: 'master-1',
      store_count: 10,
      radius_km: 10,
      region: 'geo:31.5,74.4',
      region_label: 'LHR',
      country_code: 'PK',
      center: { type: 'Point', coordinates: [74.36, 31.52] },
    };
    findAllCoveringSubs.mockResolvedValue([anchor]);
    findById.mockResolvedValue({ id: 'master-1', parent_id: 'corp-1' });
    findChildren.mockResolvedValue([{ id: 'master-1', child_count: 0 }]);

    const result = await service.allocateStore({
      storeId: 'store-5',
      sourcePlatform: 'gosellr',
      location: { lat: 31.52, lng: 74.36 },
    });

    expect(create).toHaveBeenCalledWith(
      expect.objectContaining({ data: expect.objectContaining({ level: 'sub', country_code: 'PK' }) }),
    );
    expect(result.created_new_franchise).toBe(true);
    expect(result.created_new_corporate).toBe(false);
  });
});
