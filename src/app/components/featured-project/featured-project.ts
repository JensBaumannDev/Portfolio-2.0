import { ChangeDetectionStrategy, Component, computed, input, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronLeft, lucideChevronRight } from '@ng-icons/lucide';
import { TranslatePipe } from '@ngx-translate/core';
import { ShotViewer } from '../shot-viewer/shot-viewer';
import { Swipe } from '../../directives/swipe';
import {
  ShowcaseProject,
  screenshotsOf,
  wrapIndex,
} from '../../constants/showcase-projects.constants';

@Component({
  selector: 'app-featured-project',
  imports: [NgIcon, NgOptimizedImage, RouterLink, ShotViewer, Swipe, TranslatePipe],
  providers: [provideIcons({ lucideChevronLeft, lucideChevronRight })],
  templateUrl: './featured-project.html',
  styleUrl: './featured-project.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.tinted]': 'tinted()', '[class.has-gallery]': 'shots().length > 1' },
})
export class FeaturedProject {
  readonly project = input.required<ShowcaseProject>();
  readonly tinted = input(false);
  protected readonly shots = computed(() => screenshotsOf(this.project()));
  protected readonly index = signal(0);
  protected readonly current = computed(() => this.shots()[this.index()]);

  protected step(delta: number): void {
    const total = this.shots().length;
    if (total > 1) this.index.update((index) => wrapIndex(index, delta, total));
  }
}
