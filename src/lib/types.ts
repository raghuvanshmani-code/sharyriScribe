import type { FieldValue, Timestamp } from 'firebase/firestore';

export type Poem = {
  id: string;
  userId: string;
  scenario: string;
  emotion: string;
  language: string;
  keywords?: string;
  content: string;
  createdAt: Date | Timestamp | FieldValue;
};

export type UserProfile = {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL?: string | null;
  isGuest: boolean;
  createdAt?: FieldValue;
};
