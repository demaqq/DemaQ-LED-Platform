/**
 * Rejects when `promise` has not settled within `ms`. Firestore writes made while offline
 * stay queued and never reject on their own, so a form would otherwise show "Submitting…"
 * forever on a dropped connection.
 */
export function withTimeout<T>(promise: Promise<T>, ms: number, label = 'operation'): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error(`${label} timed out after ${ms} ms`)), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

/** How long a visitor's quote or repair request may take to reach the database. */
export const SUBMIT_TIMEOUT_MS = 15_000;
