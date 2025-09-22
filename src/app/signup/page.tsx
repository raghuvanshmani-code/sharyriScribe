'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import AuthFormWrapper from '@/components/auth/auth-form-wrapper';
import SignUpForm from '@/components/auth/signup-form';
import { Loader2 } from 'lucide-react';

export default function SignUpPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push('/home');
    }
  }, [user, loading, router]);
  
  if (loading || (!loading && user)) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <AuthFormWrapper
      title="Join ShayariScribe"
      description="Create an account to save your creations and unlock all features."
      footerText="Already have an account?"
      footerLink="/login"
      footerLinkText="Log In"
    >
      <SignUpForm />
    </AuthFormWrapper>
  );
}
