import {
  doc,
  getDoc,
  setDoc,
  addDoc,
  collection,
  query,
  where,
  getDocs,
  serverTimestamp,
  orderBy,
} from 'firebase/firestore';
import { db } from './config';
import type { UserProfile, Poem } from '../types';

export const getUserProfile = async (userId: string): Promise<UserProfile | null> => {
  const userRef = doc(db, `users/${userId}`);
  const docSnap = await getDoc(userRef);
  if (docSnap.exists()) {
    return docSnap.data().profile as UserProfile;
  }
  return null;
};

export const updateUserProfile = async (userId: string, data: Partial<UserProfile>) => {
  const userRef = doc(db, `users/${userId}`);
  await setDoc(userRef, { profile: data }, { merge: true });
};

export const savePoem = async (userId: string, poemData: Omit<Poem, 'id' | 'createdAt' | 'userId'>) => {
  const poemsCollectionRef = collection(db, `users/${userId}/poems`);
  await addDoc(poemsCollectionRef, {
    ...poemData,
    userId,
    createdAt: serverTimestamp(),
  });
};

export const getUserPoems = async (userId: string): Promise<Poem[]> => {
  const poems = [];
  const poemsCollectionRef = collection(db, `users/${userId}/poems`);
  const q = query(poemsCollectionRef, orderBy('createdAt', 'desc'));
  const querySnapshot = await getDocs(q);
  for (const doc of querySnapshot.docs) {
    poems.push({ id: doc.id, ...doc.data() } as Poem);
  }
  return poems;
};
