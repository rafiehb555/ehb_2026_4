import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { ConfigService } from '@nestjs/config';
import { ComplianceLayerService } from './compliance-layer.service';
import { Franchise } from '../franchise/franchise.schema';
import { AuditService } from '../audit/audit.service';

/**
 * Compliance overlap rule:
 *   A new Sub may not be created within OVERLAP_TOLERANCE_KM of an existing
 *   Sub's centre (defaults to half the Sub radius — 5 km when radius=10).
 */
describe('ComplianceLayerService', () => {
  let service: ComplianceLayerService;
  let auditWrite: jest.Mock;
  let franchiseFind: jest.Mock;

  beforeEach(async () => {
    auditWrite = jest.fn();
    franchiseFind = jest.fn();

    const fakeModel = {
      find: jest.fn(() => ({
        limit: () => ({ exec: () => franchiseFind() }),
      })),
    };

    const moduleRef: TestingModule = await Test.createTestingModule({
      providers: [
        ComplianceLayerService,
        { provide: getModelToken(Franchise.name), useValue: fakeModel },
        { provide: AuditService, useValue: { write: auditWrite } },
        {
          provide: ConfigService,
          useValue: { get: (k: string, fallback?: unknown) => fallback },
        },
      ],
    }).compile();

    service = moduleRef.get(ComplianceLayerService);
  });

  it('returns ok when no Sub exists within the tolerance', async () => {
    franchiseFind.mockResolvedValue([]);
    const result = await service.validateNewSubFranchise({ lat: 31.52, lng: 74.36 });
    expect(result.ok).toBe(true);
    expect(result.violations).toEqual([]);
    expect(auditWrite).not.toHaveBeenCalled();
  });

  it('blocks + audits when an existing Sub centre is inside the tolerance', async () => {
    franchiseFind.mockResolvedValue([
      {
        _id: 'existing-sub-1',
        center: { type: 'Point', coordinates: [74.3600, 31.5200] }, // ~0 km away
      },
    ]);
    const result = await service.validateNewSubFranchise({ lat: 31.52, lng: 74.36 });
    expect(result.ok).toBe(false);
    expect(result.violations.length).toBeGreaterThan(0);
    expect(auditWrite).toHaveBeenCalledWith(
      expect.objectContaining({ action: 'compliance.violation_blocked' }),
    );
  });

  it('ignores Subs that are technically near but outside the tolerance', async () => {
    // ~50 km away from the test point — well outside any reasonable tolerance.
    franchiseFind.mockResolvedValue([
      {
        _id: 'existing-sub-far',
        center: { type: 'Point', coordinates: [74.36, 31.97] },
      },
    ]);
    const result = await service.validateNewSubFranchise({ lat: 31.52, lng: 74.36 });
    expect(result.ok).toBe(true);
    expect(auditWrite).not.toHaveBeenCalled();
  });
});
