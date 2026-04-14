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
