'use client';

import React, { createContext, useEffect, useState, ReactNode } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import { auth } from '@/lib/firebase/config';
import { handleRedirectResult } from '@/lib/firebase/auth';
import { useRouter } from 'next/navigation';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isGuest: boolean;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const processRedirect = async () => {
      try {
        const { user: redirectedUser } = await handleRedirectResult();
        if (redirectedUser) {
          // If we get a user from the redirect, we can consider them logged in
          // and the onAuthStateChanged listener will also pick them up.
          // We can redirect them to the home page.
          router.push('/home');
        }
      } catch (error) {
        console.error("Error handling redirect result", error);
      }
    };
    
    processRedirect();
    
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [router]);

  const isGuest = user?.isAnonymous || false;

  return (
    <AuthContext.Provider value={{ user, loading, isGuest }}>
      {children}
    </AuthContext.Provider>
  );
};
