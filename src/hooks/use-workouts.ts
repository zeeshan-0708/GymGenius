"use client";

import { useState, useEffect, useCallback } from 'react';
import type { Workout } from '@/lib/types';

const MOCK_WORKOUTS: Workout[] = [
  {
    id: 'workout-1',
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
    exercises: [
      { id: 'ex-1', name: 'Bench Press', bodyPart: 'Chest', sets: [{ id: 'set-1', reps: 8, weight: 135, unit: 'lbs' }, { id: 'set-2', reps: 6, weight: 145, unit: 'lbs' }] },
      { id: 'ex-2', name: 'Squat', bodyPart: 'Legs', sets: [{ id: 'set-3', reps: 10, weight: 185, unit: 'lbs' }, { id: 'set-4', reps: 8, weight: 205, unit: 'lbs' }] },
    ],
    analysis: `## Overall Analysis
This was a solid full-body workout. You've shown good strength in both upper and lower body exercises.

## Body Part Analysis
- **Chest**: Good volume on the Bench Press. You managed to increase the weight on the second set which is great for progressive overload.
- **Legs**: Strong performance on squats. Maintaining good form at heavier weights is key.

## Recommendations
- Consider adding an accessory exercise for triceps to complement your bench press.
- For your next leg day, you could try a variation like front squats to target your quads more directly.`,
    userGoals: 'Build muscle and increase strength'
  },
  {
    id: 'workout-2',
    date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
     exercises: [
      { id: 'ex-3', name: 'Deadlift', bodyPart: 'Back', sets: [{ id: 'set-5', reps: 5, weight: 225, unit: 'lbs' }, { id: 'set-6', reps: 5, weight: 225, unit: 'lbs' }] },
      { id: 'ex-4', name: 'Overhead Press', bodyPart: 'Shoulders', sets: [{ id: 'set-7', reps: 8, weight: 95, unit: 'lbs' }, { id: 'set-8', reps: 6, weight: 105, unit: 'lbs' }] },
    ],
    userGoals: 'Increase overall strength.'
  }
];


export function useWorkouts() {
  const [workouts, setWorkouts] = useState<Workout[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      const storedWorkouts = localStorage.getItem('gym-genius-workouts');
      if (storedWorkouts) {
        setWorkouts(JSON.parse(storedWorkouts));
      } else {
        setWorkouts(MOCK_WORKOUTS);
      }
    } catch (error) {
      console.error("Failed to load workouts from localStorage", error);
      setWorkouts(MOCK_WORKOUTS);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('gym-genius-workouts', JSON.stringify(workouts));
    }
  }, [workouts, isLoaded]);

  const addWorkout = useCallback((workout: Workout) => {
    setWorkouts(prevWorkouts => [workout, ...prevWorkouts]);
  }, []);

  const getWorkoutById = useCallback((id: string) => {
    return workouts.find(w => w.id === id);
  }, [workouts]);

  return { workouts, addWorkout, getWorkoutById, isLoaded };
}
