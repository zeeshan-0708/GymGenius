
'use client';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ChevronLeft, Clock, Flame, Play, CheckCircle } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { useState } from 'react';

const workoutDetails = {
    'lower-body': {
        title: 'Lower Body Training',
        time: '20 min',
        calories: '95 kcal',
        image: 'https://placehold.co/600x400.png',
        dataAiHint: 'leg workout',
        description: "A quick and effective workout to strengthen your lower body.",
        rounds: [
            { name: 'Jumping Jacks', duration: '00:30', image: 'https://placehold.co/100x100.png', dataAiHint: 'jumping jack' },
            { name: 'Squats', duration: '00:30', image: 'https://placehold.co/100x100.png', dataAiHint: 'squats' },
            { name: 'Backward Lunge', duration: '00:30', image: 'https://placehold.co/100x100.png', dataAiHint: 'lunge' }
        ]
    },
    'hand-training': {
        title: 'Hand Training',
        time: '40 min',
        calories: '600 kcal',
        image: 'https://placehold.co/600x400.png',
        dataAiHint: 'hand grip',
        description: "Strengthen your grip and forearm muscles with this targeted hand training workout.",
        rounds: [
            { name: 'Wrist Curls', duration: '00:45', image: 'https://placehold.co/100x100.png', dataAiHint: 'wrist curl' },
            { name: 'Grip Squeezes', duration: '01:00', image: 'https://placehold.co/100x100.png', dataAiHint: 'hand squeezer' },
            { name: 'Reverse Wrist Curls', duration: '00:45', image: 'https://placehold.co/100x100.png', dataAiHint: 'wrist curl' }
        ]
    }
}

export default function WorkoutDetailPage({ params }: { params: { slug: string } }) {
    const [isComplete, setIsComplete] = useState(false);
    const workout = workoutDetails[params.slug as keyof typeof workoutDetails];

    if (!workout) {
        return (
            <div className="flex items-center justify-center h-full p-6">
                <Card className="bg-secondary">
                    <CardContent className="p-6">
                       <p>Workout not found.</p>
                       <Link href="/dashboard"><Button className="mt-4">Go Back</Button></Link>
                    </CardContent>
                </Card>
            </div>
        )
    }

    if (isComplete) {
        return (
            <div className="flex flex-col items-center justify-center h-screen bg-background p-6 text-center">
                 <CheckCircle className="text-primary w-24 h-24 mb-6" />
                <h1 className="text-3xl font-bold mb-2">Workout Complete!</h1>
                <p className="text-muted-foreground mb-4">Streak: 10 days</p>
                
                <Card className="bg-secondary p-6 w-full max-w-sm text-left">
                    <CardContent className="space-y-4">
                       <h2 className="text-xl font-bold text-center mb-4">Overall Progress</h2>
                       <div className="flex justify-between">
                            <p className="text-muted-foreground">Exercise Completed:</p>
                            <p className="font-bold">{workout.rounds.length}</p>
                       </div>
                        <div className="flex justify-between">
                            <p className="text-muted-foreground">Duration:</p>
                            <p className="font-bold">{workout.time}</p>
                       </div>
                        <div className="flex justify-between">
                            <p className="text-muted-foreground">Calories burned:</p>
                            <p className="font-bold">{workout.calories}</p>
                       </div>
                    </CardContent>
                </Card>

                <Link href="/dashboard" className="w-full max-w-sm mt-6">
                    <Button size="lg" className="w-full bg-primary hover:bg-primary/90 rounded-full text-lg font-bold">
                        Back to Dashboard
                    </Button>
                </Link>
            </div>
        )
    }

    return (
        <div className="bg-background text-white min-h-screen p-6">
            <header className="flex items-center justify-between mb-6">
                 <Link href="/dashboard" className="bg-secondary p-2 rounded-full">
                    <ChevronLeft />
                </Link>
                <h1 className="text-2xl font-bold">Workout</h1>
                <div />
            </header>

            <main>
                <div className="space-y-4 mb-8">
                    {workout.rounds.map((round, index) => (
                        <div key={index} className="flex items-center justify-between bg-secondary p-4 rounded-lg">
                           <div className="flex items-center">
                                <Image src={round.image} alt={round.name} width={60} height={60} className="rounded-lg object-cover" data-ai-hint={round.dataAiHint} />
                                <div className="ml-4">
                                    <h3 className="font-semibold">{round.name}</h3>
                                    <p className="text-sm text-muted-foreground">{round.duration}</p>
                                </div>
                           </div>
                            <Button variant="ghost" size="icon" className="rounded-full bg-primary text-white">
                                <Play />
                            </Button>
                        </div>
                    ))}
                </div>

                <Button size="lg" className="w-full bg-primary hover:bg-primary/90 rounded-full text-lg font-bold" onClick={() => setIsComplete(true)}>
                    Finish Workout
                </Button>
            </main>
        </div>
    )
}
