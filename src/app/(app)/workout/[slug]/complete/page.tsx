
'use client';
import { Button } from '@/components/ui/button';
import { CheckCircle } from 'lucide-react';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { notFound } from 'next/navigation';

const workoutDetails = {
    'lower-body': {
        title: 'Lower Body Training',
        time: '20 min',
        calories: '95 kcal',
        rounds: 3
    },
    'hand-training': {
        title: 'Hand Training',
        time: '40 min',
        calories: '600 kcal',
        rounds: 3
    }
}

export default function WorkoutCompletePage({ params }: { params: { slug: string } }) {
    const workout = workoutDetails[params.slug as keyof typeof workoutDetails];

    if (!workout) {
        notFound();
    }

    return (
        <div className="flex flex-col items-center justify-center h-screen bg-background p-6 text-center">
             <CheckCircle className="text-primary w-24 h-24 mb-6" />
            <h1 className="text-3xl font-bold mb-2">Workout Complete!</h1>
            <p className="text-muted-foreground mb-4">You're one step closer to your goals.</p>
            
            <Card className="bg-secondary p-6 w-full max-w-sm text-left">
                <CardContent className="space-y-4">
                   <h2 className="text-xl font-bold text-center mb-4">Overall Progress</h2>
                   <div className="flex justify-between">
                        <p className="text-muted-foreground">Exercises Completed:</p>
                        <p className="font-bold">{workout.rounds}</p>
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
