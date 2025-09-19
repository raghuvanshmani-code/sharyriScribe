'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/use-auth';
import AuthFormWrapper from '@/components/auth/auth-form-wrapper';
import LoginForm from '@/components/auth/login-form';
import { Loader2 } from 'lucide-react';

export default function LoginPage() {
  const { user, loading, isGuest } = useAuth();
  const router = useRouter();

  useEffect(() => {
    // Redirect only if the user is loaded and is not a guest
    if (!loading && user && !isGuest) {
      router.push('/home');
    }
  }, [user, loading, isGuest, router]);

  // Show loader while checking auth state, but not if the user is a guest
  if (loading || (!loading && user && !isGuest)) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <AuthFormWrapper
      title="Welcome Back"
      description="Sign in to continue your poetic journey."
      footerText="Don't have an account?"
      footerLink="/signup"
      footerLinkText="Sign Up"
    >
      <LoginForm />
    </AuthFormWrapper>
  );
}
