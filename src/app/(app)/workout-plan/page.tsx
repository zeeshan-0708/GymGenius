
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const muscleGainPlan = [
  {
    day: 'Day 1: Chest & Triceps',
    focus: 'Push',
    exercises: [
      { name: 'Bench Press', sets: '4 sets of 8-12 reps' },
      { name: 'Incline Dumbbell Press', sets: '3 sets of 10-15 reps' },
      { name: 'Dumbbell Flyes', sets: '3 sets of 12-15 reps' },
      { name: 'Tricep Dips', sets: '4 sets, to failure' },
      { name: 'Tricep Pushdowns', sets: '3 sets of 12-15 reps' },
      { name: 'Overhead Tricep Extension', sets: '3 sets of 10-12 reps' },
    ],
  },
  {
    day: 'Day 2: Back & Biceps',
    focus: 'Pull',
    exercises: [
      { name: 'Deadlifts', sets: '4 sets of 5-8 reps' },
      { name: 'Pull-Ups', sets: '4 sets, to failure' },
      { name: 'Bent Over Rows', sets: '3 sets of 8-12 reps' },
      { name: 'Seated Cable Rows', sets: '3 sets of 10-15 reps' },
      { name: 'Barbell Curls', sets: '4 sets of 10-12 reps' },
      { name: 'Hammer Curls', sets: '3 sets of 12-15 reps' },
    ],
  },
  {
    day: 'Day 3: Legs',
    focus: 'Lower Body',
    exercises: [
      { name: 'Squats', sets: '5 sets of 8-12 reps' },
      { name: 'Leg Press', sets: '4 sets of 10-15 reps' },
      { name: 'Romanian Deadlifts', sets: '3 sets of 10-12 reps' },
      { name: 'Leg Curls', sets: '3 sets of 15 reps' },
      { name: 'Leg Extensions', sets: '3 sets of 15 reps' },
      { name: 'Calf Raises', sets: '5 sets of 20 reps' },
    ],
  },
  { day: 'Day 4: Rest', focus: 'Recovery', exercises: [{ name: 'Full Rest Day', sets: 'Allow your body to recover and rebuild.' }] },
  {
    day: 'Day 5: Shoulders & Abs',
    focus: 'Push/Core',
    exercises: [
      { name: 'Overhead Press (Barbell)', sets: '4 sets of 8-12 reps' },
      { name: 'Seated Dumbbell Press', sets: '3 sets of 10-15 reps' },
      { name: 'Lateral Raises', sets: '4 sets of 12-15 reps' },
      { name: 'Face Pulls', sets: '3 sets of 15-20 reps' },
      { name: 'Plank', sets: '4 sets, hold for 60 seconds' },
      { name: 'Leg Raises', sets: '4 sets, to failure' },
    ],
  },
  {
    day: 'Day 6: Full Body',
    focus: 'Compound Lifts',
     exercises: [
      { name: 'Squats', sets: '3 sets of 8-10 reps' },
      { name: 'Bench Press', sets: '3 sets of 8-10 reps' },
      { name: 'Pull-Ups', sets: '3 sets, to failure' },
      { name: 'Overhead Press', sets: '3 sets of 8-10 reps' },
    ],
  },
  { day: 'Day 7: Rest', focus: 'Rest', exercises: [{ name: 'Full Rest Day', sets: 'Allow your body to recover and rebuild.' }] },
];

