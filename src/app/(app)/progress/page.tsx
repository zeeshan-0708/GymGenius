import { ProgressCharts } from '@/components/progress/progress-charts';
import { AiInsightsCard } from '@/components/progress/ai-insights-card';

export default function ProgressPage() {
  return (
    <main className="flex-1 p-4 md:p-6 lg:p-8 grid gap-8">
      <div className="max-w-6xl mx-auto w-full">
        <h1 className="text-3xl font-bold tracking-tight mb-6">Progress Overview</h1>
        <div className="space-y-8">
          <ProgressCharts />
          <AiInsightsCard />
        </div>
      </div>
    </main>
  );
}
