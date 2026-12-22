import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { faSolidPause, faSolidPlay } from '@ng-icons/font-awesome/solid';
import { TranslatePipe } from '@ngx-translate/core';

const FLAKE_COUNT = 80;

const between = (min: number, max: number): number => min + Math.random() * (max - min);

const createFlake = (_: unknown, id: number) => {
  const depth = Math.random() ** 2;
  const duration = 26 - depth * 12 + between(-2, 2);
  return {
    id,
    left: ((id + Math.random()) / FLAKE_COUNT) * 100,
    size: 0.1875 + depth * 0.375,
    opacity: 0.75 + depth * 0.25,
    duration,
    delay: -between(0, duration),
    sway: between(4, 8),
  };
};

@Component({
  selector: 'app-snow',
  imports: [NgIcon, TranslatePipe],
  providers: [provideIcons({ faSolidPause, faSolidPlay })],
  templateUrl: './snow.html',
  styleUrl: './snow.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.paused]': 'paused()' },
})
export class Snow {
  protected readonly paused = signal(false);
  protected readonly flakes = Array.from({ length: FLAKE_COUNT }, createFlake);

  protected toggle(): void {
    this.paused.update((paused) => !paused);
  }
}
