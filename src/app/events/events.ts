import { SeasonalEvent } from './seasonal-event';
import { winter } from './winter/winter.event';

const EVENTS: readonly SeasonalEvent[] = [winter];

export const activeEvents = (date: Date): SeasonalEvent[] =>
  EVENTS.filter((event) => event.isActive(date));
