import { Redirect } from 'expo-router';
import { hasCompletedOnboarding } from '@/lib/store';

export default function Index() {
  return <Redirect href={hasCompletedOnboarding() ? '/(tabs)/home' : '/onboarding'} />;
}
