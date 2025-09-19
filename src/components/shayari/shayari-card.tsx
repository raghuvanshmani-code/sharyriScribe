'use client';

import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { savePoem } from '@/lib/firebase/firestore';

type ShayariCardProps = {
  content: string;
  scenario: string;
  emotion: string;
  keywords?: string;
  isSaved?: boolean;
};

export default function ShayariCard({ content, scenario, emotion, keywords, isSaved = false }: ShayariCardProps) {
  const { toast } = useToast();

  const handleSave = async () => {
    // This is a placeholder for when auth is re-enabled.
    // For now, we'll just show a toast message.
    toast({
      title: 'Save Feature',
      description: 'User authentication is required to save shayaris.',
    });
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(content);
    toast({ title: 'Copied to clipboard!' });
  };
  
  return (
    <>
      <Card className="flex h-full flex-col">
        <CardContent className="flex-1 p-6">
          <p className="whitespace-pre-wrap font-serif text-lg leading-relaxed">{content}</p>
        </CardContent>
        <CardFooter className="flex justify-end gap-2">
          {!isSaved && (
              <Button variant="ghost" size="icon" onClick={handleSave}>
                <Heart className="h-4 w-4" />
                <span className="sr-only">Save</span>
              </Button>
          )}
          <Button variant="ghost" size="icon" onClick={handleCopy}>
            <Copy className="h-4 w-4" />
            <span className="sr-only">Copy</span>
          </Button>
        </CardFooter>
      </Card>
    </>
  );
}
