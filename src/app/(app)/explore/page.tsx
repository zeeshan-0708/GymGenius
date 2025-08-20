
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import WorkoutPlanPage from "@/app/(app)/workout-plan/page";
import AiCoachPage from "@/app/(app)/ai-coach/page";

export default function ExplorePage() {
  return (
    <main className="flex-1 p-4 md:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Explore</h1>
          <p className="text-muted-foreground mt-2">
            Discover workout plans and get answers from our AI Fitness Coach.
          </p>
        </div>

        <Tabs defaultValue="workout-plans" className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-secondary">
            <TabsTrigger value="workout-plans">Workout Plans</TabsTrigger>
            <TabsTrigger value="ai-coach">AI Coach</TabsTrigger>
          </TabsList>
          <TabsContent value="workout-plans">
            <WorkoutPlanPage />
          </TabsContent>
          <TabsContent value="ai-coach">
            <AiCoachPage />
          </TabsContent>
        </Tabs>
      </div>
    </main>
  )
}
