import { Channel, Priority } from '@ehb/contracts';

/** Default channel preference order when a user has set none. */
export const DEFAULT_CHANNELS: Channel[] = ['in_app', 'push', 'sms', 'email'];
export const DEFAULT_LANGUAGE = 'en';

/** Urgent messages bypass quiet hours. */
export function isQuietHour(
  hour: number,
  start?: number | null,
  end?: number | null,
): boolean {
  if (start == null || end == null) return false;
  if (start === end) return false;
  if (start < end) return hour >= start && hour < end;
  // window wraps midnight (e.g. 22 → 7)
  return hour >= start || hour < end;
}

export function shouldDefer(priority: Priority, quiet: boolean): boolean {
  return quiet && priority !== 'urgent';
}

/** Pick the channel: explicit → first preference → default. */
export function resolveChannel(explicit: Channel | undefined, prefs: Channel[]): Channel {
  return explicit ?? prefs[0] ?? DEFAULT_CHANNELS[0];
}

/** Broadcast is a governed action — Vol 5 §2.7. */
export const ANNOUNCE_ACTION = 'notify.announce';
