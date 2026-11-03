import type { User } from 'firebase/auth';

export const ADMIN_EMAILS = [
  'makbelcj@gmail.com',
  'admin@demaqdigital.com',
  'admin@demaq.com'
];

export function isAdminUser(user: Pick<User, 'email' | 'emailVerified'> | null): boolean {
  return Boolean(
    user?.emailVerified &&
    user.email &&
    ADMIN_EMAILS.includes(user.email.trim().toLowerCase())
  );
}
