import type { MonthDrawing, RelatedDrawing } from '../models/RelatedDrawing';

export const getMonthlyDrawingsByYear = (
  yearlyDrawings: Array<RelatedDrawing>
): Map<number, Array<MonthDrawing>> => {
  const result = new Map<number, Array<MonthDrawing>>();
  for (const yearlyDrawing of yearlyDrawings) {
    result.set(yearlyDrawing.year, yearlyDrawing.months);
  }
  return result;
};
