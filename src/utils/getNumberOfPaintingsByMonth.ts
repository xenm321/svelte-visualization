import type { Painting } from '../models/Painting';

export const getNumberOfPaintingsByMonth = (paintings: Array<Painting>): Map<string, number> => {
  const result = new Map<string, number>();
  for (const painting of paintings) {
    const numberOfPaintings = result.get(painting.month) ?? 0;
    result.set(painting.month, numberOfPaintings + 1);
  }
  return result;
};
