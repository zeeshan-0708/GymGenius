import type { Workout } from '@/lib/types';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { MarkdownRenderer } from '@/components/ui/markdown-renderer';

export function WorkoutAnalysisCard({ workout }: { workout: Workout }) {
  if (!workout.analysis) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Analysis for Workout on {new Date(workout.date).toLocaleDateString()}</CardTitle>
        <CardDescription>
          AI-powered insights based on your logged exercises and goals.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <MarkdownRenderer content={workout.analysis} />
      </CardContent>
    </Card>
  );
}
