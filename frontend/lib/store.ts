import type { UserProfile, Workout } from '@/lib/types';
import { generateTrainingPlan } from '@/lib/trainingData';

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

export function saveUserProfile(profile: UserProfile): void {
  state.profile = profile;
  state.hasCompletedOnboarding = true;
  state.trainingPlan = generateTrainingPlan(profile);
}

export function getTrainingPlan(profile?: UserProfile | null): Workout[] {
  if (state.trainingPlan.length > 0) return state.trainingPlan;
  if (profile) {
    state.trainingPlan = generateTrainingPlan(profile);
    return state.trainingPlan;
  }
  return [];
}

export function updateWorkoutCompletion(workoutId: string, completed: boolean): Workout[] {
  state.trainingPlan = state.trainingPlan.map((workout) => workout.id === workoutId ? { ...workout, completed } : workout);
  return state.trainingPlan;
}

export function resetAppData(): void {
  state.hasCompletedOnboarding = false;
  state.profile = null;
  state.trainingPlan = [];
}
