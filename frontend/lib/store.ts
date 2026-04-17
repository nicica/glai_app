import type { UserProfile, Workout } from '@/lib/types';

type StoreState = {
  hasCompletedOnboarding: boolean;
  profile: UserProfile | null;
  trainingPlan: Workout[];
};

const state: StoreState = {
  hasCompletedOnboarding: false,
  profile: null,
  trainingPlan: [],
};

export function hasCompletedOnboarding(): boolean {
  return state.hasCompletedOnboarding;
}

export function getUserProfile(): UserProfile | null {
  return state.profile;
}

export function saveUserProfile(profile: UserProfile, trainingPlan: Workout[] = []): void {
  state.profile = profile;
  state.hasCompletedOnboarding = true;
  state.trainingPlan = trainingPlan;
}

export function getTrainingPlan(): Workout[] {
  return state.trainingPlan;
}

export function setTrainingPlan(trainingPlan: Workout[]): void {
  state.trainingPlan = trainingPlan;
}

export function getWorkoutById(workoutId: string): Workout | undefined {
  return state.trainingPlan.find((workout) => workout.id === workoutId);
}

export function updateWorkoutCompletion(workoutId: string, done: boolean): Workout[] {
  state.trainingPlan = state.trainingPlan.map((workout) => workout.id === workoutId ? { ...workout, done } : workout);
  return state.trainingPlan;
}

export function resetAppData(): void {
  state.hasCompletedOnboarding = false;
  state.profile = null;
  state.trainingPlan = [];
}