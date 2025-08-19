
'use client';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function OnboardingPage() {
  const router = useRouter();

  useEffect(() => {
    // For this template, we'll just redirect to the dashboard.
    // In a real app, you might show this screen only once.
    router.push('/dashboard');
  }, [router]);
  
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center bg-background p-8 text-center">
       <h1 className="text-4xl font-bold">Loading Fitness App...</h1>
    </div>
  );
}
