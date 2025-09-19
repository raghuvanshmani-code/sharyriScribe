import Link from 'next/link';
import { AppLayout } from '@/components/shared/app-layout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PenSquare } from 'lucide-react';

export default function HomePage() {
  return (
    <AppLayout>
      <div className="flex-1 space-y-4 p-4 md:p-8 pt-6">
        <div className="flex items-center justify-between space-y-2">
          <h2 className="text-3xl font-bold tracking-tight font-headline">Home</h2>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <Card className="col-span-1 lg:col-span-3">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">Welcome to ShayariScribe</CardTitle>
              <CardDescription>Your personal AI poet is ready to assist you.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-start space-y-4">
              <p>
                Unleash your creativity and craft beautiful shayari with the power of AI. Whether you're feeling romantic, sad, or just playful, we have the words for you.
              </p>
              <Button asChild>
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
