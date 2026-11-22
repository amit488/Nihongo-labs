export function localDateKey(date: Date, timeZone: string): string {
  const parts = new Intl.DateTimeFormat('en-CA', {
    timeZone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(date);
  const pick = (type: string) => parts.find((part) => part.type === type)?.value ?? '';
  return `${pick('year')}-${pick('month')}-${pick('day')}`;
}

export function consecutiveStreak(dateKeys: string[], todayKey: string): number {
  const active = new Set(dateKeys);
  const today = new Date(`${todayKey}T00:00:00.000Z`);
  const cursor = new Date(today);
  if (!active.has(todayKey)) cursor.setUTCDate(cursor.getUTCDate() - 1);
  let streak = 0;
  while (active.has(cursor.toISOString().slice(0, 10))) {
    streak += 1;
    cursor.setUTCDate(cursor.getUTCDate() - 1);
  }
  return streak;
}

export function addInterval(start: Date, interval: 'month' | 'year' | 'lifetime', count = 1): Date | null {
  if (interval === 'lifetime') return null;
  if (!Number.isInteger(count) || count < 1) throw new RangeError('Interval count must be a positive integer.');
  const result = new Date(start);
  if (Number.isNaN(result.getTime())) throw new RangeError('Start must be a valid date.');
  const originalDay = result.getUTCDate();
  // Move to the first of the target month before restoring the day, avoiding
  // JS Date overflow (e.g. January 31 + one month becoming March 3).
  result.setUTCDate(1);
  if (interval === 'month') result.setUTCMonth(result.getUTCMonth() + count);
  else result.setUTCFullYear(result.getUTCFullYear() + count);
  const daysInTargetMonth = new Date(Date.UTC(result.getUTCFullYear(), result.getUTCMonth() + 1, 0)).getUTCDate();
  result.setUTCDate(Math.min(originalDay, daysInTargetMonth));
  return result;
}
