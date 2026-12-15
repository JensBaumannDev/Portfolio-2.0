import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { faBrandGithub, faBrandLinkedin } from '@ng-icons/font-awesome/brands';
import { TranslatePipe } from '@ngx-translate/core';
import { CONTACT_EMAIL, GITHUB_LINK, LINKEDIN_LINK } from '../../constants/site.constants';

@Component({
  selector: 'app-contact-cta',
  imports: [NgIcon, RouterLink, TranslatePipe],
  providers: [provideIcons({ faBrandGithub, faBrandLinkedin })],
  template: `
    <section class="contact" [attr.aria-label]="'home.contact.label' | translate">
      <h2>{{ 'home.contact.title' | translate }}</h2>
      <p>{{ 'home.contact.text' | translate }}</p>
      <div class="btns">
        <a class="b b-blue" [href]="'mailto:' + email">{{ 'home.contact.mail' | translate }}</a>
        <a class="text-link" routerLink="/contact">{{ 'home.contact.form' | translate }}</a>
      </div>
      <ul class="profiles" [attr.aria-label]="'a11y.social_links' | translate">
        @for (profile of profiles; track profile.label) {
          <li>
            <a [href]="profile.url" target="_blank" rel="noopener noreferrer"
              ><ng-icon [name]="profile.icon" aria-hidden="true" />{{ profile.label }}</a
            >
          </li>
        }
      </ul>
    </section>
  `,
  styleUrl: './contact-cta.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactCta {
  protected readonly email = CONTACT_EMAIL;
  protected readonly profiles = [LINKEDIN_LINK, GITHUB_LINK];
}
