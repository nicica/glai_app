export type TrainingPhase = {
  name: string;
  description: string;
  duration: string;
};

export type Workout = {
  id: string;
  date: string;
  title: string;
  type: string;
  duration: string;
  intensity: string;
  description: string;
  coachNote: string;
  aiSummary: string;
  completed: boolean;
  plan: TrainingPhase[];
};

export type UserProfile = {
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
