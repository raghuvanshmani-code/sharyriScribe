'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Logo from './logo';
import { NAV_LINKS } from '@/lib/constants';
import { useAuth } from '@/hooks/use-auth';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { User } from 'lucide-react';

export default function SideNav() {
  const pathname = usePathname();
  const { user } = useAuth();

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
           <Button asChild variant="ghost" className="w-full justify-start">
              <Link href="/profile">
                  <Avatar className="mr-2 h-8 w-8">
                      <AvatarImage src={user?.photoURL || undefined} alt={user?.displayName || 'User'} />
                      <AvatarFallback>
                        <User className="h-4 w-4" />
                      </AvatarFallback>
                  </Avatar>
                  <span>{user?.displayName || 'Profile'}</span>
              </Link>
            </Button>
        </div>
      </div>
    </nav>
  );
}
