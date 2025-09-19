'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/hooks/use-auth';
import { getUserPoems } from '@/lib/firebase/firestore';
import type { Poem } from '@/lib/types';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Button } from '../ui/button';
import { Loader2, HeartCrack } from 'lucide-react';
import ShayariCard from './shayari-card';

export default function ShayariCollection() {
  const { user, isGuest, loading } = useAuth();
  const [poems, setPoems] = useState<Poem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (user && !isGuest) {
      setIsLoading(true);
      getUserPoems(user.uid)
        .then(setPoems)
        .finally(() => setIsLoading(false));
    } else {
        setIsLoading(false);
    }
  }, [user, isGuest]);

  if (loading || isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  if (isGuest) {
    return (
      <Alert>
        <AlertTitle className="font-headline text-xl">Save Your Creations</AlertTitle>
        <AlertDescription className="mt-2 flex flex-col items-start gap-4">
          <p>
            Create a free account to permanently save your favorite shayaris to your personal collection.
          </p>
          <Button asChild>
            <Link href="/signup">Create Account</Link>
          </Button>
        </AlertDescription>
      </Alert>
    );
  }

  if (poems.length === 0) {
    return (
        <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-12 text-center">
            <HeartCrack className="mx-auto h-12 w-12 text-muted-foreground" />
            <h3 className="mt-4 text-lg font-semibold">No Shayaris Saved Yet</h3>
            <p className="mb-4 mt-2 text-sm text-muted-foreground">
                Your collection is empty. Start creating to save your favorites.
            </p>
            <Button asChild>
                <Link href="/new">Create a Shayari</Link>
            </Button>
        </div>
    )
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {poems.map((poem) => (
        <ShayariCard 
            key={poem.id} 
            content={poem.content}
            scenario={poem.scenario}
            emotion={poem.emotion}
            keywords={poem.keywords}
            isSaved={true}
        />
      ))}
    </div>
  );
}
