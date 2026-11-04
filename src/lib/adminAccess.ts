import type { User } from 'firebase/auth';

export const ADMIN_EMAILS = [
  'makbelcj@gmail.com',
  'admin@demaqdigital.com',
  'admin@demaq.com'
];

export function isAdminUser(user: Pick<User, 'email' | 'emailVerified'> | null): boolean {
  if (!user?.email) return false;
  const normalized = user.email.trim().toLowerCase();
  if (!ADMIN_EMAILS.includes(normalized)) return false;
  // Allow local development/testing without email verification; production still requires verified admin emails.
  if (typeof window !== 'undefined') {
    const hostname = window.location.hostname;
    if (hostname === 'localhost' || hostname === '127.0.0.1' || hostname.endsWith('.local')) {
      return true;
    }
  }
  return user.emailVerified === true;
}
