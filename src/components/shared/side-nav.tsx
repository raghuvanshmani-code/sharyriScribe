'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import Logo from './logo';
import { NAV_LINKS } from '@/lib/constants';

export default function SideNav() {
  const pathname = usePathname();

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
      </div>
    </nav>
  );
}
