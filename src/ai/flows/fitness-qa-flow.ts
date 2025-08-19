
'use server';
/**
 * @fileOverview A Q&A flow for fitness related questions.
 *
 * - fitnessQuestion - A function that answers a fitness question.
 * - FitnessQuestionInput - The input type for the fitnessQuestion function.
 * - FitnessQuestionOutput - The return type for the fitnessQuestion function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FitnessQuestionInputSchema = z.object({
  question: z.string().describe('The user\'s fitness-related question.'),
});
export type FitnessQuestionInput = z.infer<typeof FitnessQuestionInputSchema>;

const FitnessQuestionOutputSchema = z.object({
  answer: z
    .string()
    .describe('A comprehensive and helpful answer to the user\'s question.'),
});
export type FitnessQuestionOutput = z.infer<typeof FitnessQuestionOutputSchema>;

export async function fitnessQuestion(input: FitnessQuestionInput): Promise<FitnessQuestionOutput> {
  return fitnessQuestionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'fitnessQuestionPrompt',
  input: {schema: FitnessQuestionInputSchema},
  output: {schema: FitnessQuestionOutputSchema},
  prompt: `You are an expert fitness coach and nutritionist. Your goal is to provide clear, safe, and actionable answers to user questions about fitness, exercise, and nutrition.

  Answer the following question:
  "{{{question}}}"

  Provide a detailed and helpful response. If the question is outside the scope of fitness and nutrition, politely decline to answer. Structure your response in markdown format. For example:

  ## Main Point
  ...

  ### Sub-point
  ...

  - list item 1
  - list item 2
  `,
});

const fitnessQuestionFlow = ai.defineFlow(
  {
    name: 'fitnessQuestionFlow',
    inputSchema: FitnessQuestionInputSchema,
    outputSchema: FitnessQuestionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
