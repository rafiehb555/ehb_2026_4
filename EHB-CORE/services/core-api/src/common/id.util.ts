import { randomBytes } from 'crypto';
import { EntityTypeCode } from '@ehb/contracts';

/**
 * UUIDv7 — time-ordered UUID (Vol 3 §1). 48-bit ms timestamp + version/variant + random.
 * Self-contained (no external dep) so the foundation stays lean.
 */
export function uuidv7(now: number = Date.now()): string {
  const bytes = randomBytes(16);

  // 48-bit big-endian millisecond timestamp
  const ts = BigInt(now);
  bytes[0] = Number((ts >> 40n) & 0xffn);
  bytes[1] = Number((ts >> 32n) & 0xffn);
  bytes[2] = Number((ts >> 24n) & 0xffn);
  bytes[3] = Number((ts >> 16n) & 0xffn);
  bytes[4] = Number((ts >> 8n) & 0xffn);
  bytes[5] = Number(ts & 0xffn);

  // version 7
  bytes[6] = (bytes[6] & 0x0f) | 0x70;
  // variant 10xx
  bytes[8] = (bytes[8] & 0x3f) | 0x80;

  const hex = bytes.toString('hex');
  return (
    hex.slice(0, 8) +
    '-' +
    hex.slice(8, 12) +
    '-' +
    hex.slice(12, 16) +
    '-' +
    hex.slice(16, 20) +
    '-' +
    hex.slice(20)
  );
}

const SEQ_WIDTH = 9; // EHB-USR-PK-000123456

/** Display serial — Vol 3 §1: EHB-{TYPE}-{REGION}-{SEQ}. */
export function formatSerial(type: EntityTypeCode, region: string, seq: number): string {
  const r = region.toUpperCase();
  const s = String(seq).padStart(SEQ_WIDTH, '0');
  return `EHB-${type}-${r}-${s}`;
}

const SERIAL_RE = /^EHB-([A-Z]+)-([A-Z]{2,3})-(\d{9,})$/;

/** Parse a display serial back into its parts (null if malformed). */
export function parseSerial(
  serial: string,
): { type: string; region: string; seq: number } | null {
  const m = SERIAL_RE.exec(serial);
  if (!m) return null;
  return { type: m[1], region: m[2], seq: Number(m[3]) };
}