const fatLossPlan = [
    {
    day: 'Day 1: Full Body HIIT & Cardio',
    focus: 'High-Intensity Interval Training',
    exercises: [
      { name: 'Warm-up', sets: '5-10 minutes of light jogging' },
      { name: 'Burpees', sets: '4 sets of 30 seconds on, 30 seconds off' },
      { name: 'Kettlebell Swings', sets: '4 sets of 30 seconds on, 30 seconds off' },
      { name: 'Jump Squats', sets: '4 sets of 30 seconds on, 30 seconds off' },
      { name: 'Push-ups', sets: '4 sets, to failure' },
      { name: 'Treadmill Sprints', sets: '20 minutes (1 min sprint, 1 min walk)' },
    ],
  },
  {
    day: 'Day 2: Upper Body Strength Circuit',
    focus: 'Strength & Endurance',
    exercises: [
      { name: 'Dumbbell Bench Press', sets: '3 circuits of 15 reps' },
      { name: 'Dumbbell Rows', sets: '3 circuits of 15 reps (each arm)' },
      { name: 'Arnold Press', sets: '3 circuits of 15 reps' },
      { name: 'Bicep Curls to Overhead Press', sets: '3 circuits of 15 reps' },
      { name: 'Tricep Dips (on bench)', sets: '3 circuits, to failure' },
      { name: 'Battle Ropes', sets: '3 sets of 30 seconds' },
    ],
  },
  {
    day: 'Day 3: Lower Body & Core Circuit',
    focus: 'Strength & Core',
    exercises: [
      { name: 'Goblet Squats', sets: '3 circuits of 20 reps' },
      { name: 'Walking Lunges', sets: '3 circuits of 20 reps (each leg)' },
      { name: 'Glute Bridges', sets: '3 circuits of 20 reps' },
      { name: 'Plank', sets: '3 circuits, hold for 60 seconds' },
      { name: 'Bicycle Crunches', sets: '3 circuits of 30 reps' },
    ],
  },
  { day: 'Day 4: Active Recovery', focus: 'Rest & Flexibility', exercises: [{ name: 'Light Cardio', sets: '30-45 minutes of walking or cycling, followed by stretching.' }] },
  {
    day: 'Day 5: Full Body Strength',
    focus: 'Compound Lifts',
    exercises: [
      { name: 'Deadlifts', sets: '3 sets of 10 reps' },
      { name: 'Squats', sets: '3 sets of 12 reps' },
      { name: 'Pull-Ups / Lat Pulldowns', sets: '3 sets of 10-12 reps' },
      { name: 'Overhead Press', sets: '3 sets of 12 reps' },
      { name: 'Russian Twists', sets: '3 sets of 20 reps (each side)' },
    ],
  },
    { day: 'Day 6: Steady-State Cardio', focus: 'Endurance', exercises: [{ name: 'Jogging, Cycling, or Elliptical', sets: '45-60 minutes at a moderate pace' }] },
    { day: 'Day 7: Rest', focus: 'Rest', exercises: [{ name: 'Full Rest Day', sets: 'Allow your body to recover and prepare for the next week.' }] },
];

const PlanAccordion = ({ plan }: { plan: typeof muscleGainPlan }) => (
  <Accordion type="single" collapsible className="w-full">
    {plan.map((item, index) => (
      <AccordionItem value={`item-${index}`} key={index}>
        <AccordionTrigger className="text-lg font-semibold">{item.day}</AccordionTrigger>
        <AccordionContent>
          <div className="space-y-3 pl-2">
            <p className="font-semibold text-primary">Focus: {item.focus}</p>
            <ul className="list-disc pl-5 space-y-2">
              {item.exercises.map((exercise, exIndex) => (
                <li key={exIndex}>
                  <span className="font-medium">{exercise.name}:</span>
                  <span className="text-muted-foreground ml-2">{exercise.sets}</span>
                </li>
              ))}
            </ul>
          </div>
        </AccordionContent>
      </AccordionItem>
    ))}
  </Accordion>
);


export default function WorkoutPlanPage() {
  return (
    <main className="flex-1 p-4 md:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Workout Plans</h1>
          <p className="text-muted-foreground mt-2">
            Select a plan based on your fitness goals. Adjust weights to challenge yourself while maintaining proper form.
          </p>
        </div>

        <Tabs defaultValue="muscle-gain">
            <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="muscle-gain">Muscle Gain</TabsTrigger>
                <TabsTrigger value="fat-loss">Fat Loss</TabsTrigger>
            </TabsList>
            <TabsContent value="muscle-gain">
                <Card>
                  <CardHeader>
                    <CardTitle>7-Day Muscle Gain Plan</CardTitle>
                    <CardDescription>A schedule designed for hypertrophy and strength development.</CardDescription>
                  </CardHeader>
                  <CardContent>
                      <PlanAccordion plan={muscleGainPlan} />
                  </CardContent>
                </Card>
            </TabsContent>
            <TabsContent value="fat-loss">
               <Card>
                  <CardHeader>
                    <CardTitle>7-Day Fat Loss Plan</CardTitle>
                    <CardDescription>This plan focuses on high-intensity interval training (HIIT) and circuits to maximize calorie burn.</CardDescription>
                  </CardHeader>
                  <CardContent>
                     <PlanAccordion plan={fatLossPlan} />
                  </CardContent>
                </Card>
            </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}

    