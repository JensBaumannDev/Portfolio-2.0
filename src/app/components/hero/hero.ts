import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgComponentOutlet, NgOptimizedImage } from '@angular/common';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronRight } from '@ng-icons/lucide';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { SectionScrollService } from '../../services/section-scroll.service';
import { activeEvents } from '../../events/events';

@Component({
  selector: 'app-hero',
  imports: [NgComponentOutlet, NgIcon, NgOptimizedImage, RouterLink, TranslatePipe],
  providers: [provideIcons({ lucideChevronRight })],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  protected readonly sections = inject(SectionScrollService);
  private readonly events = activeEvents(new Date());
  protected readonly backdrops = this.events.flatMap((event) => event.backdrop ?? []);
  protected readonly foregrounds = this.events.flatMap((event) => event.foreground ?? []);
  protected readonly greeting = this.events.find((event) => event.greeting)?.greeting;
  protected readonly strongLabels = this.events.some((event) => event.strongLabels);
}
