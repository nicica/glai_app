import type { UserProfile, Workout } from '@/lib/types';

const API_BASE_URL = 'http://192.168.0.20:5000';

function ensureOk(response: Response, fallbackMessage: string) {
  if (!response.ok) throw new Error(fallbackMessage);
}

export async function checkEmailExists(email: string): Promise<boolean> {
  const response = await fetch(`${API_BASE_URL}/users/check-email?email=${encodeURIComponent(email)}`);
  ensureOk(response, 'Could not verify email');
  const data = await response.json();
  return Boolean(data.exists);
}

export async function createUser(profile: UserProfile): Promise<{ id: number; email: string }> {
  const response = await fetch(`${API_BASE_URL}/users`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: profile.email,
      user_data: {
        name: profile.name,
        dateOfBirth: profile.dateOfBirth,
        fitnessLevel: profile.fitnessLevel,
        goal: profile.goal,
        eventType: profile.eventType,
        eventDate: profile.eventDate,
        daysPerWeek: profile.daysPerWeek,
        experience: profile.experience,
      },
    }),
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.error ?? 'Could not create user');
  return data;
}

export async function generateAndStorePlan(userId: number): Promise<Workout[]> {
  const response = await fetch(`${API_BASE_URL}/plans/generate`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ user_id: userId }),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error ?? 'Could not generate plan');
  return data.plan as Workout[];
}
