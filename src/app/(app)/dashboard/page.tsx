'use client';

import Link from 'next/link';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, Flame, Clock, PlayCircle } from 'lucide-react';
import Image from 'next/image';
import { Progress } from '@/components/ui/progress';

const popularWorkouts = [
  {
    title: 'Lower Body Training',
    calories: '500 Kcal',
    duration: '50 Min',
    image: 'https://placehold.co/300x200.png',
    dataAiHint: 'leg workout',
    id: 'lower-body'
  },
  {
    title: 'Hand Training',
    calories: '600 Kcal',
    duration: '40 Min',
    image: 'https://placehold.co/300x200.png',
    dataAiHint: 'hand grip',
     id: 'hand-training'
  }
]

const todayPlan = [
    {
        title: 'Push Up',
        details: '100 Push up a day',
        progress: 45,
        level: 'Intermediate',
        image: 'https://placehold.co/100x100.png',
        dataAiHint: 'push up'
    },
    {
        title: 'Sit Up',
        details: '20 Sit up a day',
        progress: 76,
        level: 'Beginner',
        image: 'https://placehold.co/100x100.png',
        dataAiHint: 'sit up'
    },
    {
        title: 'Knee Push Up',
        details: '50 Knee push up a day',
        progress: 25,
        level: 'Beginner',
        image: 'https://placehold.co/100x100.png',
        dataAiHint: 'knee pushup'
    }
]

export default function DashboardPage() {
  return (
    <div className="flex flex-1 flex-col bg-white text-black p-6 space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <p className="text-gray-500">Good Morning 🔥</p>
          <h1 className="text-2xl font-bold">Pramuditya Uzumaki</h1>
        </div>
      </header>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <Input placeholder="Search" className="pl-10 bg-gray-100 rounded-full" />
      </div>

      <section>
        <h2 className="text-xl font-bold mb-4">Popular Workouts</h2>
        <div className="flex space-x-4 overflow-x-auto pb-4">
          {popularWorkouts.map((workout) => (
             <Link href={`/workout/${workout.id}`} key={workout.title} className="flex-shrink-0 w-2/3">
                 <Card className="relative rounded-2xl text-white overflow-hidden">
                    <Image src={workout.image} alt={workout.title} width={300} height={200} className="w-full h-48 object-cover" data-ai-hint={workout.dataAiHint} />
                    <div className="absolute inset-0 bg-black/40"></div>
                    <CardContent className="absolute bottom-0 p-4 space-y-2">
                        <h3 className="text-lg font-bold">{workout.title}</h3>
                        <div className="flex items-center text-xs space-x-4">
                            <div className="flex items-center space-x-1">
                                <Flame size={14} />
                                <span>{workout.calories}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                                <Clock size={14} />
                                <span>{workout.duration}</span>
                            </div>
                        </div>
                    </CardContent>
                    <div className="absolute top-4 right-4 bg-white/30 backdrop-blur-sm rounded-full p-2">
                        <PlayCircle className="text-white" />
                    </div>
                </Card>
            </Link>
          ))}
        </div>
      </section>

        <section>
            <h2 className="text-xl font-bold mb-4">Today Plan</h2>
            <div className="space-y-4">
                {todayPlan.map((plan, index) => (
                    <Card key={index} className="flex items-center p-4 rounded-2xl shadow-sm bg-gray-50">
                        <Image src={plan.image} alt={plan.title} width={64} height={64} className="rounded-lg object-cover" data-ai-hint={plan.dataAiHint} />
                        <div className="ml-4 flex-grow">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-bold">{plan.title}</h3>
                                    <p className="text-xs text-gray-500">{plan.details}</p>
                                </div>
                                <span className="text-xs font-semibold text-primary-dark bg-primary-light px-2 py-1 rounded-full">{plan.level}</span>
                            </div>
                            <Progress value={plan.progress} className="mt-2 h-2" />
                        </div>
                    </Card>
                ))}
            </div>
      </section>
    </div>
  );
}
