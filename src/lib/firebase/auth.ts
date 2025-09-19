import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  signInAnonymously,
  updateProfile as updateFirebaseProfile,
  type User,
} from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from './config';
import type { UserProfile } from '../types';

const googleProvider = new GoogleAuthProvider();

export const signInWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, googleProvider);
    const user = result.user;
    // Create user profile if it doesn't exist
    await createUserProfile(user, { isGuest: false });
    return { user };
  } catch (error) {
    return { error };
  }
};

export const signUpWithEmail = async (email: string, password: string, displayName: string) => {
  try {
    const result = await createUserWithEmailAndPassword(auth, email, password);
    const user = result.user;
    await updateFirebaseProfile(user, { displayName });
    await createUserProfile(user, { displayName, isGuest: false });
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
  additionalData: Partial<UserProfile>
) => {
  const userRef = doc(db, `users/${user.uid}`);
  const profileData: UserProfile = {
    uid: user.uid,
    email: user.email,
    displayName: user.displayName || additionalData.displayName || 'Anonymous Poet',
    isGuest: user.isAnonymous,
    ...additionalData,
  };
  await setDoc(userRef, { profile: profileData }, { merge: true });
};
