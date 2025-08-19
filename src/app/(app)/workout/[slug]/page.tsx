'use client';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { ChevronLeft, Clock, Flame, Play } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';

const workoutDetails = {
    'lower-body': {
        title: 'Lower Body Training',
        time: '20 min',
        calories: '95 kcal',
        image: 'https://placehold.co/600x400.png',
        dataAiHint: 'leg workout',
        description: "The lower abdomen and hips are the most difficult areas of the body to reduce when we are on a diet. Even so, in this area, especially the legs as a whole, you can reduce weight even if you don't use tools.",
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
    const workout = workoutDetails[params.slug as keyof typeof workoutDetails];

    if (!workout) {
        return (
            <div className="flex items-center justify-center h-full">
                <p>Workout not found.</p>
            </div>
        )
    }

    return (
        <div className="bg-gray-900 text-white min-h-screen">
            <header className="relative">
                <Image src={workout.image} alt={workout.title} width={600} height={400} className="w-full h-72 object-cover" data-ai-hint={workout.dataAiHint} />
                <div className="absolute inset-0 bg-black/50"></div>
                <div className="absolute top-6 left-4">
                     <Link href="/dashboard" className="bg-white/20 p-2 rounded-full">
                        <ChevronLeft />
                    </Link>
                </div>
                 <div className="absolute bottom-6 left-4 right-4">
                    <h1 className="text-2xl font-bold">{workout.title}</h1>
                    <div className="flex items-center space-x-4 text-sm mt-2">
                        <div className="flex items-center space-x-1">
                            <Clock size={16} className="text-primary" />
                            <span>{workout.time}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                            <Flame size={16} className="text-primary" />
                            <span>{workout.calories}</span>
                        </div>
                    </div>
                </div>
            </header>

            <main className="p-6">
                <p className="text-gray-300 text-sm mb-6">{workout.description}</p>

                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold">Rounds</h2>
                    <span className="text-gray-400 text-sm">1/{workout.rounds.length}</span>
                </div>
                
                <div className="space-y-4 mb-8">
                    {workout.rounds.map((round, index) => (
                        <div key={index} className="flex items-center justify-between bg-gray-800 p-4 rounded-lg">
                           <div className="flex items-center">
                                <Image src={round.image} alt={round.name} width={60} height={60} className="rounded-lg object-cover" data-ai-hint={round.dataAiHint} />
                                <div className="ml-4">
                                    <h3 className="font-semibold">{round.name}</h3>
                                    <p className="text-sm text-gray-400">{round.duration}</p>
                                </div>
                           </div>
                            <Button variant="ghost" size="icon" className="rounded-full bg-primary text-white">
                                <Play />
                            </Button>
                        </div>
                    ))}
                </div>

                <Button size="lg" className="w-full bg-primary hover:bg-primary/90 rounded-full text-lg font-bold">
                    Let's Workout
                </Button>
            </main>
        </div>
    )
}
