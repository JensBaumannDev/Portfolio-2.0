import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronRight } from '@ng-icons/lucide';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { SectionScrollService } from '../../services/section-scroll.service';

@Component({
  selector: 'app-hero',
  imports: [NgIcon, NgOptimizedImage, RouterLink, TranslatePipe],
  providers: [provideIcons({ lucideChevronRight })],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Hero {
  protected readonly sections = inject(SectionScrollService);
}
