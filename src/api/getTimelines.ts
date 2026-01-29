import type { TimelineDTO } from '../dto/TimelineDTO';
import type { Timeline } from '../models/Timeline';
import { loadJson } from '../shared/api/loadJson';

export const getTimelines = async (): Promise<Array<Timeline>> => {
  try {
    const data = await loadJson<Array<TimelineDTO>>('/data/timeline.json', 3);
    return mapTimelineDTOToTimeline(data);
  } catch {
    return Promise.resolve([]);
  }
};

const mapTimelineDTOToTimeline = (dto: Array<TimelineDTO>): Array<Timeline> => {
  return dto.map((item) => ({
    ...item,
    startDate: new Date(item.startYear, item.startMonth, 1),
    endDate: new Date(item.endYear, item.endMonth, 0),
  }));
};
