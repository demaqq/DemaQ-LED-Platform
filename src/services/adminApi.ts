import { auth } from '../lib/firebase';
import { isAdminUser } from '../lib/adminAccess';

export async function fetchAdminApi(path: string, init: RequestInit = {}): Promise<Response> {
  const user = auth.currentUser;
  if (!user || !isAdminUser(user)) {
    throw new Error('A verified administrator account is required.');
  }

  const token = await user.getIdToken();
  const headers = new Headers(init.headers);
  headers.set('Authorization', `Bearer ${token}`);

  return fetch(path, { ...init, headers });
}
