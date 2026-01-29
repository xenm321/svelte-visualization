import type { Timeline } from '../models/Timeline';

export const isYearIncluded = (
  selectedPeriod: Timeline | null,
  year: number,
): boolean => {
  if (!selectedPeriod) return false;

  return year >= selectedPeriod.startYear && year <= selectedPeriod.endYear;
};
