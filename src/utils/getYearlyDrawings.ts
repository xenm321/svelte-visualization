import { type Month, MONTHS } from '../consts/months';
import type { Drawing } from '../models/Drawing';

interface RelatedDrawing {
  year: number;
  months: {
    month: Month;
    drawings: Array<Drawing>;
  }[]
}

export const getYearlyDrawings = (years: Array<number>, drawings: Array<Drawing>) => {
  const yearlyDrawings: Array<RelatedDrawing> = [];

  years.forEach((year) => {
    const relatedDrawings: RelatedDrawing = { year: year, months: [] };
    MONTHS.forEach((month) => {
      relatedDrawings.months.push({
        month: month,
        drawings: drawings.filter(
          (drawing) =>
            drawing.year === year.toString() && drawing.month === month
        ),
      });
    });
    yearlyDrawings.push(relatedDrawings);
  });

  return yearlyDrawings;
}