export const colors = {
  background: '#F3F4F6',
  white: '#FFFFFF',
  text: '#111827',
  mutedText: '#6B7280',
  border: '#E5E7EB',
  primary: '#2563EB',
  secondary: '#7C3AED',
  success: '#16A34A',
  warning: '#EA580C',
  danger: '#DC2626',
  surface: '#F9FAFB',
};

export function getWorkoutColor(type: string): string {
  switch (type) {
    case 'Easy Run': return '#22C55E';
    case 'Interval Training': return '#F97316';
    case 'Long Run': return '#3B82F6';
    case 'Tempo Run': return '#A855F7';
    case 'Strength': return '#EF4444';
    default: return '#6B7280';
  }
}
