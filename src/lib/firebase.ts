import { initializeApp, getApps, getApp } from 'firebase/app';
import { initializeAppCheck, ReCaptchaV3Provider } from 'firebase/app-check';
import {
  getAuth,
  GoogleAuthProvider,
  signInWithPopup,
  signOut,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInAnonymously,
  updateProfile,
  onAuthStateChanged,
  type User
} from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  collection,
  query,
  where,
  onSnapshot,
  getDocs,
  serverTimestamp
} from 'firebase/firestore';
import firebaseConfig from '../../firebase-applet-config.json';

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Firestore rules reject public quote/maintenance submissions without an App Check token,
// so App Check must be initialized before any Firestore call.
const appCheckSiteKey = (import.meta.env.VITE_RECAPTCHA_V3_SITE_KEY || firebaseConfig.recaptchaSiteKey || '').trim();
if (typeof window !== 'undefined') {
  const debugToken = import.meta.env.VITE_APPCHECK_DEBUG_TOKEN;
  if (import.meta.env.DEV && debugToken) {
    (self as unknown as { FIREBASE_APPCHECK_DEBUG_TOKEN?: string | boolean }).FIREBASE_APPCHECK_DEBUG_TOKEN =
      debugToken === 'true' ? true : debugToken;
  }
  if (appCheckSiteKey && !appCheckSiteKey.startsWith('YOUR_')) {
    try {
      initializeAppCheck(app, {
        provider: new ReCaptchaV3Provider(appCheckSiteKey),
        isTokenAutoRefreshEnabled: true
      });
    } catch (error) {
      console.warn('Firebase App Check could not be initialized:', error);
    }
  } else if (import.meta.env.PROD) {
    console.warn('VITE_RECAPTCHA_V3_SITE_KEY is not set: quote and maintenance submissions will be rejected by Firestore rules.');
  }
}

export const isAppCheckConfigured = Boolean(appCheckSiteKey) && !appCheckSiteKey.startsWith('YOUR_');

// CRITICAL: The app requires firestoreDatabaseId for custom provisioned databases
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

// Re-export Firestore primitives
export {
  doc,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  collection,
  query,
  where,
  onSnapshot,
  getDocs,
  serverTimestamp
};

// Re-export Auth primitives
export { onAuthStateChanged, type User };

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo: auth.currentUser?.providerData?.map(provider => ({
        providerId: provider.providerId,
        email: provider.email,
      })) || []
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

export async function loginWithGoogle() {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    return result.user;
  } catch (error: any) {
    const code = error?.code || '';
    const msg = error?.message || '';
    console.warn('Google sign-in error:', code, msg);

    let friendly = 'Google sign-in failed. Please use Email/Password sign-in or check Firebase Authentication settings.';
    if (code === 'auth/internal-error' || msg.includes('internal-error')) {
      friendly = 'Google Sign-In encountered an internal error or popup restriction in this preview iframe. Please sign in using Email/Password.';
    } else if (code === 'auth/popup-closed-by-user') {
      friendly = 'Google sign-in popup was closed before completing.';
    } else if (code === 'auth/unauthorized-domain') {
      friendly = 'This domain is not authorized in Firebase Console -> Authentication -> Settings -> Authorized domains.';
    }

    const customErr = new Error(friendly);
    (customErr as any).code = code;
    throw customErr;
  }
}

export const signInWithGoogle = loginWithGoogle;

export async function signInWithEmail(email: string, pass: string) {
  return await signInWithEmailAndPassword(auth, email, pass);
}

export async function registerWithEmail(email: string, pass: string, displayName?: string) {
  const cred = await createUserWithEmailAndPassword(auth, email, pass);
  if (displayName && cred.user) {
    try {
      await updateProfile(cred.user, { displayName });
    } catch {
      // Ignore profile update failure
    }
  }
  return cred;
}

export async function signInGuest(displayName = 'Valued Client') {
  const cred = await signInAnonymously(auth);
  if (displayName && cred.user) {
    try {
      await updateProfile(cred.user, { displayName });
    } catch {
      // Ignore profile update failure
    }
  }
  return cred;
}

export async function logoutUser() {
  try {
    await signOut(auth);
  } catch (error) {
    console.error('Sign-out error:', error);
    throw error;
  }
}
