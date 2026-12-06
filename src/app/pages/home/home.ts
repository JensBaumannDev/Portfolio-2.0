import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Hero } from '../../components/hero/hero';
import { FeaturedProject } from '../../components/featured-project/featured-project';
import { ProjectRail } from '../../components/project-rail/project-rail';
import { IntroCards } from '../../components/intro-cards/intro-cards';
import { Story } from '../../components/story/story';
import { Testimonials } from '../../components/testimonials/testimonials';
import { ContactCta } from '../../components/contact-cta/contact-cta';
import { SeoService } from '../../services/seo.service';
import { projectsBySlug } from '../../constants/showcase-projects.constants';

const FEATURED_SLUGS = ['jobtrail', 'snipatlas'];

@Component({
  selector: 'app-home',
  imports: [Hero, FeaturedProject, ProjectRail, IntroCards, Story, Testimonials, ContactCta],
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Home {
  protected readonly featured = projectsBySlug(FEATURED_SLUGS);

  constructor() {
    inject(SeoService).apply({
      titleKey: 'seo.home_title',
      descriptionKey: 'seo.home_desc',
      path: '/',
    });
  }
}
