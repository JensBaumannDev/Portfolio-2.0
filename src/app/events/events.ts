import { SeasonalEvent } from './seasonal-event';

const EVENTS: readonly SeasonalEvent[] = [];

export const activeEvents = (date: Date): SeasonalEvent[] =>
  EVENTS.filter((event) => event.isActive(date));
