
'use client';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useAuth } from '@/hooks/use-auth';
import { Loader2 } from 'lucide-react';

export default function OnboardingPage() {
  const router = useRouter();
  const { user, isAuthLoaded } = useAuth();

  useEffect(() => {
    if (isAuthLoaded) {
      if (user) {
        router.push('/dashboard');
      } else {
        router.push('/login');
      }
    }
  }, [user, isAuthLoaded, router]);
  
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-background p-8 text-center">
       <Loader2 className="h-8 w-8 animate-spin text-primary" />
    </div>
  );
}
