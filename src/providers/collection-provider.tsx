'use client';

import React, { createContext, useState, ReactNode } from 'react';
import type { Poem } from '@/lib/types';

interface CollectionContextType {
  collection: Poem[];
  saveShayari: (poem: Poem) => void;
  isPoemSaved: (poem: Poem) => boolean;
}

export const CollectionContext = createContext<CollectionContextType>({
  collection: [],
  saveShayari: () => {},
  isPoemSaved: () => false,
});

export const CollectionProvider = ({ children }: { children: ReactNode }) => {
  const [collection, setCollection] = useState<Poem[]>([]);

  const saveShayari = (poem: Poem) => {
    // Avoid duplicates
    if (!collection.find(p => p.id === poem.id)) {
      setCollection(prevCollection => [...prevCollection, poem]);
    }
  };

  const isPoemSaved = (poem: Poem) => {
    return !!collection.find(p => p.id === poem.id);
  }

  return (
    <CollectionContext.Provider value={{ collection, saveShayari, isPoemSaved }}>
      {children}
    </CollectionContext.Provider>
  );
};
