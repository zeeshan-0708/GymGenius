
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, Loader2 } from 'lucide-react';
import { useWorkouts } from '@/hooks/use-workouts';
import { generateProgressInsightsAction } from '@/app/actions';
import { MarkdownRenderer } from '@/components/ui/markdown-renderer';
import { useToast } from '@/hooks/use-toast';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

export function AiInsightsCard() {
  const { workouts, isLoaded } = useWorkouts();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [insights, setInsights] = useState<string | null>(null);

  const handleGenerateInsights = async () => {
    setIsLoading(true);
    setInsights(null);
    const result = await generateProgressInsightsAction(workouts);
    if (result.success && result.data) {
      setInsights(result.data);
    } else {
      toast({
        variant: 'destructive',
        title: 'Failed to get insights',
        description: result.error,
      });
    }
    setIsLoading(false);
  };

  return (
    <Card className="bg-secondary">
      <CardHeader>
        <CardTitle>AI-Powered Insights</CardTitle>
        <CardDescription>
          Get a comprehensive analysis of your workout history to understand trends, plateaus, and opportunities for growth.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button onClick={handleGenerateInsights} disabled={isLoading || !isLoaded || workouts.length < 2} className="w-full md:w-auto bg-primary hover:bg-primary/90">
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          Analyze My Progress
        </Button>

        {workouts.length < 2 && isLoaded && (
          <Alert variant="destructive" className="bg-yellow-900/50 border-yellow-500 text-yellow-300">
            <AlertTitle>Not Enough Data</AlertTitle>
            <AlertDescription>You need to log at least two workouts to generate a progress analysis.</AlertDescription>
          </Alert>
        )}
        
        {insights && (
            <div className="p-4 border rounded-lg bg-background">
                <MarkdownRenderer content={insights} />
            </div>
        )}

      </CardContent>
    </Card>
  );
}
