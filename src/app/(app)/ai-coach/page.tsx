
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Loader2, Sparkles, Send } from 'lucide-react';
import { fitnessQuestion } from '@/ai/flows/fitness-qa-flow';
import { useToast } from '@/hooks/use-toast';
import { MarkdownRenderer } from '@/components/ui/markdown-renderer';

export default function AiCoachPage() {
  const { toast } = useToast();
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAskQuestion = async () => {
    if (!question.trim()) {
      toast({
        variant: 'destructive',
        title: 'Question is empty',
        description: 'Please enter a question to ask the AI coach.',
      });
      return;
    }

    setIsLoading(true);
    setAnswer('');
    try {
      const result = await fitnessQuestion({ question });
      setAnswer(result.answer);
    } catch (error) {
      console.error('Error asking fitness question:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Failed to get an answer from the AI coach. Please try again.',
      });
    }
    setIsLoading(false);
  };

  return (
    <div className="space-y-6">
        <Card className="bg-secondary">
          <CardHeader>
            <CardTitle>Ask a Question</CardTitle>
            <CardDescription>
              Get instant, AI-powered answers to your fitness-related questions.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Textarea
              id="question"
              placeholder="e.g., What are the best exercises to target lower abs?"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              rows={4}
              disabled={isLoading}
              className="bg-background"
            />
            <Button onClick={handleAskQuestion} disabled={isLoading} className="w-full bg-primary hover:bg-primary/90">
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Send className="mr-2 h-4 w-4" />
              )}
              Ask Coach
            </Button>
          </CardContent>
        </Card>

        {isLoading && (
            <div className="flex justify-center items-center p-8">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
        )}

        {answer && (
          <Card className="bg-secondary">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                AI Coach&apos;s Answer
              </CardTitle>
            </CardHeader>
            <CardContent>
              <MarkdownRenderer content={answer} />
            </CardContent>
          </Card>
        )}
      </div>
  );
}
