'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Logo from './logo';
import { NAV_LINKS } from '@/lib/constants';
import { signOutUser } from '@/lib/firebase/auth';
import { LogOut } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';

export default function SideNav() {
  const pathname = usePathname();
  const { user } = useAuth();

  const handleSignOut = async () => {
    await signOutUser();
    // The AppLayout will handle the redirect
  };

  return (
    <nav className="hidden h-screen w-64 flex-col border-r bg-card p-4 md:flex">
      <div className="mb-8">
        <Logo />
      </div>
      <div className="flex flex-1 flex-col justify-between">
        <div className="space-y-2">
          {NAV_LINKS.map((link) => (
            <Button
              key={link.href}
              asChild
              variant={pathname === link.href ? 'secondary' : 'ghost'}
              className="w-full justify-start"
            >
              <Link href={link.href}>
                <link.icon className="mr-2 h-4 w-4" />
                {link.label}
              </Link>
            </Button>
          ))}
        </div>
        <div className="mt-auto">
           {user && (
            <div className="flex items-center gap-2 p-2">
              <Avatar className="h-8 w-8">
                <AvatarImage src={user.photoURL ?? ''} />
                <AvatarFallback>{user.displayName?.[0] || 'U'}</AvatarFallback>
              </Avatar>
              <span className="truncate text-sm font-medium">{user.displayName || 'User'}</span>
            </div>
          )}
          <Button variant="ghost" className="w-full justify-start" onClick={handleSignOut}>
            <LogOut className="mr-2 h-4 w-4" />
            Sign Out
          </Button>
        </div>
      </div>
    </nav>
  );
}
