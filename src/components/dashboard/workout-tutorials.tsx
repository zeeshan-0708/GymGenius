import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';

const tutorials = [
  {
    title: 'The Perfect Squat',
    description: 'Learn the fundamentals of a safe and effective squat to build lower body strength.',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'person squatting'
  },
  {
    title: 'Mastering the Bench Press',
    description: 'Unlock chest, shoulder, and tricep gains with proper bench press technique.',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'person bench-pressing'
  },
  {
    title: 'Deadlift Essentials',
    description: 'A complete guide to one of the best full-body exercises for building raw strength.',
    image: 'https://placehold.co/600x400.png',
    dataAiHint: 'person deadlifting'
  },
];

export function WorkoutTutorials() {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {tutorials.map((tutorial) => (
        <Card key={tutorial.title}>
          <CardHeader>
            <div className="aspect-video relative mb-4">
                <Image
                    src={tutorial.image}
                    alt={tutorial.title}
                    fill
                    className="rounded-t-lg object-cover"
                    data-ai-hint={tutorial.dataAiHint}
                />
            </div>
            <CardTitle>{tutorial.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{tutorial.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
