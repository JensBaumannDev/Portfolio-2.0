import { yearly } from '../date-range';
import { SeasonalEvent } from '../seasonal-event';

export const christmas: SeasonalEvent = {
  isActive: yearly({ month: 12, day: 1 }, { month: 12, day: 26 }),
  greeting: 'events.winter.christmas',
};
