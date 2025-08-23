// This file is machine-generated - edit at your own risk.

'use server';

/**
 * @fileOverview An AI flow that suggests relevant images for timeline events based on the event's description.
 *
 * - suggestTimelineImage - A function that suggests relevant images for timeline events.
 * - SuggestTimelineImageInput - The input type for the suggestTimelineImage function.
 * - SuggestTimelineImageOutput - The return type for the suggestTimelineImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestTimelineImageInputSchema = z.object({
  eventDescription: z
    .string()
    .describe('The description of the timeline event.'),
});
export type SuggestTimelineImageInput = z.infer<typeof SuggestTimelineImageInputSchema>;

const SuggestTimelineImageOutputSchema = z.object({
  suggestedImage: z.string().describe('A data URI of a suggested image.'),
  reason: z.string().describe('The reason why the image was suggested.'),
});
export type SuggestTimelineImageOutput = z.infer<typeof SuggestTimelineImageOutputSchema>;

export async function suggestTimelineImage(input: SuggestTimelineImageInput): Promise<SuggestTimelineImageOutput> {
  return suggestTimelineImageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestTimelineImagePrompt',
  input: {schema: SuggestTimelineImageInputSchema},
  output: {schema: SuggestTimelineImageOutputSchema},
  prompt: `You are an AI assistant that suggests relevant images for timeline events based on the event's description.\n\nGiven the following event description: {{{eventDescription}}}, suggest an image that would be appropriate for the timeline event. Explain the reasoning behind the suggestion.\n\nOutput the suggested image as a data URI, and the reasoning behind the suggestion.`, 
});

const suggestTimelineImageFlow = ai.defineFlow(
  {
    name: 'suggestTimelineImageFlow',
    inputSchema: SuggestTimelineImageInputSchema,
    outputSchema: SuggestTimelineImageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
