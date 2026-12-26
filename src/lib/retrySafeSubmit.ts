import { withTimeout } from './withTimeout';

/**
 * Submits records so that retrying after a timeout never stores one twice.
 *
 * A Firestore write that times out stays queued and can still be committed later. Writing it again
 * under the same id would be an update, which the security rules allow only for admins, so a retry
 * with the same contents (`key`) waits for the original write instead. Different contents are a
 * different request and get their own write.
 */
export function createRetrySafeSubmit<T>(timeoutMs: number, label: string) {
  const unconfirmed = new Map<string, Promise<T>>();

  return async (key: string, write: () => Promise<T>): Promise<T> => {
    let attempt = unconfirmed.get(key);
    if (!attempt) {
      const started = write();
      attempt = started;
      unconfirmed.set(key, started);
      // A refused write stored nothing, so the next try must write again.
      started.catch(() => unconfirmed.delete(key));
    }
    const saved = await withTimeout(attempt, timeoutMs, label);
    unconfirmed.delete(key);
    return saved;
  };
}
