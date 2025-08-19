
'use client';

import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartConfig } from '@/components/ui/chart';
import { Bar, BarChart, XAxis, YAxis, CartesianGrid } from 'recharts';
import { useWorkouts } from '@/hooks/use-workouts';
import { Skeleton } from '../ui/skeleton';

const KG_TO_LBS = 2.20462;

export function ProgressCharts() {
  const { workouts, isLoaded } = useWorkouts();

  const chartData = useMemo(() => {
    return workouts
      .map(workout => {
        const totalVolume = workout.exercises.reduce((acc, ex) => {
          return acc + ex.sets.reduce((setAcc, set) => {
            const weightInLbs = set.unit === 'kg' ? set.weight * KG_TO_LBS : set.weight;
            return setAcc + set.reps * weightInLbs;
          }, 0);
        }, 0);
        return {
          date: new Date(workout.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
          totalVolume,
        };
      })
      .reverse();
  }, [workouts]);
  
  const chartConfig = {
    totalVolume: {
      label: 'Total Volume (lbs)',
      color: 'hsl(var(--primary))',
    },
  } satisfies ChartConfig;

  if (!isLoaded) {
    return (
      <Card className="bg-secondary">
        <CardHeader>
          <Skeleton className="h-6 w-1/2" />
          <Skeleton className="h-4 w-1/3 mt-2" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-64 w-full" />
        </CardContent>
      </Card>
    );
  }

  if (workouts.length === 0) {
    return (
        <Card className="bg-secondary">
            <CardHeader>
                <CardTitle>Workout Volume</CardTitle>
                <CardDescription>No data to display. Log a workout to see your progress.</CardDescription>
            </CardHeader>
            <CardContent className='flex items-center justify-center h-64'>
                <p className='text-muted-foreground'>Log your first workout to see charts here.</p>
            </CardContent>
        </Card>
    )
  }

  return (
    <Card className="bg-secondary">
      <CardHeader>
        <CardTitle>Total Workout Volume Over Time</CardTitle>
        <CardDescription>
          This chart shows the total weight lifted (in lbs) per workout.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-64">
          <BarChart data={chartData} accessibilityLayer>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="date"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            <YAxis
              tickFormatter={(value) => `${Math.round(Number(value) / 1000)}k`}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="totalVolume" fill="var(--color-totalVolume)" radius={4} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
