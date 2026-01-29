import type { Month } from '../consts/months';

export interface Painting {
  title: string;
  createdIn: string;
  year: number;
  month: Month | '';
  currentLocation: string;
  medium: string;
  monthIndex: number;
  widthCm: number;
  heightCm: number;
  subject: string;
  imageLink: string;
  period: number | null;
  area: number | null;
}
