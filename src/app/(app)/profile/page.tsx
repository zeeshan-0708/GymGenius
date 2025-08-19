
'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { useWorkouts } from '@/hooks/use-workouts';
import { differenceInCalendarDays } from 'date-fns';
import { Flame, LogOut } from 'lucide-react';

export default function ProfilePage() {
  const { toast } = useToast();
  const router = useRouter();
  const { workouts } = useWorkouts();
  const [name, setName] = useState('Alex Doe');
  const [email, setEmail] = useState('alex.doe@example.com');
  const [phone, setPhone] = useState('');
  const [avatar, setAvatar] = useState('https://placehold.co/100x100.png');
  const [streak, setStreak] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    // Simulate loading user data
    const storedUserRaw = localStorage.getItem('gym-genius-user');
    if (storedUserRaw) {
        const storedUser = JSON.parse(storedUserRaw);
        setName(storedUser.name || 'Alex Doe');
        setEmail(storedUser.email || 'alex.doe@example.com');
    }
    const storedPhone = localStorage.getItem('gym-genius-phone');
    const storedAvatar = localStorage.getItem('gym-genius-avatar');
    if (storedPhone) setPhone(storedPhone);
    if (storedAvatar) setAvatar(storedAvatar);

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


    setIsLoaded(true);
  }, [workouts]);

  const handleSaveChanges = (e: React.FormEvent) => {
    e.preventDefault();
    const storedUserRaw = localStorage.getItem('gym-genius-user');
    const user = storedUserRaw ? JSON.parse(storedUserRaw) : {};
    user.name = name;
    user.email = email;

    localStorage.setItem('gym-genius-user', JSON.stringify(user));
    localStorage.setItem('gym-genius-phone', phone);
    localStorage.setItem('gym-genius-avatar', avatar);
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
        }
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('gym-genius-isLoggedIn');
    toast({
      title: 'Logged Out',
      description: 'You have been successfully logged out.',
    });
    router.push('/login');
  }


  return (
    <main className="flex-1 p-4 md:p-6 lg:p-8">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-3xl font-bold tracking-tight">Your Profile</h1>
          <Button variant="outline" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Profile Details</CardTitle>
            <CardDescription>Manage your personal information and preferences.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSaveChanges} className="space-y-6">
              <div className="flex items-center gap-6">
                <div className='relative'>
                    <Avatar className="h-24 w-24">
                        <AvatarImage src={avatar} data-ai-hint="person fitness" alt="@alexdoe" />
                        <AvatarFallback>AD</AvatarFallback>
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

               <Card>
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
                <Input id="name" value={name} onChange={(e) => setName(e.target.value)} disabled={!isLoaded} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email Address</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} disabled={!isLoaded} />
              </div>
               <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <Input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} disabled={!isLoaded} placeholder="e.g. +1 123 456 7890" />
              </div>
              <Button type="submit" disabled={!isLoaded}>Save Changes</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
