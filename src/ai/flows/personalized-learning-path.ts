'use server';

/**
 * @fileOverview This file defines a Genkit flow for providing personalized learning path suggestions to students.
 *
 * The flow takes student quiz scores and learning history as input and returns a list of suggested learning paths.
 *
 * @fileOverview
 * personalizedLearningPath - A function that suggests personalized learning paths based on student data.
 * PersonalizedLearningPathInput - The input type for the personalizedLearningPath function.
 * PersonalizedLearningPathOutput - The output type for the personalizedLearningPath function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedLearningPathInputSchema = z.object({
  studentId: z.string().describe('The unique identifier for the student.'),
  quizScores: z
    .record(z.number())
    .describe(
      'A map of quiz IDs to scores for the student (e.g., { quiz1: 85, quiz2: 92 }).'
    ),
  learningHistory: z
    .array(z.string())
    .describe(
      'A list of learning resources the student has already interacted with (e.g., [lesson1, video2]).'
    ),
});
export type PersonalizedLearningPathInput = z.infer<
  typeof PersonalizedLearningPathInputSchema
>;

const PersonalizedLearningPathOutputSchema = z.object({
  suggestedPaths: z
    .array(z.string())
    .describe(
      'A list of suggested learning paths tailored to the student (e.g., [path1, path2]).'
    ),
  reasoning: z
    .string()
    .describe(
      'Explanation of why the learning paths are suggested for the student.'
    ),
});
export type PersonalizedLearningPathOutput = z.infer<
  typeof PersonalizedLearningPathOutputSchema
>;

export async function personalizedLearningPath(
  input: PersonalizedLearningPathInput
): Promise<PersonalizedLearningPathOutput> {
  return personalizedLearningPathFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedLearningPathPrompt',
  input: {schema: PersonalizedLearningPathInputSchema},
  output: {schema: PersonalizedLearningPathOutputSchema},
  prompt: `You are an AI learning path generator. You are given student quiz scores and learning history and must return a list of suggested learning paths.

Student ID: {{{studentId}}}
Quiz Scores: {{{quizScores}}}
Learning History: {{{learningHistory}}}

Suggest learning paths that would help the student improve their scores and learn new topics. Explain your reasoning for suggesting these paths.

Output in the following JSON format: { suggestedPaths: [path1, path2], reasoning: explanation }`,
});

const personalizedLearningPathFlow = ai.defineFlow(
  {
    name: 'personalizedLearningPathFlow',
    inputSchema: PersonalizedLearningPathInputSchema,
    outputSchema: PersonalizedLearningPathOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
