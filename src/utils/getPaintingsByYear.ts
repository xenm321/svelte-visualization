import type { Painting } from '../models/Painting';

export const getPaintingsByYear = (paintings: Array<Painting>): Map<number, Array<Painting>> => {
  const result = new Map<number, Array<Painting>>();
  for (const painting of paintings) {
    const current = result.get(painting.year);
    if (current) {
      current.push(painting);
    } else {
      result.set(painting.year, [painting]);
    }
  }
  return result;
};
