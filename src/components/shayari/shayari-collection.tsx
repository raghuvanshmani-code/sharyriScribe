'use client';

import Link from 'next/link';
import { Button } from '../ui/button';
import { HeartCrack } from 'lucide-react';
import { useCollection } from '@/hooks/use-collection';
import ShayariCard from './shayari-card';

export default function ShayariCollection() {
  const { collection } = useCollection();

  if (collection.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-12 text-center">
          <HeartCrack className="mx-auto h-12 w-12 text-muted-foreground" />
          <h3 className="mt-4 text-lg font-semibold">No Shayaris Saved Yet</h3>
          <p className="mb-4 mt-2 text-sm text-muted-foreground">
              Click the heart icon on a shayari to add it to your collection.
          </p>
          <Button asChild>
              <Link href="/new">Create a Shayari</Link>
          </Button>
      </div>
    );
  }

  return (
     <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {collection.map((poem) => (
          <ShayariCard
            key={poem.id}
            poem={poem}
            isSaved={true}
          />
        ))}
      </div>
  )
}
