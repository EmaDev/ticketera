
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Ticket, PlusSquare, User } from 'lucide-react';
import { SegurarseLogo } from '@/components/segurarse-logo';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

export function MainSidebar() {
  const pathname = usePathname();

  const menuItems = [
    { href: '/dashboard', label: 'Panel', icon: Home },
    { href: '/tickets/new', label: 'Nuevo Ticket', icon: PlusSquare },
    { href: '/profile', label: 'Perfil', icon: User },
  ];

  return (
    <div className="hidden border-r bg-primary text-primary-foreground md:block">
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-14 items-center border-b border-primary-foreground/20 px-4 lg:h-[60px] lg:px-6">
          <Link href="/" className="flex items-center gap-2 font-semibold text-primary-foreground">
            <SegurarseLogo className="h-8" />
          </Link>
        </div>
        <div className="flex-1">
          <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            {menuItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-primary-foreground/80 transition-all hover:bg-primary-foreground/10 hover:text-primary-foreground',
                  pathname === item.href && 'bg-primary-foreground/10 text-primary-foreground'
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
}
