import { Type } from '@angular/core';

export interface SeasonalEvent {
  readonly isActive: (date: Date) => boolean;
  readonly backdrop?: Type<unknown>;
  readonly foreground?: Type<unknown>;
  readonly greeting?: string;
  readonly strongLabels?: boolean;
}
