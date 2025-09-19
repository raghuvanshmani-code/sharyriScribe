import Link from 'next/link';
import { AppLayout } from '@/components/shared/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PenSquare } from 'lucide-react';

const FeatherIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M20.24 12.24a6 6 0 0 0-8.49-8.49L5 10.5V19h8.5z" />
    <path d="m18 13.5-4.5 4.5" />
    <path d="m15 11-4.5 4.5" />
    <path d="m12 8.5-4.5 4.5" />
    <path d="m22 2-4.5 4.5" />
  </svg>
);


export default function HomePage() {
  return (
    <AppLayout>
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <div className="flex items-center justify-between space-y-2">
          <h2 className="text-3xl font-bold tracking-tight font-headline">Home</h2>
        </div>

        <div className="grid gap-8">
          <Card className="col-span-1 lg:col-span-3 border-primary/20 bg-gradient-to-br from-card to-secondary/30 relative overflow-hidden">
             <div className="absolute -top-10 -right-10 text-primary/10">
                <FeatherIcon className="w-48 h-48" />
             </div>
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Welcome to ShayariScribe</CardTitle>
              <CardDescription>Your personal AI poet is ready to craft verses for you.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-start space-y-4">
              <p className="max-w-prose">
                Unleash your creativity and compose beautiful shayari with the power of AI. Whether you're feeling romantic, melancholic, or just playful, we have the words for your heart's expression.
              </p>
              <Button asChild className="shadow-lg shadow-primary/20">
                <Link href="/new">
                  <PenSquare className="mr-2 h-4 w-4" />
                  Create New Shayari
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}
