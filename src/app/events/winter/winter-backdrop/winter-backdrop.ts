import { NgOptimizedImage } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-winter-backdrop',
  imports: [NgOptimizedImage],
  template: `
    <div class="sky"></div>
    <div class="landscape">
      <img ngSrc="/img/events/winter.svg" fill priority alt="" />
    </div>
  `,
  styleUrl: './winter-backdrop.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WinterBackdrop {}
