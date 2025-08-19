
'use client';
import { Button } from '@/components/ui/button';
import { ChevronLeft, Play, Pause, SkipForward, SkipBack } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { useState, useEffect } from 'react';
import { CircularProgress } from '@/components/ui/circular-progress';
import { useRouter } from 'next/navigation';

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
            { name: 'Squats', duration: '00:45', image: 'https://placehold.co/100x100.png', dataAiHint: 'squats' },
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
    const router = useRouter();
    const workout = workoutDetails[params.slug as keyof typeof workoutDetails];
    
    const [currentRoundIndex, setCurrentRoundIndex] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    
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

    const totalRounds = workout.rounds.length;
    const progress = ((currentRoundIndex + 1) / totalRounds) * 100;
    const currentRound = workout.rounds[currentRoundIndex];

    const handleNext = () => {
        if (currentRoundIndex < totalRounds - 1) {
            setCurrentRoundIndex(currentRoundIndex + 1);
        } else {
            router.push(`/workout/${params.slug}/complete`);
        }
    };

    const handlePrevious = () => {
        if (currentRoundIndex > 0) {
            setCurrentRoundIndex(currentRoundIndex - 1);
        }
    };
    
    return (
        <div className="bg-background text-white min-h-screen flex flex-col p-6">
            <header className="flex items-center justify-between mb-6">
                 <Link href="/dashboard" className="bg-secondary p-2 rounded-full">
                    <ChevronLeft />
                </Link>
                <h1 className="text-xl font-bold">{workout.title}</h1>
                <div className="w-8" />
            </header>

            <main className="flex-1 flex flex-col items-center justify-center text-center">
                <div className="relative mb-8">
                    <CircularProgress progress={progress} />
                     <div className="absolute inset-0 flex items-center justify-center">
                       <Image 
                         src={currentRound.image}
                         alt={currentRound.name}
                         width={150}
                         height={150}
                         className="rounded-full object-cover w-24 h-24 border-4 border-secondary"
                         data-ai-hint={currentRound.dataAiHint} 
                        />
                    </div>
                </div>

                <h2 className="text-2xl font-bold">{currentRound.name}</h2>
                <p className="text-4xl font-bold text-primary my-2">{currentRound.duration}</p>
                <p className="text-muted-foreground">Round {currentRoundIndex + 1}/{totalRounds}</p>
                
                <div className="flex items-center justify-center gap-4 my-8">
                     <Button variant="ghost" size="icon" className="w-16 h-16 rounded-full bg-secondary" onClick={handlePrevious} disabled={currentRoundIndex === 0}>
                        <SkipBack className="h-8 w-8" />
                    </Button>
                     <Button variant="default" size="icon" className="w-20 h-20 rounded-full bg-primary shadow-lg" onClick={() => setIsPlaying(!isPlaying)}>
                        {isPlaying ? <Pause className="h-10 w-10" /> : <Play className="h-10 w-10" />}
                    </Button>
                     <Button variant="ghost" size="icon" className="w-16 h-16 rounded-full bg-secondary" onClick={handleNext}>
                        <SkipForward className="h-8 w-8" />
                    </Button>
                </div>

                 <Button size="lg" className="w-full max-w-xs bg-secondary text-secondary-foreground hover:bg-secondary/80 rounded-full text-lg font-bold" onClick={handleNext}>
                    {currentRoundIndex === totalRounds - 1 ? 'Finish Workout' : 'Skip'}
                </Button>
            </main>
        </div>
    )
}
