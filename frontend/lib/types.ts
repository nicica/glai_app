export type TrainingPhase = {
  name: string;
  description: string;
  duration: string;
};

export type Workout = {
  id: string;
  date: string;
  title: string;
  exercises: string[];
  done: boolean;
  type: string;
  intensity: string;
  duration: string;
  description: string;
  coachNote: string;
  aiSummary: string;
  plan: TrainingPhase[];
};

export type UserProfile = {
  userId?: number;
  name: string;
  email: string;
  dateOfBirth?: string;
  fitnessLevel: string;
  goal: string;
  eventType: string;
  eventDate: string;
  daysPerWeek: string;
  experience: string;
};