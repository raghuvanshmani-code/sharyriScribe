import {
  doc,
  getDoc,
  setDoc,
  addDoc,
  collection,
  query,
  getDocs,
  serverTimestamp,
  orderBy,
  Timestamp,
} from 'firebase/firestore';
import { db } from './config';
import type { UserProfile, Poem } from '../types';

// Firestore data converters
const poemConverter = {
  toFirestore: (poem: Omit<Poem, 'id' | 'createdAt'>) => {
    return {
      ...poem,
      createdAt: serverTimestamp(),
    };
  },
  fromFirestore: (snapshot: any, options: any): Poem => {
    const data = snapshot.data(options);
    return {
      id: snapshot.id,
      ...data,
      createdAt: (data.createdAt as Timestamp)?.toDate() || new Date(),
    } as Poem;
  },
};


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

export const savePoem = async (userId: string, poemData: Omit<Poem, 'id' | 'createdAt'>) => {
  const poemsCollectionRef = collection(db, `users/${userId}/poems`).withConverter(poemConverter);
  const docRef = await addDoc(poemsCollectionRef, poemData);
  return docRef.id;
};

export const getUserPoems = async (userId: string): Promise<Poem[]> => {
  const poems: Poem[] = [];
  const poemsCollectionRef = collection(db, `users/${userId}/poems`).withConverter(poemConverter);
  const q = query(poemsCollectionRef, orderBy('createdAt', 'desc'));
  const querySnapshot = await getDocs(q);
  querySnapshot.forEach((doc) => {
    poems.push(doc.data());
  });
  return poems;
};
