import type { Letter } from '../models/Letter';

export const getNumberOfLettersByMonth = (letters: Array<Letter>): Map<string, number> => {
  const result = new Map<string, number>();
  for (const letter of letters) {
    const numberOfLetters = result.get(letter.month) ?? 0;
    result.set(letter.month, numberOfLetters + letter.numberOfLetters);
  }
  return result;
};
