'use server';

/**
 * @fileOverview Analyzes workout data and provides actionable insights on progress.
 *
 * - aiProgressInsights - A function that analyzes workout data and provides insights.
 * - AiProgressInsightsInput - The input type for the aiProgressInsights function.
 * - AiProgressInsightsOutput - The return type for the aiProgressInsights function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AiProgressInsightsInputSchema = z.object({
  workoutData: z
    .string()
    .describe(
      'A stringified JSON array of workout data. Each object in the array represents a workout session and includes the exercises performed, sets, reps, and weight used.'
    ),
});
export type AiProgressInsightsInput = z.infer<typeof AiProgressInsightsInputSchema>;

const AiProgressInsightsOutputSchema = z.object({
  analysis: z
    .string()
    .describe(
      'A detailed analysis of the workout data, including body part analysis, strength improvements or declines, and actionable insights for optimizing the workout routine.'
    ),
});
export type AiProgressInsightsOutput = z.infer<typeof AiProgressInsightsOutputSchema>;

export async function aiProgressInsights(input: AiProgressInsightsInput): Promise<AiProgressInsightsOutput> {
  return aiProgressInsightsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiProgressInsightsPrompt',
  input: {schema: AiProgressInsightsInputSchema},
  output: {schema: AiProgressInsightsOutputSchema},
  prompt: `You are a fitness expert analyzing workout data to provide actionable insights.

  Analyze the following workout data and provide a detailed analysis, including body part analysis and strength improvements or declines. Provide actionable insights for optimizing the workout routine.

  Workout Data: {{{workoutData}}}
  \n  Respond in a markdown format.  For example:

  ## Overall Analysis
  ...

  ## Body Part Analysis
  ...

  ## Strength Improvements
  ...

  ## Recommendations
  ...
  `,
});

const aiProgressInsightsFlow = ai.defineFlow(
  {
    name: 'aiProgressInsightsFlow',
    inputSchema: AiProgressInsightsInputSchema,
    outputSchema: AiProgressInsightsOutputSchema,
  },
  async input => {
    try {
      // Attempt to parse the workout data to ensure it's valid JSON
      JSON.parse(input.workoutData);
    } catch (error) {
      throw new Error('Invalid workout data format.  Must be a stringified JSON array.');
    }
    const {output} = await prompt(input);
    return output!;
  }
);
