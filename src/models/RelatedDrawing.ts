import type { Month } from '../consts/months';
import type { Drawing } from './Drawing';

export interface MonthDrawing {
  month: Month;
  drawings: Array<Drawing>;
}

export interface RelatedDrawing {
  year: number;
  months: Array<MonthDrawing>;
}
