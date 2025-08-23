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

const reasoningPrompt = ai.definePrompt({
    name: 'suggestTimelineImageReasoningPrompt',
    input: { schema: z.object({ eventDescription: z.string() }) },
    output: { schema: z.object({ reason: z.string() }) },
    prompt: `You are an AI assistant that suggests relevant images for timeline events.
    Given the event description: {{{eventDescription}}}, briefly explain the reasoning for an image that would be appropriate.`,
});

const suggestTimelineImageFlow = ai.defineFlow(
  {
    name: 'suggestTimelineImageFlow',
    inputSchema: SuggestTimelineImageInputSchema,
    outputSchema: SuggestTimelineImageOutputSchema,
  },
  async (input) => {
    const { media } = await ai.generate({
      model: 'googleai/gemini-2.0-flash-preview-image-generation',
      prompt: `A historical, artistic depiction of: ${input.eventDescription}`,
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
      },
    });

    const reasoning = await reasoningPrompt(input);

    if (!media?.url) {
      throw new Error('Image generation failed.');
    }

    return {
      suggestedImage: media.url,
      reason: reasoning.output?.reason || "An AI-generated artistic depiction based on the event's description.",
    };
  }
);
