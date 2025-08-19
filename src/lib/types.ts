export interface SetData {
  id: string;
  reps: number;
  weight: number;
  unit: 'lbs' | 'kg';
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

export type LoginForm = {
  email: string;
  password?: string;
};

export type SignUpForm = {
  name: string;
  email: string;
  password?: string;
};
