import type { Drawing } from './Drawing';
import type { Letter } from './Letter';
import type { Painting } from './Painting';
import type { Timeline } from './Timeline';

export interface AppData {
  loading: boolean;
  timelines: Timeline[];
  paintings: Painting[];
  drawings: Drawing[];
  letters: Letter[];
}
