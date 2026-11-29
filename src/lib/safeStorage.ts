/**
 * localStorage wrapper that never throws. Storage access can fail in private browsing,
 * with blocked site data, or when the quota is full; none of that should crash the UI.
 * Falls back to an in-memory store for the lifetime of the page.
 */
const memory = new Map<string, string>();

function storage(): Storage | null {
  try {
    return typeof window !== 'undefined' ? window.localStorage : null;
  } catch {
    return null;
  }
}

export const safeStorage = {
  getItem(key: string): string | null {
    try {
      const value = storage()?.getItem(key);
      if (value !== null && value !== undefined) return value;
    } catch {
      // fall through to memory
    }
    return memory.get(key) ?? null;
  },
  setItem(key: string, value: string): void {
    memory.set(key, value);
    try {
      storage()?.setItem(key, value);
    } catch (error) {
      console.warn(`Unable to persist "${key}" to localStorage:`, error);
    }
  },
  removeItem(key: string): void {
    memory.delete(key);
    try {
      storage()?.removeItem(key);
    } catch {
      // ignore
    }
  }
};

/** Reads and parses JSON, returning the fallback for missing or corrupt values. */
export function readJson<T>(key: string, fallback: T): T {
  const raw = safeStorage.getItem(key);
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

/** Keys that hold personal data entered by a visitor (cleared by the data-deletion request). */
export const PERSONAL_DATA_KEYS = ['demaq_client_profile_v1', 'demaq_client_profile', 'demaq_last_inquiry'] as const;

export function clearPersonalData(): void {
  for (const key of PERSONAL_DATA_KEYS) safeStorage.removeItem(key);
}
