import type { Timeline } from '../models/Timeline';

export const isMonthIncluded = (
  timelines: Timeline[],
  selectedPeriod: number | null,
  month: number,
  year: number
): boolean => {
  if (!selectedPeriod) return false;

  const relatedPeriod = timelines.find((period) => period.id === selectedPeriod);
  if (!relatedPeriod) return false;

  const startDate = new Date(relatedPeriod.startYear, relatedPeriod.startMonth, 1);
  const endDate = new Date(relatedPeriod.endYear, relatedPeriod.endMonth, 0);

  const currentDateStart = new Date(year, month, 1);
  const currentDateEnd = new Date(year, month, 0);

  return currentDateStart >= startDate && currentDateEnd <= endDate;
};
