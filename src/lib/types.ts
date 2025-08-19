export interface SetData {
  id: string;
  reps: number;
  weight: number;
}

export interface Exercise {
  id: string;
  name: string;
  sets: SetData[];
  bodyPart: string;
}

export interface Workout {
  id: string;
  date: string;
  exercises: Exercise[];
  analysis?: string;
  userGoals?: string;
}
