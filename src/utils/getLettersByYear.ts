import type { Letter } from '../models/Letter';

export const getLettersByYear = (letters: Array<Letter>): Map<number, Array<Letter>> => {
  const result = new Map<number, Array<Letter>>();
  for (const letter of letters) {
    const current = result.get(letter.year);
    if (current) {
      current.push(letter);
    } else {
      result.set(letter.year, [letter]);
    }
  }
  return result;
};
