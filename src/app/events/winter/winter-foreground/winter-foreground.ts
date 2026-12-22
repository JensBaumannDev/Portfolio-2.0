import { ChangeDetectionStrategy, Component } from '@angular/core';
import { Snow } from '../snow/snow';

@Component({
  selector: 'app-winter-foreground',
  imports: [Snow],
  template: `
    <svg class="drift" viewBox="0 0 1600 100" preserveAspectRatio="none" aria-hidden="true">
      <path
        class="shade"
        d="M0 52C180 30 340 62 520 46S720 10 860 14 1080 58 1240 50 1480 22 1600 40V100H0Z"
      />
      <path d="M0 68C200 48 330 76 530 62S740 26 870 30 1100 74 1260 64 1490 40 1600 56V100H0Z" />
    </svg>
    <app-snow />
  `,
  styleUrl: './winter-foreground.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WinterForeground {}
