import type { Timeline } from '../models/Timeline';

export const isYearIncluded = (
  timelines: Timeline[],
  selectedPeriod: number,
  year: number,
): boolean => {
  const relatedPeriod = timelines.find((period) => period.id === selectedPeriod);
  if (!relatedPeriod) return false;

  const startYear = relatedPeriod.startYear;
  const endYear = relatedPeriod.endYear;

  return year >= startYear && year <= endYear;
};
