'use client';

import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, Copy } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import type { Poem } from '@/lib/types';
import { useCollection } from '@/hooks/use-collection';
import { cn } from '@/lib/utils';
import { useAuth } from '@/hooks/use-auth';
import SignUpPromptDialog from '../shared/signup-prompt-dialog';
import { useState } from 'react';

type ShayariCardProps = {
  poem: Poem;
  isSaved?: boolean;
};

export default function ShayariCard({ poem, isSaved = false }: ShayariCardProps) {
  const { toast } = useToast();
  const { saveShayari, isPoemSaved } = useCollection();
  const { isGuest } = useAuth();
  const [isSignUpPromptOpen, setIsSignUpPromptOpen] = useState(false);
  
  const saved = isSaved || isPoemSaved(poem);

  const handleSave = async () => {
    if (isGuest) {
      setIsSignUpPromptOpen(true);
      return;
    }
    saveShayari(poem);
    toast({
      title: 'Added to Collection!',
    });
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(poem.content);
    toast({ title: 'Copied to clipboard!' });
  };
  
  return (
    <>
      <Card className="flex h-full flex-col">
        <CardContent className="flex-1 p-6">
          <p className="whitespace-pre-wrap font-serif text-lg leading-relaxed">{poem.content}</p>
        </CardContent>
        <CardFooter className="flex justify-end gap-2">
          {!saved && (
              <Button variant="ghost" size="icon" onClick={handleSave}>
                <Heart className={cn("h-4 w-4", saved ? 'text-primary fill-current' : '')} />
                <span className="sr-only">Save</span>
              </Button>
          )}
           {saved && (
              <Button variant="ghost" size="icon" disabled>
                <Heart className="h-4 w-4 text-primary fill-current" />
                <span className="sr-only">Saved</span>
              </Button>
          )}
          <Button variant="ghost" size="icon" onClick={handleCopy}>
            <Copy className="h-4 w-4" />
            <span className="sr-only">Copy</span>
          </Button>
        </CardFooter>
      </Card>
      <SignUpPromptDialog open={isSignUpPromptOpen} onOpenChange={setIsSignUpPromptOpen} />
    </>
  );
}
