/**
 * Offline KB cache — Phase 5 mobile v2
 *
 * Uses AsyncStorage (large blobs OK) for:
 *   - User profile snapshot
 *   - Last 50 AI conversations
 *   - Module list + their info
 *   - Last 100 KB chunks user searched
 *
 * Eviction: LRU per category, max 5 MB total.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';

const PREFIX = '@ehb:cache:';
const MAX_CACHE_BYTES = 5 * 1024 * 1024; // 5 MB
const CACHE_INDEX_KEY = '@ehb:cache:_index';

interface CacheEntry {
  key: string;
  size: number;
  lastAccess: number;
}

async function loadIndex(): Promise<CacheEntry[]> {
  try {
    const raw = await AsyncStorage.getItem(CACHE_INDEX_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

async function saveIndex(idx: CacheEntry[]): Promise<void> {
  await AsyncStorage.setItem(CACHE_INDEX_KEY, JSON.stringify(idx));
}

async function evictIfNeeded(newSize: number): Promise<void> {
  const idx = await loadIndex();
  let total = idx.reduce((s, e) => s + e.size, 0) + newSize;
  if (total <= MAX_CACHE_BYTES) return;

  // LRU eviction
  idx.sort((a, b) => a.lastAccess - b.lastAccess);
  while (total > MAX_CACHE_BYTES && idx.length > 0) {
    const victim = idx.shift()!;
    await AsyncStorage.removeItem(victim.key);
    total -= victim.size;
  }
  await saveIndex(idx);
}

/* ----------------------------- public API ------------------------------- */

export async function saveOffline<T>(key: string, value: T): Promise<void> {
  try {
    const fullKey = PREFIX + key;
    const blob = JSON.stringify(value);
    const size = blob.length;
    await evictIfNeeded(size);
    await AsyncStorage.setItem(fullKey, blob);
    const idx = await loadIndex();
    const existing = idx.find((e) => e.key === fullKey);
    if (existing) {
      existing.size = size;
      existing.lastAccess = Date.now();
    } else {
      idx.push({ key: fullKey, size, lastAccess: Date.now() });
    }
    await saveIndex(idx);
  } catch (_e) {
    // Storage full or quota — silently drop
  }
}

export async function readOffline<T>(key: string): Promise<T | null> {
  try {
    const fullKey = PREFIX + key;
    const raw = await AsyncStorage.getItem(fullKey);
    if (!raw) return null;
    // Touch lastAccess
    const idx = await loadIndex();
    const entry = idx.find((e) => e.key === fullKey);
    if (entry) {
      entry.lastAccess = Date.now();
      await saveIndex(idx);
    }
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export async function clearOffline(): Promise<void> {
  const idx = await loadIndex();
  await Promise.all(idx.map((e) => AsyncStorage.removeItem(e.key)));
  await AsyncStorage.removeItem(CACHE_INDEX_KEY);
}

export async function offlineStats(): Promise<{ entries: number; totalBytes: number; maxBytes: number }> {
  const idx = await loadIndex();
  return {
    entries: idx.length,
    totalBytes: idx.reduce((s, e) => s + e.size, 0),
    maxBytes: MAX_CACHE_BYTES,
  };
}
