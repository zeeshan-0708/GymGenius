'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { Skeleton } from './ui/skeleton';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from '@/lib/firebase';

const AUTH_ROUTES = ['/login', '/signup', '/forgot-password'];

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [isVerified, setIsVerified] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      const isAuthRoute = AUTH_ROUTES.includes(pathname);
      
      if (user) {
        // User is logged in
        if (isAuthRoute) {
          router.push('/dashboard');
        } else {
          setIsVerified(true);
        }
      } else {
        // User is not logged in
        if (!isAuthRoute) {
          router.push('/login');
        } else {
          setIsVerified(true);
        }
      }
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, [router, pathname]);

  if (isLoading || !isVerified) {
    return (
        <div className="flex flex-col space-y-3 p-8 h-screen">
          <Skeleton className="h-[125px] w-full rounded-xl" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-[200px]" />
          </div>
        </div>
    )
  }

  return <>{children}</>;
}
