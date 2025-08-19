'use server';

import { redirect } from 'next/navigation';
import { workoutAnalysisDashboard } from '@/ai/flows/workout-analysis-dashboard';
import { aiProgressInsights } from '@/ai/flows/ai-progress-insights';
import type { Workout } from '@/lib/types';

export async function generateWorkoutAnalysisAction(workout: Workout) {
  const workoutDetails = workout.exercises
    .map(
      (ex) =>
        `${ex.name}: ${ex.sets.map((set) => `${set.reps} reps at ${set.weight}${set.unit}`).join(', ')}`
    )
    .join('\n');

  const userGoals = workout.userGoals || 'Build muscle and increase strength.';

  try {
    const result = await workoutAnalysisDashboard({ workoutDetails, userGoals });
    const analyzedWorkout: Workout = { ...workout, analysis: result.summary };
    return { success: true, data: analyzedWorkout };
  } catch (error) {
    console.error('AI analysis failed:', error);
    return { success: false, error: 'Failed to generate AI analysis.' };
  }
}

export async function generateProgressInsightsAction(workouts: Workout[]) {
    if (workouts.length < 2) {
        return { success: false, error: "Not enough data. Log at least two workouts to get progress insights." };
    }
    const workoutData = JSON.stringify(workouts.map(w => ({
        date: w.date,
        exercises: w.exercises.map(e => ({ name: e.name, bodyPart: e.bodyPart, sets: e.sets }))
    })));

    try {
        const result = await aiProgressInsights({ workoutData });
        return { success: true, data: result.analysis };
    } catch (error) {
        console.error('AI progress insights failed:', error);
        return { success: false, error: 'Failed to generate progress insights.' };
    }
}
