import type { Drawing } from '../models/Drawing';
import { loadJson } from '../shared/api/loadJson';

export const getDrawings = async (): Promise<Array<Drawing>> => {
  try {
    return await loadJson<Array<Drawing>>('/data/drawings.json');
  } catch {
    return Promise.resolve([]);
  }
};
