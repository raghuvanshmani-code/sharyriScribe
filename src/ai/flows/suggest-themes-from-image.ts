'use server';

/**
 * @fileOverview Analyzes an image and suggests relevant themes for shayari generation.
 *
 * - suggestThemesFromImage - A function that handles the image analysis and theme suggestion process.
 * - SuggestThemesFromImageInput - The input type for the suggestThemesFromImage function.
 * - SuggestThemesFromImageOutput - The return type for the suggestThemesFromImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestThemesFromImageInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      "A photo to analyze, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type SuggestThemesFromImageInput = z.infer<typeof SuggestThemesFromImageInputSchema>;

const SuggestThemesFromImageOutputSchema = z.object({
  themes: z.array(z.string()).describe('A list of themes suggested by the image.'),
});
export type SuggestThemesFromImageOutput = z.infer<typeof SuggestThemesFromImageOutputSchema>;

export async function suggestThemesFromImage(input: SuggestThemesFromImageInput): Promise<SuggestThemesFromImageOutput> {
  return suggestThemesFromImageFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestThemesFromImagePrompt',
  input: {schema: SuggestThemesFromImageInputSchema},
  output: {schema: SuggestThemesFromImageOutputSchema},
  prompt: `You are an AI assistant that analyzes images and suggests themes relevant to the image.\n\n  Analyze the image provided and extract 3-4 themes that could be used for generating shayari.\n\n  Image: {{media url=imageDataUri}}\n\n  Themes:`,
});

const suggestThemesFromImageFlow = ai.defineFlow(
  {
    name: 'suggestThemesFromImageFlow',
    inputSchema: SuggestThemesFromImageInputSchema,
    outputSchema: SuggestThemesFromImageOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
