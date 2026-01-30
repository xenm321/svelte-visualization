import type { Month } from '../consts/months';
import type { PaintingDTO } from '../dto/PaintingDTO';
import type { Painting } from '../models/Painting';
import type { Timeline } from '../models/Timeline';
import { loadJson } from '../shared/api/loadJson';

export const getPaintings = async (timelines: Array<Timeline>): Promise<Array<Painting>> => {
  try {
    const data = await loadJson<Array<PaintingDTO>>('/data/paintings.json');
    return mapPaintingDTOToPainting(data, timelines);
  } catch {
    return Promise.resolve([]);
  }
};

const getLastTimelineId = (timelines: Array<Timeline>, date: Date): number | null => {
  if (timelines.length === 0) return null;

  const timeline = timelines.find((t) => date >= t.startDate && date <= t.endDate);
  return timeline ? timeline.id : null;
};

const mapPaintingDTOToPainting = (
  dto: Array<PaintingDTO>,
  timelines: Array<Timeline>
): Array<Painting> => {
  return dto.map((p) => {
    const date = new Date(p.year, p.monthIndex, 0);
    const period = getLastTimelineId(timelines, date);
    return {
      ...p,
      month: p.month as Month,
      period: period,
      area: p.widthCm && p.heightCm ? p.widthCm * p.heightCm : null
    };
  });
};
