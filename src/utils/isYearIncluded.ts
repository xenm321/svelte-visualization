import type { Timeline } from '../models/Timeline';

export const isYearIncluded = (
  timelines: Timeline[],
  selectedPeriod: number | null,
  year: number,
): boolean => {
  if (!selectedPeriod) return false;

  const relatedPeriod = timelines.find((period) => period.id === selectedPeriod);
  if (!relatedPeriod) return false;

  const startYear = relatedPeriod.startYear;
  const endYear = relatedPeriod.endYear;

  return year >= startYear && year <= endYear;
};
