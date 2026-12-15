import { ChangeDetectionStrategy, Component } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { faBrandLinkedin } from '@ng-icons/font-awesome/brands';
import { faSolidGlobe } from '@ng-icons/font-awesome/solid';
import { TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-testimonials',
  imports: [NgIcon, TranslatePipe],
  providers: [provideIcons({ faBrandLinkedin, faSolidGlobe })],
  templateUrl: './testimonials.html',
  styleUrl: './testimonials.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Testimonials {
  protected readonly testimonials = [
    {
      name: 'Julia Keller',
      quoteKey: 'home.testimonials.quote_1',
      url: 'https://www.linkedin.com/in/julia-keller-970409389/',
      linkKey: 'home.testimonials.profile',
      icon: 'faBrandLinkedin',
    },
    {
      name: 'Calvin Kamp',
      quoteKey: 'home.testimonials.quote_2',
      url: 'https://calvin-kamp.de/',
      linkKey: 'home.testimonials.website',
      icon: 'faSolidGlobe',
    },
    {
      name: 'André Funk',
      quoteKey: 'home.testimonials.quote_3',
      url: 'https://www.linkedin.com/in/andr%C3%A9-funk-665698401/',
      linkKey: 'home.testimonials.profile',
      icon: 'faBrandLinkedin',
    },
  ] as const;
}
