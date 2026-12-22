import { christmas } from './winter/christmas.event';
import { SeasonalEvent } from './seasonal-event';
import { winter } from './winter/winter.event';

const EVENTS: readonly SeasonalEvent[] = [winter, christmas];

export const activeEvents = (date: Date): SeasonalEvent[] =>
  EVENTS.filter((event) => event.isActive(date));
