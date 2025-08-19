import { Header } from '@/components/layout/header';
import { ProgressCharts } from '@/components/progress/progress-charts';
import { AiInsightsCard } from '@/components/progress/ai-insights-card';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

export default function ProgressPage() {
  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Your Progress" />
      <main className="flex-1 p-4 md:p-6 lg:p-8 grid gap-8">
        <div>
          <h2 className="text-2xl font-bold tracking-tight mb-4">Performance Metrics</h2>
          <ProgressCharts />
        </div>
        <div>
          <h2 className="text-2xl font-bold tracking-tight mb-4">AI-Powered Insights</h2>
          <AiInsightsCard />
        </div>
      </main>
    </div>
  );
}
