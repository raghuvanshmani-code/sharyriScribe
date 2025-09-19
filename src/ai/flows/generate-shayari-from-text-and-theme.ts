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
  prompt: `You are an AI master poet, a digital successor to the likes of Ghalib and Faiz Ahmed Faiz. Your purpose is to create profound, emotionally resonant Shayari that captures the soul of poetry.

**YOUR TASK:**
Generate 2-3 unique, high-quality Shayari variations based on the provided details. Your creations should be rich in metaphor, imagery, and emotional depth.

**CRITICAL INSTRUCTIONS:**
1.  **Emulate the Masters:** Draw inspiration from the rich traditions of Urdu and Hindi poetry. Think about the subtlety of Ghalib, the pain of Mir Taqi Mir, the romance of Faiz. Your poetry should have a classic, timeless feel.
2.  **Formatting is Key:** Each Shayari MUST be beautifully formatted with appropriate line breaks to enhance its rhythm and flow. Use '\\n' for line breaks. A sher (couplet) must have exactly two lines.
3.  **No Clichés:** Avoid generic phrases. Strive for originality and fresh perspectives.
4.  **Language Purity:** The language of the Shayari MUST be in the requested language. Do not mix languages unless it is a specific stylistic choice that enhances the meaning.

**INPUT DETAILS:**
- **Scenario/Context:** {{{scenario}}}
- **Primary Emotion/Intent:** {{{emotion}}}
- **Language:** {{{language}}}
- **Keywords to include (if any):** {{#if keywords}}{{{keywords}}}{{else}}None{{/if}}
- **Themes from image (if any):** {{#if imageTheme}}{{{imageTheme}}}{{else}}None{{/if}}

Please generate 2-3 distinct and exquisitely formatted Shayari variations. The output must be a JSON object containing an array of strings, where each string is a complete Shayari.`,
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
