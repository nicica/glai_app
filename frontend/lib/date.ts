export function daysUntil(dateString: string): number {
  const today = new Date();
  const eventDate = new Date(dateString);
  const diffTime = eventDate.getTime() - today.getTime();
  return Math.max(0, Math.ceil(diffTime / (1000 * 60 * 60 * 24)));
}

export function isSameDate(dateA: Date, dateB: Date): boolean {
  return dateA.getDate() === dateB.getDate() && dateA.getMonth() === dateB.getMonth() && dateA.getFullYear() === dateB.getFullYear();
}

export function formatMonthYear(date: Date): string {
  return date.toLocaleString('default', { month: 'long', year: 'numeric' });
}

export function formatDateLabel(dateString?: string): string {
  if (!dateString) return 'Select date';
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return 'Select date';
  return date.toLocaleDateString('default', { year: 'numeric', month: 'long', day: 'numeric' });
}

export function toIsoDate(date: Date): string {
  const year = date.getFullYear();
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');
  return `${year}-${month}-${day}`;
}