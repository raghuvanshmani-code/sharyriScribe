import Link from 'next/link';
import { PencilRuler } from 'lucide-react';

export default function Logo() {
  return (
    <Link href="/home" className="flex items-center gap-2">
      <PencilRuler className="h-8 w-8 text-primary" />
      <h1 className="text-2xl font-bold text-foreground font-headline">ShayariScribe</h1>
    </Link>
  );
}
