import type { Timeline } from '../models/Timeline';

export const isMonthIncluded = (
  selectedPeriod: Timeline | null,
  month: number,
  year: number
): boolean => {
  if (!selectedPeriod) return true;

  const startDate = new Date(selectedPeriod.startYear, selectedPeriod.startMonth, 1);
  const endDate = new Date(selectedPeriod.endYear, selectedPeriod.endMonth, 0);

  const currentDateStart = new Date(year, month, 1);
  const currentDateEnd = new Date(year, month, 0);

  return currentDateStart >= startDate && currentDateEnd <= endDate;
};
