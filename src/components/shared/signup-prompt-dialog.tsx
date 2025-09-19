import Link from 'next/link';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '../ui/button';

type SignUpPromptDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export default function SignUpPromptDialog({ open, onOpenChange }: SignUpPromptDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="font-headline text-2xl">Unlock All Features</DialogTitle>
          <DialogDescription>
            Create a free account to save your shayaris, upload images, and enjoy unlimited access.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="sm:justify-start">
          <Button asChild>
            <Link href="/signup">Create Account</Link>
          </Button>
          <Button variant="ghost" onClick={() => onOpenChange(false)}>
            Maybe Later
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
