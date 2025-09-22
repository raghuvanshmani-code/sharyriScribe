import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithRedirect,
  getRedirectResult,
  GoogleAuthProvider,
  signOut,
  signInAnonymously,
  updateProfile as updateFirebaseProfile,
  type User,
} from 'firebase/auth';
import { doc, getDoc, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from './config';
import type { UserProfile } from '../types';

const googleProvider = new GoogleAuthProvider();

export const signInWithGoogle = async () => {
  try {
    await signInWithRedirect(auth, googleProvider);
    // No user returned here, we'll get it after redirect
    return { error: null };
  } catch (error) {
    return { error };
  }
};

export const handleRedirectResult = async () => {
   try {
    const result = await getRedirectResult(auth);
    if (result && result.user) {
      const user = result.user;
      await createUserProfile(user);
      return { user, error: null };
    }
    return { user: null, error: null };
  } catch (error) {
    return { user: null, error };
  }
}

export const signUpWithEmail = async (email: string, password: string, displayName: string) => {
  try {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    const user = result.user;
    await updateFirebaseProfile(user, { displayName });
    await createUserProfile(user, { displayName });
    return { user };
  } catch (error) {
    return { error };
  }
};

export const signInWithEmail = async (email: string, password: string) => {
  try {
    const result = await signInWithEmailAndPassword(auth, email, password);
    return { user: result.user };
  } catch (error) {
    return { error };
  }
};

export const signInAsGuest = async () => {
  try {
    const result = await signInAnonymously(auth);
    const user = result.user;
    await createUserProfile(user, { isGuest: true });
    return { user };
  } catch (error) {
    return { error };
  }
};


export const signOutUser = async () => {
  try {
    await signOut(auth);
    return { success: true };
  } catch (error) {
    return { error };
  }
};

export const createUserProfile = async (
  user: User,
  additionalData: Partial<UserProfile> = {}
) => {
  const userRef = doc(db, `users/${user.uid}`);
  const docSnap = await getDoc(userRef);
  if (!docSnap.exists()) {
    const profileData: UserProfile = {
      uid: user.uid,
      email: user.email,
      displayName: user.displayName || additionalData.displayName || 'Anonymous Poet',
      photoURL: user.photoURL,
      isGuest: user.isAnonymous,
      createdAt: serverTimestamp(),
      ...additionalData,
    };
    await setDoc(userRef, { profile: profileData });
  }
};
