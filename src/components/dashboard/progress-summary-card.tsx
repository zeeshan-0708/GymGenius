'use client';
import { TrendingUp } from 'lucide-react';
import { useWorkouts } from '@/hooks/use-workouts';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

// Conversion factor from kg to lbs
const KG_TO_LBS = 2.20462;

export function ProgressSummaryCard() {
  const { workouts, isLoaded } = useWorkouts();

  const calculateVolumeInLbs = (workout: (typeof workouts)[0]) => {
     return workout.exercises.reduce((workoutTotal, ex) => {
      return workoutTotal + ex.sets.reduce((exTotal, set) => {
        const weightInLbs = set.unit === 'kg' ? set.weight * KG_TO_LBS : set.weight;
        return exTotal + (set.reps * weightInLbs);
      }, 0);
    }, 0);
  }

  const totalWorkouts = workouts.length;
  const totalVolume = workouts.reduce((total, workout) => {
    return total + calculateVolumeInLbs(workout);
  }, 0);
  
  const lastTwoWorkouts = workouts.slice(0, 2);
  let volumeChange = 0;
  if(lastTwoWorkouts.length === 2) {
      const lastVolume = calculateVolumeInLbs(lastTwoWorkouts[0]);
      const prevVolume = calculateVolumeInLbs(lastTwoWorkouts[1]);
      if(prevVolume > 0) {
        volumeChange = Math.round(((lastVolume - prevVolume) / prevVolume) * 100);
      }
  }


  if (!isLoaded) {
    return (
        <Card className="lg:col-span-1">
            <CardHeader>
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2 mt-2" />
            </CardHeader>
            <CardContent>
                <Skeleton className="h-10 w-full" />
            </CardContent>
        </Card>
    );
  }

  return (
    <Card className="lg:col-span-1">
      <CardHeader>
        <CardTitle>Progress At a Glance</CardTitle>
        <CardDescription>Your key stats and recent trends.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Total Workouts</span>
            <span className="font-bold text-2xl">{totalWorkouts}</span>
        </div>
        <div className="flex justify-between items-center">
            <span className="text-muted-foreground">Lifetime Volume</span>
            <span className="font-bold text-2xl">{Math.round(totalVolume).toLocaleString()} lbs</span>
        </div>
        {workouts.length >= 2 && (
             <div className="flex items-center text-sm">
                <TrendingUp className={`mr-2 h-4 w-4 ${volumeChange >= 0 ? 'text-green-500' : 'text-red-500'}`} />
                <span className={`${volumeChange >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                    {volumeChange >= 0 ? '+' : ''}{volumeChange}%
                </span>
                <span className="text-muted-foreground ml-1">volume vs last workout</span>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
