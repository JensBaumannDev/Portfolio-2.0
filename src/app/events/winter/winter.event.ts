import { yearly } from '../date-range';
import { SeasonalEvent } from '../seasonal-event';
import { WinterBackdrop } from './winter-backdrop/winter-backdrop';
import { WinterForeground } from './winter-foreground/winter-foreground';

export const winter: SeasonalEvent = {
  isActive: yearly({ month: 12, day: 1 }, { month: 2, day: 29 }),
  backdrop: WinterBackdrop,
  foreground: WinterForeground,
  strongLabels: true,
};
