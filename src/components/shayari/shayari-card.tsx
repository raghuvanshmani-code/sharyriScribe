'use client';

import { useState } from 'react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, Share2, Copy } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { useToast } from '@/hooks/use-toast';
import { savePoem } from '@/lib/firebase/firestore';
import SignUpPromptDialog from '../shared/signup-prompt-dialog';

type ShayariCardProps = {
  content: string;
  scenario: string;
  emotion: string;
  keywords?: string;
  isSaved?: boolean;
};

export default function ShayariCard({ content, scenario, emotion, keywords, isSaved = false }: ShayariCardProps) {
  const { user, isGuest } = useAuth();
  const { toast } = useToast();
  const [showSignUpPrompt, setShowSignUpPrompt] = useState(false);

  const handleSave = async () => {
    if (isGuest) {
      setShowSignUpPrompt(true);
      return;
    }
    if (user) {
      try {
        await savePoem(user.uid, { content, scenario, emotion, keywords });
        toast({
          title: 'Shayari Saved!',
          description: 'It has been added to your collection.',
        });
      } catch (error) {
        toast({
          variant: 'destructive',
          title: 'Save failed',
          description: 'Could not save the shayari. Please try again.',
        });
      }
    }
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
          {/* <Button variant="ghost" size="icon">
            <Share2 className="h-4 w-4" />
            <span className="sr-only">Share</span>
          </Button> */}
        </CardFooter>
      </Card>
      <SignUpPromptDialog open={showSignUpPrompt} onOpenChange={setShowSignUpPrompt} />
    </>
  );
}
