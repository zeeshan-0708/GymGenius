'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/layout/header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlusCircle, Trash2, Loader2, Send } from 'lucide-react';
import type { Exercise, SetData, Workout } from '@/lib/types';
import { useWorkouts } from '@/hooks/use-workouts';
import { generateWorkoutAnalysisAction } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';

export default function LogWorkoutPage() {
  const router = useRouter();
  const { addWorkout } = useWorkouts();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [userGoals, setUserGoals] = useState('Build muscle and increase strength.');

  const addExercise = () => {
    setExercises([
      ...exercises,
      {
        id: `ex-${Date.now()}`,
        name: '',
        bodyPart: '',
        sets: [{ id: `set-${Date.now()}`, reps: 0, weight: 0 }],
      },
    ]);
  };

  const removeExercise = (exerciseId: string) => {
    setExercises(exercises.filter((ex) => ex.id !== exerciseId));
  };

  const updateExercise = (exerciseId: string, field: keyof Exercise, value: any) => {
    setExercises(
      exercises.map((ex) =>
        ex.id === exerciseId ? { ...ex, [field]: value } : ex
      )
    );
  };

  const addSet = (exerciseId: string) => {
    setExercises(
      exercises.map((ex) =>
        ex.id === exerciseId
          ? {
              ...ex,
              sets: [...ex.sets, { id: `set-${Date.now()}`, reps: 0, weight: 0 }],
            }
          : ex
      )
    );
  };

  const removeSet = (exerciseId: string, setId: string) => {
    setExercises(
      exercises.map((ex) =>
        ex.id === exerciseId
          ? { ...ex, sets: ex.sets.filter((set) => set.id !== setId) }
          : ex
      )
    );
  };

  const updateSet = (exerciseId: string, setId: string, field: keyof SetData, value: any) => {
    setExercises(
      exercises.map((ex) =>
        ex.id === exerciseId
          ? {
              ...ex,
              sets: ex.sets.map((set) =>
                set.id === setId ? { ...set, [field]: Number(value) } : set
              ),
            }
          : ex
      )
    );
  };
  
  const handleFinishWorkout = async () => {
    if (exercises.length === 0 || exercises.some(ex => !ex.name || !ex.bodyPart)) {
        toast({
          variant: "destructive",
          title: "Incomplete Workout",
          description: "Please add at least one exercise and fill in all fields before submitting.",
        });
        return;
    }

    setIsSubmitting(true);
    const newWorkout: Workout = {
      id: `wo-${Date.now()}`,
      date: new Date().toISOString(),
      exercises: exercises,
      userGoals: userGoals,
    };

    const result = await generateWorkoutAnalysisAction(newWorkout);
    if (result.success && result.data) {
      addWorkout(result.data);
      toast({
        title: "Workout Analyzed!",
        description: "Your workout has been logged and analyzed successfully.",
      });
      router.push('/dashboard');
    } else {
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: result.error,
      });
    }
    setIsSubmitting(false);
  }

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header title="Log New Workout" />
      <main className="flex-1 p-4 md:p-6 lg:p-8">
        <div className="max-w-4xl mx-auto space-y-8">
            <Card>
                <CardHeader>
                    <CardTitle>Your Fitness Goal</CardTitle>
                </CardHeader>
                <CardContent>
                    <Label htmlFor="user-goals">Describe your primary goal for this workout session.</Label>
                     <Input
                        id="user-goals"
                        value={userGoals}
                        onChange={(e) => setUserGoals(e.target.value)}
                        placeholder="e.g., Build muscle, lose fat, improve cardio"
                        className="mt-2"
                    />
                </CardContent>
            </Card>

          {exercises.map((exercise, exIndex) => (
            <Card key={exercise.id}>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Exercise #{exIndex + 1}</CardTitle>
                <Button variant="ghost" size="icon" onClick={() => removeExercise(exercise.id)}>
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor={`ex-name-${exercise.id}`}>Exercise Name</Label>
                    <Input
                      id={`ex-name-${exercise.id}`}
                      placeholder="e.g., Bench Press"
                      value={exercise.name}
                      onChange={(e) => updateExercise(exercise.id, 'name', e.target.value)}
                    />
                  </div>
                  <div>
                    <Label htmlFor={`ex-bodypart-${exercise.id}`}>Body Part</Label>
                    <Input
                      id={`ex-bodypart-${exercise.id}`}
                      placeholder="e.g., Chest"
                      value={exercise.bodyPart}
                      onChange={(e) => updateExercise(exercise.id, 'bodyPart', e.target.value)}
                    />
                  </div>
                </div>
                {/* Sets */}
                <div className="space-y-2">
                  {exercise.sets.map((set, setIndex) => (
                    <div key={set.id} className="grid grid-cols-3 md:grid-cols-[1fr_1fr_1fr_auto] gap-2 items-center">
                      <Label className="md:hidden col-span-3">Set {setIndex + 1}</Label>
                      <div>
                        <Label htmlFor={`set-reps-${set.id}`} className="hidden md:block">Reps</Label>
                        <Input
                          id={`set-reps-${set.id}`}
                          type="number"
                          placeholder="Reps"
                          value={set.reps}
                          onChange={(e) => updateSet(exercise.id, set.id, 'reps', e.target.value)}
                        />
                      </div>
                      <div>
                        <Label htmlFor={`set-weight-${set.id}`} className="hidden md:block">Weight (lbs)</Label>
                        <Input
                          id={`set-weight-${set.id}`}
                          type="number"
                          placeholder="Weight"
                          value={set.weight}
                          onChange={(e) => updateSet(exercise.id, set.id, 'weight', e.target.value)}
                        />
                      </div>
                      <div className="hidden md:block"></div>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="self-end"
                        onClick={() => removeSet(exercise.id, set.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
                <Button variant="outline" size="sm" onClick={() => addSet(exercise.id)}>
                  <PlusCircle className="mr-2 h-4 w-4" /> Add Set
                </Button>
              </CardContent>
            </Card>
          ))}
          <div className="flex justify-between items-center">
            <Button variant="secondary" onClick={addExercise}>
              <PlusCircle className="mr-2 h-4 w-4" /> Add Exercise
            </Button>
            <Button size="lg" onClick={handleFinishWorkout} disabled={isSubmitting}>
              {isSubmitting ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Send className="mr-2 h-4 w-4" />
              )}
              Finish & Analyze Workout
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
