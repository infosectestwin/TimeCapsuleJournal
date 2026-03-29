export function formatDate(value: string | Date) {
  const date = new Date(value);
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  }).format(date);
}

export function formatCountdown(days: number) {
  if (days <= 0) return 'Unlocking soon';
  return `${days} day${days === 1 ? '' : 's'}`;
}
