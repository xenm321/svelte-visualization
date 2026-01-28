import type { Letter } from '../models/Letter';
import { loadJson } from '../shared/api/loadJson';

export const getLetters = async (): Promise<Array<Letter>> => {
  try {
    return await loadJson<Array<Letter>>('/data/letters.json');
  } catch {
    return Promise.resolve([]);
  }
};
