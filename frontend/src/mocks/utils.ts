export function isoDaysAgo(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString();
}

export function seededSeries(days: number, base: number, spread: number): { timestamp: string; value: number }[] {
  return Array.from({ length: days }, (_, i) => ({
    timestamp: isoDaysAgo(days - i),
    value: Math.max(0, Math.round(base + Math.sin(i / 3) * spread + (i % 5) * (spread / 10))),
  }));
}
