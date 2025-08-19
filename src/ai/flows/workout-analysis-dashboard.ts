'use server';

/**
 * @fileOverview This file defines a Genkit flow for generating a workout analysis dashboard using AI.
 *
 * - workoutAnalysisDashboard - A function that generates the workout analysis dashboard.
 * - WorkoutAnalysisDashboardInput - The input type for the workoutAnalysisDashboard function.
 * - WorkoutAnalysisDashboardOutput - The return type for the workoutAnalysisDashboard function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const WorkoutAnalysisDashboardInputSchema = z.object({
  workoutDetails: z.string().describe('Details of the workout performed, including exercises, sets, and reps.'),
  userGoals: z.string().describe('The fitness goals of the user.'),
});
export type WorkoutAnalysisDashboardInput = z.infer<typeof WorkoutAnalysisDashboardInputSchema>;

const WorkoutAnalysisDashboardOutputSchema = z.object({
  summary: z.string().describe('A summary of the workout, including body part analysis and strength progress insights.'),
});
export type WorkoutAnalysisDashboardOutput = z.infer<typeof WorkoutAnalysisDashboardOutputSchema>;

export async function workoutAnalysisDashboard(input: WorkoutAnalysisDashboardInput): Promise<WorkoutAnalysisDashboardOutput> {
  return workoutAnalysisDashboardFlow(input);
}

const prompt = ai.definePrompt({
  name: 'workoutAnalysisDashboardPrompt',
  input: {schema: WorkoutAnalysisDashboardInputSchema},
  output: {schema: WorkoutAnalysisDashboardOutputSchema},
  prompt: `You are an AI fitness coach. Analyze the workout details and provide a dashboard summary with body part analysis and strength progress insights based on the user's workout and goals.

Workout Details: {{{workoutDetails}}}
User Goals: {{{userGoals}}}

Provide a concise and actionable summary.
`,
});

const workoutAnalysisDashboardFlow = ai.defineFlow(
  {
    name: 'workoutAnalysisDashboardFlow',
    inputSchema: WorkoutAnalysisDashboardInputSchema,
    outputSchema: WorkoutAnalysisDashboardOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
