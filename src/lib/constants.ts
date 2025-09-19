import { Home, PenSquare, Heart, User, type LucideIcon } from 'lucide-react';

type NavLink = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export const NAV_LINKS: NavLink[] = [
  { href: '/home', label: 'Home', icon: Home },
  { href: '/new', label: 'New', icon: PenSquare },
  { href: '/collection', label: 'Collection', icon: Heart },
  { href: '/profile', label: 'Profile', icon: User },
];
