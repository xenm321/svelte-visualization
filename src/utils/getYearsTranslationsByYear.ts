import type { YearsTranslation } from '../models/YearsTranslation';

const wheelPadding = 60;

export const getYearsTranslationsByYear = (
  years: Array<number>,
  width: number,
  height: number,
  numColumns: number,
  radius: number
): Map<number, YearsTranslation> => {
  const result = new Map<number, YearsTranslation>();
  years.forEach((year, i) => {
    const translationX = (i % numColumns) * width + width / 2;
    const translationY = Math.floor(i / numColumns) * height + wheelPadding + radius;

    result.set(year, {
      year: year,
      translationX: translationX,
      translationY: translationY
    });
  });
  return result;
};
