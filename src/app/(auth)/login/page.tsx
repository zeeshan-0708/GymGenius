
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, Mail, Lock } from 'lucide-react';
import { authService } from '@/lib/auth-service';

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true);
    try {
      await authService.signInWithGoogle();
      toast({
          title: 'Login Successful',
          description: 'Welcome back!',
      });
      router.push('/dashboard');
    } catch (error: any) {
      toast({
        variant: 'destructive',
        title: 'Google Sign-In Failed',
        description: error.message || 'An unexpected error occurred.',
      });
    } finally {
        setIsGoogleLoading(false);
    }
  };
  
  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast({
        variant: 'destructive',
        title: 'Missing Fields',
        description: 'Please enter both email and password.',
      });
      return;
    }
    setIsLoading(true);
    try {
        await authService.signInWithEmail(email, password);
        toast({
            title: 'Login Successful',
            description: 'Welcome back!',
        });
        router.push('/dashboard');
    } catch (error: any) {
         toast({
            variant: 'destructive',
            title: 'Invalid Credentials',
            description: 'The email or password you entered is incorrect.',
        });
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background p-4">
      <div className="relative w-full max-w-4xl flex flex-col md:flex-row bg-card rounded-2xl shadow-2xl overflow-hidden">
        <div className="w-full md:w-1/2 p-8 flex flex-col justify-center">
            <h1 className="text-3xl font-bold mb-2 text-foreground">Welcome Back!</h1>
            <p className="text-muted-foreground mb-8">
                Enter your credentials to access your account.
            </p>

            <form onSubmit={handleSignIn} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="m@example.com" 
                    required 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading || isGoogleLoading}
                    className="pl-10"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center">
                  <Label htmlFor="password">Password</Label>
                  <Link href="/forgot-password" className="ml-auto inline-block text-sm text-primary hover:underline">
                    Forgot your password?
                  </Link>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                  <Input 
                    id="password" 
                    type="password" 
                    required 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isLoading || isGoogleLoading}
                    className="pl-10"
                  />
                </div>
              </div>
              <Button type="submit" className="w-full" disabled={isLoading || isGoogleLoading}>
                {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                Login
              </Button>
            </form>

            <div className="relative my-8">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-card px-2 text-muted-foreground">
                    Or continue with
                  </span>
                </div>
            </div>

            <Button variant="outline" className="w-full" onClick={handleGoogleSignIn} disabled={isLoading || isGoogleLoading}>
              {isGoogleLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : (
                 <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24">
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M21.9999 12.2159C21.9999 11.3977 21.925 10.5909 21.7841 9.80682H12.2158V14.2841H17.8181C17.5817 15.7727 16.7158 17.0682 15.3294 17.9773V20.5795H19.0453C20.8976 18.9091 21.9999 16.2955 21.9999 12.2159Z"
                    fill="#4285F4"
                  />
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12.2158 22.0001C15.1135 22.0001 17.5681 21.0569 19.0453 19.5796L15.3294 16.9773C14.3863 17.6137 13.1931 18.0001 12.2158 18.0001C9.61354 18.0001 7.42036 16.2841 6.64195 13.9773H2.79532V16.6705C4.54536 20.0228 8.13627 22.0001 12.2158 22.0001Z"
                    fill="#34A853"
                  />
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M6.64205 13.9772C6.38646 13.2386 6.24555 12.4545 6.24555 11.6477C6.24555 10.8409 6.38646 10.0568 6.64205 9.31818V6.625H2.79541C2.04545 8.14773 1.63636 9.84091 1.63636 11.6477C1.63636 13.4545 2.04545 15.1477 2.79541 16.6705L6.64205 13.9772Z"
                    fill="#FBBC05"
                  />
                  <path
                    fillRule="evenodd"
                    clipRule="evenodd"
                    d="M12.2158 6.29541C13.6249 6.29541 14.8067 6.81814 15.6931 7.65905L19.1249 4.22723C17.5681 2.67041 15.1135 1.63632 12.2158 1.63632C8.13627 1.63632 4.54536 4.27269 2.79532 7.625L6.64195 10.3181C7.42036 8.01132 9.61354 6.29541 12.2158 6.29541Z"
                    fill="#EA4335"
                  />
                </svg>
              )}
                Sign in with Google
            </Button>

            <div className="mt-8 text-center text-sm">
                Don't have an account?{' '}
                <Link href="/signup" className="font-semibold text-primary hover:underline">
                Sign up
              </Link>
            </div>
        </div>
        <div className="hidden md:flex w-1/2 bg-primary items-center justify-center p-8">
            <video 
              src="http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4"
              className="rounded-xl object-cover w-full h-full" 
              autoPlay
              loop
              muted
              playsInline
              data-ai-hint="abstract animation"
            />
        </div>
      </div>
    </div>
  );
}
