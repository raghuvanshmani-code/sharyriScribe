'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Loader2, Wand2, RefreshCw } from 'lucide-react';
import { generateShayariFromTextAndTheme } from '@/ai/flows/generate-shayari-from-text-and-theme';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';
import ShayariCard from './shayari-card';
import type { Poem } from '@/lib/types';
import { useAuth } from '@/hooks/use-auth';

const generatorSchema = z.object({
  scenario: z.string().min(10, { message: 'Please describe the scenario in at least 10 characters.' }),
  emotion: z.string({ required_error: 'Please select an emotion.' }),
  language: z.string({ required_error: 'Please select a language.' }),
  keywords: z.string().optional(),
});

export default function ShayariGenerator() {
  const { toast } = useToast();
  const { user } = useAuth();

  const [isLoading, setIsLoading] = useState(false);
  const [shayaris, setShayaris] = useState<Poem[]>([]);
  const [lastSubmission, setLastSubmission] = useState<z.infer<typeof generatorSchema> | null>(null);

  const form = useForm<z.infer<typeof generatorSchema>>({
    resolver: zodResolver(generatorSchema),
    defaultValues: {
      scenario: '',
      emotion: 'Love',
      language: 'Urdu',
      keywords: '',
    }
  });

  const onSubmit = async (values: z.infer<typeof generatorSchema>) => {
    setIsLoading(true);
    setShayaris([]);
    setLastSubmission(values);

    try {
      const result = await generateShayariFromTextAndTheme({
        ...values,
      });
      const poems: Poem[] = result.shayariVariations.map((content, index) => ({
        id: `${Date.now()}-${index}`,
        userId: user?.uid || 'guest',
        content,
        scenario: values.scenario,
        emotion: values.emotion,
        language: values.language,
        keywords: values.keywords,
        createdAt: new Date(),
      }));
      setShayaris(poems);
    } catch (error) {
       toast({
        variant: 'destructive',
        title: 'Generation Failed',
        description: 'Could not generate shayari. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleRegenerate = () => {
    if (lastSubmission) {
      onSubmit(lastSubmission);
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-3">
      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Create Your Verse</CardTitle>
            <CardDescription>Fill in the details below to generate a unique shayari.</CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="scenario"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Scenario / Context</FormLabel>
                      <FormControl>
                        <Textarea rows={5} placeholder="e.g., A rainy evening, thinking of a long lost friend..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="emotion"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Emotion / Intent</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger><SelectValue placeholder="Select an emotion" /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {['Love', 'Sadness', 'Motivation', 'Friendship', 'Apology', 'Fun', 'Nostalgic'].map((e) => (
                            <SelectItem key={e} value={e}>{e}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                 <FormField
                  control={form.control}
                  name="language"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Language</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger><SelectValue placeholder="Select a language" /></SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {['Urdu', 'Hindi', 'English'].map((lang) => (
                            <SelectItem key={lang} value={lang}>{lang}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="keywords"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Keywords (Optional)</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g., moon, tears, smile" {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full" disabled={isLoading}>
                  {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Wand2 className="mr-2 h-4 w-4" />}
                  Generate Shayari
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>
      </div>

      <div className="md:col-span-2">
        <div className="space-y-4">
          {isLoading && (
            <div className="flex flex-col items-center justify-center rounded-lg border border-dashed p-12 text-center">
              <Loader2 className="h-12 w-12 animate-spin text-primary" />
              <p className="mt-4 text-lg font-semibold">Your AI poet is writing...</p>
              <p className="text-sm text-muted-foreground">Crafting the perfect words for you.</p>
            </div>
          )}

          {!isLoading && shayaris.length === 0 && (
            <Alert>
              <Wand2 className="h-4 w-4" />
              <AlertTitle>Ready to Create?</AlertTitle>
              <AlertDescription>
                Your generated shayari variations will appear here once you fill out the form.
              </AlertDescription>
            </Alert>
          )}

          {shayaris.length > 0 && (
            <>
              <div className="flex justify-end">
                <Button variant="outline" onClick={handleRegenerate} disabled={isLoading}>
                    <RefreshCw className="mr-2 h-4 w-4" />
                    Regenerate
                </Button>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                {shayaris.map((poem, index) => (
                  <ShayariCard
                    key={index}
                    poem={poem}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
