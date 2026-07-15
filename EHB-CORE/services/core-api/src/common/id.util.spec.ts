import { uuidv7, formatSerial, parseSerial } from './id.util';

describe('UIDE id util (Vol 3 §1)', () => {
  it('uuidv7 has valid version (7) and variant (8..b)', () => {
    const id = uuidv7();
    expect(id).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
    );
  });

  it('uuidv7 is time-ordered (later timestamp sorts later)', () => {
    const a = uuidv7(1_000_000_000_000);
    const b = uuidv7(2_000_000_000_000);
    expect(a < b).toBe(true);
  });

  it('uuidv7 values are unique', () => {
    const set = new Set(Array.from({ length: 1000 }, () => uuidv7()));
    expect(set.size).toBe(1000);
  });

  it('formatSerial matches EHB-{TYPE}-{REGION}-{SEQ} with 9-digit seq', () => {
    expect(formatSerial('USR', 'pk', 123456)).toBe('EHB-USR-PK-000123456');
    expect(formatSerial('ORG', 'AE', 4521)).toBe('EHB-ORG-AE-000004521');
  });

  it('parseSerial round-trips', () => {
    const s = formatSerial('PRD', 'PK', 98012);
    expect(parseSerial(s)).toEqual({ type: 'PRD', region: 'PK', seq: 98012 });
  });

  it('parseSerial rejects malformed serials', () => {
    expect(parseSerial('USR-PK-1')).toBeNull();
    expect(parseSerial('EHB-USR-PK-123')).toBeNull(); // seq too short
  });
});
