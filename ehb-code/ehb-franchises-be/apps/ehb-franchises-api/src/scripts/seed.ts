/**
 * seed.ts — populate ehb_franchises_db with a realistic Pakistan-wide
 * franchise network for manual testing.
 *
 * Run:   npm run seed
 * Reset: pass --reset to drop and re-seed.
 *
 *   3 Master franchises  (Pakistan North / Central / South)
 *   6 Corporate franchises (2 per Master)
 *  12 Sub franchises      (2 per Corporate)
 *  ~36 store_links        (3 stores per Sub, random points inside radius)
 *
 * Statuses are mixed so every state in the lifecycle (Auto-Created,
 * Available, Assigned, Active) is visible in the backoffice + landing page.
 * `parent_id` + `child_count` are wired correctly across all three levels.
 */
import 'dotenv/config';
import { randomUUID } from 'crypto';
import { Prisma, PrismaClient } from '@prisma/client';
import {
  buildFranchiseCode,
  getRegionLabel,
} from '@ehb-franchises/utils';

const prisma = new PrismaClient();

/**
 * Inline counter helper — the seed runs as a standalone script (no Nest DI)
 * so we mint sequences against the same `counters` table the runtime
 * NamingService uses. Atomic per (level, region_label).
 */
async function nextSeq(level: 'sub' | 'corporate' | 'master', regionLabel: string) {
  const id = `${level}:${regionLabel}`;
  const result = await prisma.counter.upsert({
    where: { id },
    create: { id, seq: 1 },
    update: { seq: { increment: 1 } },
  });
  return result.seq ?? 1;
}

const RESET = process.argv.includes('--reset');

interface SubSeed {
  name: string;
  status?: 'Auto-Created' | 'Available' | 'Assigned' | 'Active';
  owner_id?: string | null;
  /** [lng, lat] */
  center: [number, number];
  /** km */
  radius_km?: number;
  /** how many stores to create inside this sub's territory */
  store_count: number;
}

interface CorporateSeed {
  name: string;
  center: [number, number];
  radius_km?: number;
  subs: SubSeed[];
}

interface MasterSeed {
  name: string;
  center: [number, number];
  radius_km?: number;
  region: string;
  corporates: CorporateSeed[];
}

/**
 * Pakistan-wide network. Lat/Lng values are real-world coordinates so the
 * OpenStreetMap layer renders meaningful tiles.
 */
const NETWORK: MasterSeed[] = [
  {
    name: 'Pakistan North Master',
    region: 'geo:33.7,73.0',
    center: [73.0479, 33.6844], // Islamabad
    radius_km: 100,
    corporates: [
      {
        name: 'Islamabad Capital Corporate',
        center: [73.0479, 33.6844],
        radius_km: 30,
        subs: [
          {
            name: 'Islamabad F-6 Sub',
            center: [73.0573, 33.7204],
            store_count: 4,
            status: 'Active',
          },
          {
            name: 'Islamabad Blue Area Sub',
            center: [73.0407, 33.7167],
            store_count: 3,
            status: 'Assigned',
          },
        ],
      },
      {
        name: 'Rawalpindi Region Corporate',
        center: [73.0169, 33.5651],
        radius_km: 30,
        subs: [
          {
            name: 'Rawalpindi Saddar Sub',
            center: [73.0479, 33.5973],
            store_count: 3,
            status: 'Available',
          },
          {
            name: 'Rawalpindi Cantt Sub',
            center: [73.0479, 33.5331],
            store_count: 2,
            status: 'Auto-Created',
          },
        ],
      },
    ],
  },
  {
    name: 'Pakistan Central Master',
    region: 'geo:31.5,74.4',
    center: [74.3587, 31.5204], // Lahore
    radius_km: 100,
    corporates: [
      {
        name: 'Lahore Metro Corporate',
        center: [74.3587, 31.5204],
        radius_km: 30,
        subs: [
          {
            name: 'Lahore Gulberg Sub',
            center: [74.3469, 31.516],
            store_count: 5,
            status: 'Active',
          },
          {
            name: 'Lahore DHA Sub',
            center: [74.4128, 31.4697],
            store_count: 4,
            status: 'Assigned',
          },
        ],
      },
      {
        name: 'Faisalabad Region Corporate',
        center: [73.135, 31.4504],
        radius_km: 30,
        subs: [
          {
            name: 'Faisalabad Clock Tower Sub',
            center: [73.0892, 31.4181],
            store_count: 3,
            status: 'Available',
          },
          {
            name: 'Faisalabad Madina Town Sub',
            center: [73.1158, 31.4128],
            store_count: 2,
            status: 'Auto-Created',
          },
        ],
      },
    ],
  },
  {
    name: 'Pakistan South Master',
    region: 'geo:24.9,67.0',
    center: [67.0011, 24.8607], // Karachi
    radius_km: 100,
    corporates: [
      {
        name: 'Karachi Metro Corporate',
        center: [67.0011, 24.8607],
        radius_km: 30,
        subs: [
          {
            name: 'Karachi Clifton Sub',
            center: [67.0303, 24.8136],
            store_count: 4,
            status: 'Active',
          },
          {
            name: 'Karachi Gulshan Sub',
            center: [67.0934, 24.9166],
            store_count: 3,
            status: 'Available',
          },
        ],
      },
      {
        name: 'Hyderabad Region Corporate',
        center: [68.3578, 25.396],
        radius_km: 30,
        subs: [
          {
            name: 'Hyderabad Latifabad Sub',
            center: [68.3658, 25.3604],
            store_count: 3,
            status: 'Auto-Created',
          },
          {
            name: 'Hyderabad Qasimabad Sub',
            center: [68.3147, 25.3909],
            store_count: 2,
            status: 'Auto-Created',
          },
        ],
      },
    ],
  },
];

