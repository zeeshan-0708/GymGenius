
'use client';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function OnboardingPage() {
  return (
    <div className="relative min-h-screen flex flex-col justify-end bg-cover bg-center p-8" style={{ backgroundImage: "url('https://placehold.co/1080x1920.png')" }} data-ai-hint="fitness workout couple">
      <div className="absolute inset-0 bg-black/40 z-0"></div>
      <div className="relative z-10 space-y-4 text-white text-center">
        <h1 className="text-4xl font-bold">
          Wherever You Are <br /> <span className="text-primary">Health</span> Is Number One
        </h1>
        <p className="text-base text-gray-300">
          There is no instant way to a healthy life
        </p>
        <div className="w-16 h-1 bg-primary mx-auto rounded-full my-4"></div>
        <Button asChild size="lg" className="w-full !bg-white !text-black font-bold text-lg rounded-full">
          <Link href="/dashboard">
            Get Started
          </Link>
        </Button>
      </div>
    </div>
  );
}
