import type { MonthDrawing } from '../models/RelatedDrawing';

export const getNumberOfDrawingsByMonth = (
  yearlyDrawings: Array<MonthDrawing>
): Map<string, number> => {
  const result = new Map<string, number>();
  for (const yearlyDrawing of yearlyDrawings) {
    result.set(yearlyDrawing.month, yearlyDrawing.drawings.length);
  }
  return result;
};
