
'use client';

import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useWorkouts } from '@/hooks/use-workouts';
import { differenceInCalendarDays } from 'date-fns';
import { Flame, LogOut } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { useAuth } from '@/hooks/use-auth';

export default function ProfilePage() {
  const { toast } = useToast();
  const { workouts } = useWorkouts();
  const { user, signOut, isAuthLoaded } = useAuth();
  const [name, setName] = useState(user?.displayName || 'Alex Doe');
  const [email, setEmail] = useState(user?.email || 'alex.doe@example.com');
  const [phone, setPhone] = useState('');
  const [avatar, setAvatar] = useState(user?.photoURL || 'https://placehold.co/100x100.png');
  const [streak, setStreak] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if(user) {
        setName(user.displayName || '');
        setEmail(user.email || '');
        setAvatar(user.photoURL || `https://placehold.co/100x100.png`);
    }
    const storedPhone = localStorage.getItem('gym-genius-phone');
    if(storedPhone) setPhone(storedPhone);
  }, [user]);


  useEffect(() => {
    // Calculate streak
    if (workouts && workouts.length > 0) {
      const sortedDates = workouts.map(w => new Date(w.date)).sort((a, b) => b.getTime() - a.getTime());
      
      if (differenceInCalendarDays(new Date(), sortedDates[0]) > 1) {
          setStreak(0);
      } else {
        let currentStreak = 1;
        for (let i = 0; i < sortedDates.length - 1; i++) {
            const diff = differenceInCalendarDays(sortedDates[i], sortedDates[i+1]);
            if (diff === 1) {
                currentStreak++;
            } else if (diff > 1) {
                break;
            }
        }
        setStreak(currentStreak);
      }
    }
  }, [workouts]);

  const handleSaveChanges = (e: React.FormEvent) => {
    e.preventDefault();
    // Here you would typically update the user's profile in Firebase Auth
    // and your database. For now, we'll just show a toast.
    localStorage.setItem('gym-genius-phone', phone);
    toast({
      title: 'Profile Updated',
      description: 'Your changes have been saved successfully.',
    });
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const newAvatarUrl = event.target.result as string;
          setAvatar(newAvatarUrl);
           // Here you would typically upload the image to Firebase Storage and update the user's photoURL.
        }
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };


  if (!isAuthLoaded) {
    return (
       <main className="flex-1 p-4 md:p-6 lg:p-8">
          <div className="max-w-2xl mx-auto space-y-6">
            <Skeleton className="h-8 w-1/3" />
            <Card className="bg-secondary">
              <CardHeader>
                <Skeleton className="h-6 w-1/4" />
                <Skeleton className="h-4 w-1/2" />
              </CardHeader>
              <CardContent className="space-y-6">
                  <div className="flex items-center gap-6">
                     <Skeleton className="h-24 w-24 rounded-full" />
                      <div className="grid gap-2">
                        <Skeleton className="h-7 w-48" />
                        <Skeleton className="h-5 w-64" />
                      </div>
                  </div>
                  <Skeleton className="h-24 w-full" />
                  <Skeleton className="h-10 w-full" />
                   <Skeleton className="h-10 w-full" />
              </CardContent>
            </Card>
          </div>
       </main>
    )
  }


  return (
    <main className="flex-1 p-4 md:p-6 lg:p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold tracking-tight">Your Profile</h1>
           <Button variant="ghost" onClick={signOut}>
            <LogOut className="mr-2 h-4 w-4" />
            Sign Out
          </Button>
        </div>
        <Card className="bg-secondary">
          <CardHeader>
            <CardTitle>Profile Details</CardTitle>
            <CardDescription>Manage your personal information and preferences.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSaveChanges} className="space-y-6">
              <div className="flex items-center gap-6">
                <div className='relative'>
                    <Avatar className="h-24 w-24">
                        <AvatarImage src={avatar} data-ai-hint="person fitness" alt={name} />
                        <AvatarFallback>{name?.charAt(0).toUpperCase()}</AvatarFallback>
                    </Avatar>
                     <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        className="absolute bottom-0 right-0"
                        onClick={() => fileInputRef.current?.click()}
                      >
                        Edit
                      </Button>
                      <Input
                        type="file"
                        ref={fileInputRef}
                        className="hidden"
                        accept="image/*"
                        onChange={handleAvatarChange}
                      />
                </div>
                <div className="grid gap-1">
                  <h3 className="text-2xl font-semibold">{name}</h3>
                  <p className="text-sm text-muted-foreground">{email}</p>
                </div>
              </div>

               <Card className="bg-background">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Workout Streak</CardTitle>
                    <Flame className="h-5 w-5 text-primary" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{streak} days</div>
                    <p className="text-xs text-muted-foreground">
                        {streak > 0 ? 'Keep up the great work!' : 'Log a workout to start a streak.'}
                    </p>
                </CardContent>
               </Card>

              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} className="bg-background" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="bg-background" disabled />
              </div>
               <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="e.g. +1 123 456 7890" className="bg-background" />
              </div>
              <Button type="submit" className="bg-primary hover:bg-primary/90">Save Changes</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
