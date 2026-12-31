import { withTimeout } from './withTimeout';

/**
 * What happened to a profile save to the visitor's account:
 * - `saved`: the database confirmed it.
 * - `pending`: no answer in time (usually offline). Firestore keeps the write queued and sends it
 *   once the connection is back, so the copy on this device is not lost.
 * - `failed`: the database refused it (for example the rules), so only this device has the copy.
 */
export type ProfileSaveResult = 'saved' | 'pending' | 'failed';

export const PROFILE_SAVE_TIMEOUT_MS = 10_000;

export async function saveProfileRemote(write: () => Promise<unknown>, timeoutMs = PROFILE_SAVE_TIMEOUT_MS): Promise<ProfileSaveResult> {
  let refused = false;
  const attempt = write().catch((error) => {
    refused = true;
    throw error;
  });
  try {
    await withTimeout(attempt, timeoutMs, 'Profile save');
    return 'saved';
  } catch {
    return refused ? 'failed' : 'pending';
  }
}

/** Contact details from the saved client profile, used to fill the empty boxes of the quote form. */
export interface QuoteContact {
  clientName: string;
  company: string;
  phone: string;
  email: string;
  projectLocation: string;
}

const text = (value: unknown, max: number) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

/** Reads the profile copy kept on this device (JSON); null when there is nothing usable. */
export function contactFromProfile(saved: string | null): QuoteContact | null {
  if (!saved) return null;
  let profile: Record<string, unknown>;
  try {
    const parsed: unknown = JSON.parse(saved);
    if (!parsed || typeof parsed !== 'object') return null;
    profile = parsed as Record<string, unknown>;
  } catch {
    return null;
  }
  const contact: QuoteContact = {
    clientName: text(profile.fullName, 120),
    company: text(profile.company, 160),
    phone: text(profile.phone, 40),
    email: text(profile.email, 254),
    projectLocation: text(profile.installationAddress, 200)
  };
  return Object.values(contact).some(Boolean) ? contact : null;
}
