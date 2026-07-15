import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { ConfigService } from '@nestjs/config';
import { HierarchyEngineService } from './hierarchy-engine.service';
import { Franchise } from '../franchise/franchise.schema';
import { FranchiseService } from '../franchise/franchise.service';
import { AuditService } from '../audit/audit.service';

/**
 * Hierarchy escalation rules:
 *   region.orphanSubs > CORPORATE_TRIGGER_SUB_COUNT      -> auto-create Corporate, re-parent
 *   region.orphanCorporates > MASTER_TRIGGER_CORPORATE_COUNT -> auto-create Master, re-parent
 *
 * Thresholds default to 10 and 5 respectively.
 */
describe('HierarchyEngineService', () => {
  let service: HierarchyEngineService;
  let franchiseFind: jest.Mock;
  let franchiseCreate: jest.Mock;
  let franchiseUpdateMany: jest.Mock;
  let auditWrite: jest.Mock;

  beforeEach(async () => {
    franchiseFind = jest.fn();
    franchiseCreate = jest.fn();
    franchiseUpdateMany = jest.fn().mockResolvedValue({ modifiedCount: 0 });
    auditWrite = jest.fn();

    const fakeModel = {
      find: jest.fn(() => ({ exec: () => franchiseFind() })),
      create: (doc: unknown) => franchiseCreate(doc),
      updateMany: (...args: unknown[]) => franchiseUpdateMany(...args),
    };

    const moduleRef: TestingModule = await Test.createTestingModule({
      providers: [
        HierarchyEngineService,
        { provide: getModelToken(Franchise.name), useValue: fakeModel },
        { provide: FranchiseService, useValue: {} },
        { provide: AuditService, useValue: { write: auditWrite } },
        {
          provide: ConfigService,
          useValue: { get: (_k: string, fallback?: unknown) => fallback },
        },
      ],
    }).compile();

    service = moduleRef.get(HierarchyEngineService);
  });

  function fakeOrphans(level: 'sub' | 'corporate', count: number) {
    return Array.from({ length: count }, (_, i) => ({
      _id: `${level}-${i}`,
      level,
      parent_id: null,
      center: { type: 'Point', coordinates: [74.36 + i * 0.01, 31.52] },
    }));
  }

  it('does NOT create a Corporate at exactly the threshold (10 orphan Subs)', async () => {
    // Per service code: > 10 triggers, so 10 should be a no-op.
    franchiseFind
      .mockResolvedValueOnce(fakeOrphans('sub', 10))   // first call: orphan Subs
      .mockResolvedValueOnce(fakeOrphans('corporate', 0)); // second call: orphan Corporates
    await service.reevaluateRegion('geo:31.5,74.3');
    expect(franchiseCreate).not.toHaveBeenCalled();
  });

  it('creates a Corporate when 11 orphan Subs exist (boundary + 1)', async () => {
    franchiseCreate.mockResolvedValue({ _id: 'new-corporate' });
    franchiseFind
      .mockResolvedValueOnce(fakeOrphans('sub', 11))
      .mockResolvedValueOnce(fakeOrphans('corporate', 0));

    await service.reevaluateRegion('geo:31.5,74.3');

    expect(franchiseCreate).toHaveBeenCalledTimes(1);
    expect(franchiseCreate.mock.calls[0][0]).toEqual(
      expect.objectContaining({ level: 'corporate', region: 'geo:31.5,74.3' }),
    );
    expect(franchiseUpdateMany).toHaveBeenCalled();
    expect(auditWrite).toHaveBeenCalledWith(
      expect.objectContaining({ action: 'hierarchy.corporate_created' }),
    );
  });

  it('creates a Master when 6 orphan Corporates exist (boundary + 1)', async () => {
    franchiseCreate.mockResolvedValue({ _id: 'new-master' });
    franchiseFind
      .mockResolvedValueOnce(fakeOrphans('sub', 0))         // no Subs to escalate
      .mockResolvedValueOnce(fakeOrphans('corporate', 6));  // > 5 -> Master

    await service.reevaluateRegion('geo:31.5,74.3');

    expect(franchiseCreate).toHaveBeenCalledTimes(1);
    expect(franchiseCreate.mock.calls[0][0]).toEqual(
      expect.objectContaining({ level: 'master', region: 'geo:31.5,74.3' }),
    );
    expect(auditWrite).toHaveBeenCalledWith(
      expect.objectContaining({ action: 'hierarchy.master_created' }),
    );
  });

  it('does NOT create a Master at exactly 5 orphan Corporates', async () => {
    franchiseFind
      .mockResolvedValueOnce(fakeOrphans('sub', 0))
      .mockResolvedValueOnce(fakeOrphans('corporate', 5));
    await service.reevaluateRegion('geo:31.5,74.3');
    expect(franchiseCreate).not.toHaveBeenCalled();
  });
});
