import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

const tutorials = [
  {
    title: 'The Perfect Squat',
    description: 'Learn the fundamentals of a safe and effective squat to build lower body strength.',
    video: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    dataAiHint: 'person squatting'
  },
  {
    title: 'Mastering the Bench Press',
    description: 'Unlock chest, shoulder, and tricep gains with proper bench press technique.',
    video: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    dataAiHint: 'person bench-pressing'
  },
  {
    title: 'Deadlift Essentials',
    description: 'A complete guide to one of the best full-body exercises for building raw strength.',
    video: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4',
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
               <video 
                  src={tutorial.video} 
                  className="rounded-t-lg object-cover w-full h-full" 
                  controls 
                  playsInline
                  loop
                  muted
                  autoPlay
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
