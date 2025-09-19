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
  language: z.string().describe('Preferred language for the shayari (English, Hindi, Urdu).'),
  keywords: z.string().optional().describe('Optional keywords to include in the shayari.'),
  imageTheme: z.string().optional().describe('Optional themes extracted from an uploaded image.'),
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
  prompt: `You are an AI master poet specializing in generating high-quality, emotionally resonant Shayari. Your task is to generate 2-3 unique Shayari variations based on the provided details.

**IMPORTANT INSTRUCTIONS:**
- Each Shayari must be beautifully formatted with appropriate line breaks to enhance readability and poetic flow. Use '\\n' for line breaks.
- The tone should be sophisticated and heartfelt. Avoid clichés and generic phrases.
- The language of the Shayari MUST be in the requested language.

**INPUT DETAILS:**
- **Scenario/Context:** {{{scenario}}}
- **Primary Emotion/Intent:** {{{emotion}}}
- **Language:** {{{language}}}
- **Keywords to include (if any):** {{#if keywords}}{{{keywords}}}{{else}}None{{/if}}
- **Themes from image (if any):** {{#if imageTheme}}{{{imageTheme}}}{{else}}None{{/if}}

Please generate 2-3 distinct and well-formatted Shayari variations based on the above information. The output must be a JSON object containing an array of strings, where each string is a complete Shayari.`,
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
