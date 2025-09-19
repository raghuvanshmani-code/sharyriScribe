'use client';

import Link from 'next/link';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import { Button } from '../ui/button';
import { HeartCrack } from 'lucide-react';

export default function ShayariCollection() {

  return (
    <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-12 text-center">
        <HeartCrack className="mx-auto h-12 w-12 text-muted-foreground" />
        <h3 className="mt-4 text-lg font-semibold">No Shayaris Saved Yet</h3>
        <p className="mb-4 mt-2 text-sm text-muted-foreground">
            The collection feature is available for logged-in users.
        </p>
        <Button asChild>
            <Link href="/new">Create a Shayari</Link>
        </Button>
    </div>
  );
}
