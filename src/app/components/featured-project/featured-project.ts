import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { ShowcaseProject } from '../../constants/showcase-projects.constants';

@Component({
  selector: 'app-featured-project',
  imports: [NgOptimizedImage, RouterLink, TranslatePipe],
  templateUrl: './featured-project.html',
  styleUrl: './featured-project.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.dark]': 'dark()' },
})
export class FeaturedProject {
  readonly project = input.required<ShowcaseProject>();
  readonly dark = input(false);
}
