'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/hooks/use-auth';
import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { getUserProfile, updateUserProfile as updateProfileInDb } from '@/lib/firebase/firestore';
import { useToast } from '@/hooks/use-toast';
import type { UserProfile } from '@/lib/types';
import { signOutUser } from '@/lib/firebase/auth';
import { useRouter } from 'next/navigation';

const profileSchema = z.object({
  displayName: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email(),
});

export default function ProfileForm() {
  const { user, isGuest } = useAuth();
  const [isLoading, setIsLoading] = useState(false);
  const [isFetchingProfile, setIsFetchingProfile] = useState(true);
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<z.infer<typeof profileSchema>>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      displayName: '',
      email: '',
    },
  });

  useEffect(() => {
    async function fetchProfile() {
      if (user) {
        setIsFetchingProfile(true);
        const profile = await getUserProfile(user.uid);
        if (profile) {
          form.reset({
            displayName: profile.displayName || '',
            email: profile.email || '',
          });
        }
        setIsFetchingProfile(false);
      }
    }
    if (!isGuest) {
      fetchProfile();
    } else {
       setIsFetchingProfile(false);
       form.reset({
         displayName: 'Guest User',
         email: 'No email for guest',
       })
    }
  }, [user, form, isGuest]);
  

  async function onSubmit(values: z.infer<typeof profileSchema>) {
    if (!user || isGuest) return;
    setIsLoading(true);
    try {
      const profileData: Partial<UserProfile> = {
        displayName: values.displayName,
      };
      await updateProfileInDb(user.uid, profileData);
      toast({
        title: 'Profile Updated',
        description: 'Your preferences have been saved.',
      });
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Update Failed',
        description: 'Could not update your profile. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  const handleSignOut = async () => {
    await signOutUser();
    router.push('/login');
  }

  if (isFetchingProfile) {
    return <div className="flex justify-center"><Loader2 className="h-8 w-8 animate-spin" /></div>;
  }
  
  if (isGuest) {
     return (
       <div className="space-y-4">
         <p className="text-muted-foreground">You are currently browsing as a guest. Sign up to save your profile and collection.</p>
         <div className="flex space-x-2">
            <Button onClick={() => router.push('/signup')}>Sign Up</Button>
            <Button variant="secondary" onClick={handleSignOut}>Switch Account</Button>
         </div>
       </div>
     )
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <FormField
          control={form.control}
          name="displayName"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Display Name</FormLabel>
              <FormControl>
                <Input placeholder="Your Poet Name" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input type="email" {...field} disabled />
              </FormControl>
               <FormMessage />
            </FormItem>
          )}
        />
        <div className="flex space-x-2">
          <Button type="submit" disabled={isLoading}>
            {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Save Changes
          </Button>
          <Button variant="outline" onClick={handleSignOut}>
            Sign Out
          </Button>
        </div>
      </form>
    </Form>
  );
}
