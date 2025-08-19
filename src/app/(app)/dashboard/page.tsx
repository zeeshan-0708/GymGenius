'use client';

import Link from 'next/link';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FilePlus2, Telescope } from 'lucide-react';
import { useWorkouts } from '@/hooks/use-workouts';
import { WorkoutAnalysisCard } from '@/components/dashboard/workout-analysis-card';
import { Skeleton } from '@/components/ui/skeleton';

export default function DashboardPage() {
  const { workouts, isLoaded } = useWorkouts();
  const latestWorkout = workouts?.[0];

  return (
    <div className="flex flex-1 flex-col">
      <main className="flex-1 p-4 md:p-6 lg:p-8 grid gap-8">
        <div className="max-w-4xl mx-auto w-full">
            <h1 className="text-3xl font-bold tracking-tight mb-6">Dashboard</h1>
            <div className="grid md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Log a New Workout</CardTitle>
                  <CardDescription>Start tracking your next gym session to see your progress.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild>
                    <Link href="/log-workout">
                      <FilePlus2 className="mr-2" />
                      Start Logging
                    </Link>
                  </Button>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>View Your Progress</CardTitle>
                  <CardDescription>Analyze your performance and get AI-powered insights.</CardDescription>
                </CardHeader>
                <CardContent>
                  <Button asChild variant="secondary">
                    <Link href="/progress">
                      <Telescope className="mr-2" />
                      See Progress
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            </div>

            <div className="mt-8">
              <h2 className="text-2xl font-bold tracking-tight mb-4">Latest Workout Analysis</h2>
              {!isLoaded ? (
                <Card>
                  <CardHeader>
                    <Skeleton className="h-6 w-1/2" />
                    <Skeleton className="h-4 w-1/3 mt-2" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-20 w-full" />
                  </CardContent>
                </Card>
              ) : latestWorkout && latestWorkout.analysis ? (
                <WorkoutAnalysisCard workout={latestWorkout} />
              ) : (
                <Card className="flex flex-col items-center justify-center p-8 text-center">
                  <CardHeader>
                    <CardTitle>No Analysis Yet</CardTitle>
                    <CardDescription>Log a workout to get your first AI-powered analysis.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button asChild>
                        <Link href="/log-workout">
                          <FilePlus2 className="mr-2" />
                          Log Your First Workout
                        </Link>
                      </Button>
                  </CardContent>
                </Card>
              )}
            </div>
        </div>
      </main>
    </div>
  );
}
