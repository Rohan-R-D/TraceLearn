import { initializeApp, getApps, getApp } from 'firebase/app';
import { 
  getAuth, 
  signInWithPopup, 
  GoogleAuthProvider, 
  GithubAuthProvider,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut as firebaseSignOut
} from 'firebase/auth';
import { verifyToken } from './api/auth';
import { useUserStore } from '../store/userStore';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || 'dummy-key',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || 'dummy-domain',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || 'dummy-project',
};

// Only initialize if we have a real key or just always initialize with defaults 
// to avoid breaking the export, but AuthGuard will handle the skip logic.
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);

const googleProvider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider();

const resolveUser = async () => {
  try {
    const profile = await verifyToken();
    useUserStore.getState().setProfile(profile);
  } catch (error) {
    console.error('Failed to verify token', error);
  }
};

export const signInWithGoogle = async () => {
  if (!process.env.NEXT_PUBLIC_FIREBASE_API_KEY) return { user: { uid: 'mock' } };
  const result = await signInWithPopup(auth, googleProvider);
  await resolveUser();
  return result;
};

export const signInWithGithub = async () => {
  const result = await signInWithPopup(auth, githubProvider);
  await resolveUser();
  return result;
};

export const signInWithEmail = async (email: string, pass: string) => {
  const result = await signInWithEmailAndPassword(auth, email, pass);
  await resolveUser();
  return result;
};

export const registerWithEmail = async (email: string, pass: string) => {
  const result = await createUserWithEmailAndPassword(auth, email, pass);
  await resolveUser();
  return result;
};

export const signOut = async () => {
  if (process.env.NEXT_PUBLIC_FIREBASE_API_KEY) {
    await firebaseSignOut(auth);
  }
  useUserStore.getState().clearUser();
};
