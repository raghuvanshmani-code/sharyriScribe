'use client';

import React, { createContext, useState, ReactNode, useCallback } from 'react';
import type { Poem } from '@/lib/types';
import { useAuth } from '@/hooks/use-auth';
import { savePoem as savePoemToDb, getUserPoems } from '@/lib/firebase/firestore';
import { useToast } from '@/hooks/use-toast';

interface CollectionContextType {
  collection: Poem[];
  loading: boolean;
  saveShayari: (poem: Omit<Poem, 'id' | 'createdAt' | 'userId'>) => Promise<void>;
  fetchCollection: (userId: string) => Promise<void>;
  isPoemSaved: (poem: Poem) => boolean;
}

export const CollectionContext = createContext<CollectionContextType | undefined>(undefined);

export const CollectionProvider = ({ children }: { children: ReactNode }) => {
  const [collection, setCollection] = useState<Poem[]>([]);
  const [loading, setLoading] = useState(false);
  const { user } = useAuth();
  const { toast } = useToast();

  const fetchCollection = useCallback(async (userId: string) => {
    if (!userId) return;
    setLoading(true);
    try {
      const poems = await getUserPoems(userId);
      setCollection(poems);
    } catch (error) {
      console.error('Error fetching collection:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  const saveShayari = async (poemData: Omit<Poem, 'id' | 'createdAt' | 'userId'>) => {
    if (!user) {
      toast({
        variant: 'destructive',
        title: 'Not logged in',
        description: 'You must be logged in to save a shayari.',
      });
      return;
    }

    try {
      const newPoemId = await savePoemToDb(user.uid, poemData);
      const newPoem: Poem = {
        ...poemData,
        id: newPoemId,
        userId: user.uid,
        createdAt: new Date(),
      };
      setCollection(prev => [newPoem, ...prev]);
    } catch (error) {
      console.error('Error saving shayari:', error);
       toast({
        variant: 'destructive',
        title: 'Save Failed',
        description: 'Could not save your shayari. Please try again.',
      });
    }
  };

  const isPoemSaved = (poem: Poem) => {
    // Check if a poem with the same content exists in the collection
    return !!collection.find(p => p.content === poem.content);
  }

  return (
    <CollectionContext.Provider value={{ collection, loading, saveShayari, fetchCollection, isPoemSaved }}>
      {children}
    </CollectionContext.Provider>
  );
};