// ── helpers ────────────────────────────────────────────────────────────────

/** Random point uniformly distributed inside a disk of radius `radiusKm`. */
function randomPointWithinKm(centerLng: number, centerLat: number, radiusKm: number) {
  // 1 deg of latitude ≈ 111 km; longitude scaled by cos(lat).
  const r = radiusKm * Math.sqrt(Math.random()) / 111;
  const theta = Math.random() * 2 * Math.PI;
  const lat = centerLat + r * Math.sin(theta);
  const lng = centerLng + (r * Math.cos(theta)) / Math.cos((centerLat * Math.PI) / 180);
  return { lat, lng };
}

const SUB_RADIUS_KM = Number(process.env.SUB_FRANCHISE_RADIUS_KM ?? 10);

async function run() {
  console.log('Connected via DATABASE_URL');

  if (RESET) {
    console.log('--reset: dropping franchises, store_links, audit_logs, assignment_history, counters');
    await Promise.all([
      prisma.franchise.deleteMany({}),
      prisma.storeLink.deleteMany({}),
      prisma.auditLog.deleteMany({}),
      prisma.assignmentHistory.deleteMany({}),
      prisma.counter.deleteMany({}),
    ]);
  } else {
    const existing = await prisma.franchise.count();
    if (existing > 0) {
      console.log(
        `franchises table already has ${existing} records — re-run with --reset to overwrite. Exiting.`,
      );
      await prisma.$disconnect();
      return;
    }
  }

  let masterCount = 0;
  let corporateCount = 0;
  let subCount = 0;
  let storeCount = 0;
  const now = new Date();

  for (const m of NETWORK) {
    const masterId = randomUUID();

    let masterStoreTotal = 0;
    let corporateChildCountForMaster = 0;

    for (const c of m.corporates) {
      const corporateId = randomUUID();
      let subChildCountForCorporate = 0;
      let corporateStoreTotal = 0;

      for (const s of c.subs) {
        const subId = randomUUID();
        const ownerId =
          s.status === 'Assigned' || s.status === 'Active' ? `seed-owner-${subCount + 1}` : null;

        // Mint the franchise identity. region_label comes from the regional
        // labels map (LHR, ISB, KHI...). The seed's hand-picked `s.name` is
        // kept as the display_name so the catalog shows recognisable cities.
        const subRegionLabel = getRegionLabel(m.region);
        const subSeq = await nextSeq('sub', subRegionLabel);

        // Create the Sub franchise itself.
        await prisma.franchise.create({
          data: {
            id: subId,
            level: 'sub',
            parent_id: corporateId,
            code: buildFranchiseCode('sub', subRegionLabel, subSeq),
            display_name: s.name,
            name: s.name, // deprecated mirror
            region: m.region,
            region_label: subRegionLabel,
            center: { type: 'Point', coordinates: s.center } as unknown as Prisma.InputJsonValue,
            radius_km: s.radius_km ?? SUB_RADIUS_KM,
            store_count: 0, // set after we insert the store_links
            child_count: 0,
            status: s.status ?? 'Auto-Created',
            owner_id: ownerId,
            display_name_updated_at: null,
            created_by: 'auto',
            created_at: now,
            updated_at: now,
          },
        });

        // Create store_links for this Sub.
        for (let i = 0; i < s.store_count; i++) {
          const pt = randomPointWithinKm(s.center[0], s.center[1], (s.radius_km ?? SUB_RADIUS_KM) - 0.5);
          const storeIdStr = `seed-${subId.slice(-6)}-${(i + 1).toString().padStart(2, '0')}`;
          // Synthesize a readable store name derived from the parent Sub so the
          // dashboards have something nicer to show than the raw id.
          const storeName = `${s.name} — Store ${(i + 1).toString().padStart(2, '0')}`;
          await prisma.storeLink.create({
            data: {
              store_id: storeIdStr,
              store_name: storeName,
              source_platform: 'gosellr',
              franchise_id: subId,
              store_location: {
                type: 'Point',
                coordinates: [pt.lng, pt.lat],
              } as unknown as Prisma.InputJsonValue,
              active: true,
              created_at: now,
              updated_at: now,
            },
          });
          storeCount++;
        }

        // Update the Sub's denormalised store_count.
        await prisma.franchise.update({
          where: { id: subId },
          data: { store_count: s.store_count, updated_at: now },
        });

        // Audit row mirroring what the allocation engine would write.
        await prisma.auditLog.create({
          data: {
            action: 'franchise.auto_created',
            franchise_id: subId,
            actor: 'seed-script',
            reason: `Seeded Sub franchise ${s.name}`,
            metadata: { seeded: true, store_count: s.store_count, owner_id: ownerId } as Prisma.InputJsonValue,
            created_at: now,
          },
        });

        subCount++;
        subChildCountForCorporate++;
        corporateStoreTotal += s.store_count;
      }

      // Create the Corporate parent. Corporates are organisational containers
      // with no radius of their own — set 0 so the UI drops a pin, not a circle.
      const corpRegionLabel = getRegionLabel(m.region);
      const corpSeq = await nextSeq('corporate', corpRegionLabel);
      await prisma.franchise.create({
        data: {
          id: corporateId,
          level: 'corporate',
          parent_id: masterId,
          code: buildFranchiseCode('corporate', corpRegionLabel, corpSeq),
          display_name: c.name,
          name: c.name, // deprecated mirror
          region: m.region,
          region_label: corpRegionLabel,
          center: { type: 'Point', coordinates: c.center } as unknown as Prisma.InputJsonValue,
          radius_km: 0,
          store_count: corporateStoreTotal,
          child_count: subChildCountForCorporate,
          status: 'Auto-Created',
          owner_id: null,
          display_name_updated_at: null,
          created_by: 'auto',
          created_at: now,
          updated_at: now,
        },
      });

      await prisma.auditLog.create({
        data: {
          action: 'hierarchy.corporate_created',
          franchise_id: corporateId,
          actor: 'seed-script',
          reason: `Seeded Corporate franchise ${c.name} over ${subChildCountForCorporate} Subs`,
          metadata: { seeded: true, sub_count: subChildCountForCorporate } as Prisma.InputJsonValue,
          created_at: now,
        },
      });

      corporateCount++;
      corporateChildCountForMaster++;
      masterStoreTotal += corporateStoreTotal;
    }

    // Create the Master parent. Masters are organisational containers with no
    // radius of their own — set 0 so the UI drops a pin, not a circle.
    const masterRegionLabel = getRegionLabel(m.region);
    const masterSeq = await nextSeq('master', masterRegionLabel);
    await prisma.franchise.create({
      data: {
        id: masterId,
        level: 'master',
        parent_id: null,
        code: buildFranchiseCode('master', masterRegionLabel, masterSeq),
        display_name: m.name,
        name: m.name, // deprecated mirror
        region: m.region,
        region_label: masterRegionLabel,
        center: { type: 'Point', coordinates: m.center } as unknown as Prisma.InputJsonValue,
        radius_km: 0,
        store_count: masterStoreTotal,
        child_count: corporateChildCountForMaster,
        status: 'Auto-Created',
        owner_id: null,
        display_name_updated_at: null,
        created_by: 'auto',
        created_at: now,
        updated_at: now,
      },
    });

    await prisma.auditLog.create({
      data: {
        action: 'hierarchy.master_created',
        franchise_id: masterId,
        actor: 'seed-script',
        reason: `Seeded Master franchise ${m.name} over ${corporateChildCountForMaster} Corporates`,
        metadata: { seeded: true, corporate_count: corporateChildCountForMaster } as Prisma.InputJsonValue,
        created_at: now,
      },
    });

    masterCount++;
  }

  console.log(
    `Seed complete: ${masterCount} Master · ${corporateCount} Corporate · ${subCount} Sub · ${storeCount} store_links.`,
  );
  console.log(`Audit rows written. Open http://localhost:4010 to see the landing page.`);
  await prisma.$disconnect();
}

run().catch((err) => {
  console.error('Seed failed:', err);
  process.exit(1);
});
