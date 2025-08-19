
'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';
import { Loader2 } from 'lucide-react';

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('');
    const { toast } = useToast();
    const { sendPasswordReset } = useAuth();
    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        try {
            await sendPasswordReset(email);
            toast({
                title: 'Password Reset Email Sent',
                description: 'Please check your inbox to reset your password.',
            });
            setIsSubmitted(true);
        } catch (error: any) {
            toast({
                variant: 'destructive',
                title: 'Error',
                description: error.message,
            });
        }
        setIsLoading(false);
    };

    return (
        <div className="flex min-h-screen items-center justify-center bg-background p-4">
            <div className="w-full max-w-md space-y-8">
                 <div>
                    <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-foreground">
                        Forgot your password?
                    </h2>
                    <p className="mt-2 text-center text-sm text-muted-foreground">
                        {isSubmitted 
                            ? "You can close this window now." 
                            : "Enter your email and we'll send you a reset link."
                        }
                    </p>
                </div>
                {!isSubmitted ? (
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <Label htmlFor="email" className="sr-only">Email address</Label>
                            <Input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Email address"
                                className="bg-secondary"
                            />
                        </div>

                        <div>
                            <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={isLoading}>
                                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Send Reset Link
                            </Button>
                        </div>
                    </form>
                ) : (
                     <div className="text-center">
                        <p className="text-green-500">Reset email has been sent successfully.</p>
                    </div>
                )}
                <div className="text-center">
                    <Link href="/login" className="font-medium text-primary hover:text-primary/90">
                        Back to Sign In
                    </Link>
                </div>
            </div>
        </div>
    );
}

