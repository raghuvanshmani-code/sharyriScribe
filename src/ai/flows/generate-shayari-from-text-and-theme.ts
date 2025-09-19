'use server';

/**
 * @fileOverview Generates unique shayari variations based on the text and themes of images.
 *
 * - generateShayariFromTextAndTheme - A function that handles the shayari generation process.
 * - GenerateShayariFromTextAndThemeInput - The input type for the generateShayariFromTextAndTheme function.
 * - GenerateShayariFromTextAndThemeOutput - The return type for the generateShayariFromTextAndTheme function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateShayariFromTextAndThemeInputSchema = z.object({
  scenario: z.string().describe('The scenario or context for the shayari.'),
  emotion: z.string().describe('The emotion or intent of the shayari (e.g., Love, Sadness).'),
  keywords: z.string().optional().describe('Optional keywords to include in the shayari.'),
  imageTheme: z.string().optional().describe('Optional themes extracted from an uploaded image.'),
  userPreferences: z.object({
    language: z.string().describe('Preferred language for the shayari (English, Hindi, Urdu).'),
    writingStyle: z.string().describe('Preferred writing style (Modern, Romantic, Sad, etc.).'),
  }).optional().describe('User profile preferences to tailor the shayari.'),
});
export type GenerateShayariFromTextAndThemeInput = z.infer<typeof GenerateShayariFromTextAndThemeInputSchema>;

const GenerateShayariFromTextAndThemeOutputSchema = z.object({
  shayariVariations: z.array(z.string()).describe('An array of 2-3 shayari variations.'),
});
export type GenerateShayariFromTextAndThemeOutput = z.infer<typeof GenerateShayariFromTextAndThemeOutputSchema>;

export async function generateShayariFromTextAndTheme(input: GenerateShayariFromTextAndThemeInput): Promise<GenerateShayariFromTextAndThemeOutput> {
  return generateShayariFromTextAndThemeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateShayariFromTextAndThemePrompt',
  input: {schema: GenerateShayariFromTextAndThemeInputSchema},
  output: {schema: GenerateShayariFromTextAndThemeOutputSchema},
  prompt: `You are an AI poet specializing in generating Shayari (a form of Urdu poetry). You are given a scenario, emotion, optional keywords and optional themes from an image, and user preferences to generate 2-3 unique Shayari variations.

Scenario/Context: {{{scenario}}}
Emotion/Intent: {{{emotion}}}
Keywords: {{#if keywords}}{{{keywords}}}{{else}}None{{/if}}
Image Themes: {{#if imageTheme}}{{{imageTheme}}}{{else}}None{{/if}}
User Preferences:
  Language: {{#if userPreferences}}{{{userPreferences.language}}}{{else}}Any{{/if}}
  Writing Style: {{#if userPreferences}}{{{userPreferences.writingStyle}}}{{else}}Any{{/if}}

Generate 2-3 distinct Shayari variations based on the above information. Ensure each variation captures the essence of the scenario, emotion, and any provided keywords or image themes. Adhere to the user's preferred language and writing style if provided. The output should be an array of strings, where each string is a Shayari variation.

Output:`,
});

const generateShayariFromTextAndThemeFlow = ai.defineFlow(
  {
    name: 'generateShayariFromTextAndThemeFlow',
    inputSchema: GenerateShayariFromTextAndThemeInputSchema,
    outputSchema: GenerateShayariFromTextAndThemeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
