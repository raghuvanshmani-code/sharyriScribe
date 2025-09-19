import type { Timestamp } from 'firebase/firestore';

export type UserProfile = {
  uid: string;
  displayName: string;
  email: string | null;
  age?: number;
  preferredLanguage?: 'English' | 'Hindi' | 'Urdu';
  writingStyle?: 'Modern' | 'Romantic' | 'Sad' | 'Classical' | 'Fun/Playful';
  isGuest: boolean;
};

export type Poem = {
  id: string;
  userId: string;
  scenario: string;
  emotion: string;
  keywords?: string;
  content: string;
  createdAt: Timestamp;
};
