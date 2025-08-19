
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { authService } from '@/lib/auth-service';


export default function SignupPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const handleGoogleSignIn = async () => {
    setIsGoogleLoading(true);
    try {
      await authService.signInWithGoogle();
      toast({
          title: 'Account Created',
          description: 'Welcome to Gym Genius!',
      })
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

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
     if (!name || !email || !password) {
      toast({
        variant: 'destructive',
        title: 'Missing Fields',
        description: 'Please fill in all fields to create an account.',
      });
      return;
    }
    if (password.length < 6) {
        toast({
            variant: 'destructive',
            title: 'Password Too Short',
            description: 'Password must be at least 6 characters long.',
        });
        return;
    }
    setIsLoading(true);
    
    try {
        await authService.signUpWithEmail(name, email, password);
        toast({
            title: 'Account Created',
            description: 'Welcome to Gym Genius!',
        })
        router.push('/dashboard');
    } catch (error: any) {
         toast({
            variant: 'destructive',
            title: 'Sign Up Failed',
            description: error.message || 'Could not create account. Please try again.',
        });
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md space-y-6">
        <Card className="shadow-2xl">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Create an Account</CardTitle>
            <CardDescription>Enter your information to get started</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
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
                    Sign up with Google
                  </Button>
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                      <span className="bg-card px-2 text-muted-foreground">
                        Or continue with email
                      </span>
                    </div>
                  </div>
              <form onSubmit={handleSignUp} className="space-y-4">
                  <div className="space-y-2">
                      <Label htmlFor="full-name">Full Name</Label>
                      <Input 
                        id="full-name" 
                        placeholder="Alex Doe" 
                        required 
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        disabled={isLoading || isGoogleLoading}
                      />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="m@example.com" 
                      required 
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      disabled={isLoading || isGoogleLoading}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <Input 
                      id="password" 
                      type="password" 
                      required 
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      disabled={isLoading || isGoogleLoading}
                    />
                  </div>
                  <Button type="submit" className="w-full" disabled={isLoading || isGoogleLoading}>
                    {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                    Create Account
                  </Button>
              </form>
            </div>
            <div className="mt-4 text-center text-sm">
              Already have an account?{' '}
              <Link href="/login" className="font-semibold text-primary hover:underline">
                Sign in
              </Link>
            </div>
          </CardContent>
        </Card>
    </div>
  );
}
