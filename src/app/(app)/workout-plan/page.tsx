'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const weeklyPlan = [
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
    day: 'Day 3: Legs & Abs',
    focus: 'Legs',
    exercises: [
      { name: 'Squats', sets: '5 sets of 8-12 reps' },
      { name: 'Leg Press', sets: '4 sets of 10-15 reps' },
      { name: 'Romanian Deadlifts', sets: '3 sets of 10-12 reps' },
      { name: 'Leg Curls', sets: '3 sets of 15 reps' },
      { name: 'Leg Extensions', sets: '3 sets of 15 reps' },
      { name: 'Calf Raises', sets: '5 sets of 20 reps' },
      { name: 'Crunches', sets: '4 sets, to failure' },
      { name: 'Leg Raises', sets: '4 sets, to failure' },
    ],
  },
  {
    day: 'Day 4: Shoulders & Abs',
    focus: 'Push/Core',
    exercises: [
      { name: 'Overhead Press (Barbell)', sets: '4 sets of 8-12 reps' },
      { name: 'Seated Dumbbell Press', sets: '3 sets of 10-15 reps' },
      { name: 'Lateral Raises', sets: '4 sets of 12-15 reps' },
      { name: 'Front Raises', sets: '3 sets of 12-15 reps' },
      { name: 'Face Pulls', sets: '3 sets of 15-20 reps' },
      { name: 'Plank', sets: '4 sets, hold for 60 seconds' },
      { name: 'Russian Twists', sets: '3 sets of 20 reps (each side)' },
    ],
  },
  {
    day: 'Day 5: Full Body',
    focus: 'Compound Lifts',
    exercises: [
      { name: 'Squats', sets: '3 sets of 8-10 reps' },
      { name: 'Bench Press', sets: '3 sets of 8-10 reps' },
      { name: 'Deadlifts', sets: '3 sets of 5-8 reps' },
      { name: 'Overhead Press', sets: '3 sets of 8-10 reps' },
      { name: 'Pull-Ups', sets: '3 sets, to failure' },
    ],
  },
  { day: 'Day 6: Active Recovery', focus: 'Rest/Cardio', exercises: [{ name: 'Light Cardio', sets: '30-45 minutes of walking, jogging, or cycling' }] },
  { day: 'Day 7: Rest', focus: 'Rest', exercises: [{ name: 'Full Rest Day', sets: 'Allow your body to recover and rebuild.' }] },
];

export default function WorkoutPlanPage() {
  return (
    <main className="flex-1 p-4 md:p-6 lg:p-8">
      <div className="max-w-4xl mx-auto space-y-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">7-Day Workout Plan</h1>
          <p className="text-muted-foreground mt-2">
            A balanced weekly schedule designed to target all major muscle groups for comprehensive strength and muscle development. Adjust weights to challenge yourself while maintaining proper form.
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Weekly Schedule</CardTitle>
            <CardDescription>Click on each day to see the detailed workout.</CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {weeklyPlan.map((plan, index) => (
                <AccordionItem value={`item-${index}`} key={index}>
                  <AccordionTrigger className="text-lg font-semibold">{plan.day}</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-3 pl-2">
                       <p className="font-semibold text-primary">Focus: {plan.focus}</p>
                       <ul className="list-disc pl-5 space-y-2">
                          {plan.exercises.map((exercise, exIndex) => (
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
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
