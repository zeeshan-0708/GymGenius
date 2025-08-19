'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Menu, LayoutDashboard, PlusSquare, LineChart, User, CalendarDays, Bot } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ModeToggle } from '../mode-toggle';

const navItems = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/log-workout', label: 'Log Workout', icon: PlusSquare },
  { href: '/workout-plan', label: 'Workout Plan', icon: CalendarDays },
  { href: '/progress', label: 'Progress', icon: LineChart },
  { href: '/ai-coach', label: 'AI Coach', icon: Bot },
  { href: '/profile', label: 'Profile', icon: User },
];

export function Header() {
  const pathname = usePathname();

  const navLinks = (
    <nav className="grid gap-2 text-lg font-medium">
      {navItems.map((item) => (
        <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
              pathname === item.href && "text-primary bg-muted"
            )}
          >
            <item.icon className="h-4 w-4" />
            {item.label}
        </Link>
      ))}
    </nav>
  );

  return (
    <header className="sticky top-0 z-50 flex h-20 items-center gap-4 border-b bg-primary px-4 md:px-6">
       <Link href="/dashboard" className="flex items-center gap-2 font-semibold text-primary-foreground text-xl">
        <Logo className="h-7 w-7" />
        <span className="">Gym Genius</span>
      </Link>
      
      <div className="flex w-full items-center gap-4 md:ml-auto md:gap-2 lg:gap-4">
          <div className="ml-auto flex items-center gap-3">
            <ModeToggle />
            <nav className="hidden md:flex items-center gap-1">
                {navItems.map((item) => (
                    <Link
                        key={item.href}
                        href={item.href}
                        title={item.label}
                        className={cn(
                            'flex h-10 w-10 items-center justify-center rounded-lg text-primary-foreground transition-colors hover:bg-primary/20',
                            pathname === item.href ? 'bg-primary/20' : ''
                        )}
                        >
                        <item.icon className="h-5 w-5" />
                        <span className="sr-only">{item.label}</span>
                    </Link>
                ))}
            </nav>
          </div>

          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="shrink-0 md:hidden ml-auto hover:bg-primary/90 text-primary-foreground h-10 w-10">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left">
                <div className="flex h-full max-h-screen flex-col gap-2">
                    <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
                        <Link href="/" className="flex items-center gap-2 font-semibold">
                        <Logo className="h-6 w-6" />
                        <span className="">Gym Genius</span>
                        </Link>
                    </div>
                    <div className="flex-1">
                        {navLinks}
                    </div>
                </div>
            </SheetContent>
          </Sheet>
      </div>

    </header>
  );
}
