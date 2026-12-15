import { ChangeDetectionStrategy, Component, ElementRef, inject, signal } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { faBrandGithub, faBrandLinkedin } from '@ng-icons/font-awesome/brands';
import { faSolidEnvelope } from '@ng-icons/font-awesome/solid';
import { lucideMenu, lucideX } from '@ng-icons/lucide';
import { TranslatePipe } from '@ngx-translate/core';
import { CONTACT_EMAIL, GITHUB_LINK, LINKEDIN_LINK } from '../../constants/site.constants';
import { AppLanguage, LanguageService } from '../../services/language.service';
import { SectionScrollService } from '../../services/section-scroll.service';

interface NavLink {
  readonly section: string;
  readonly labelKey: string;
}

@Component({
  selector: 'app-navigation',
  imports: [NgIcon, NgTemplateOutlet, RouterLink, TranslatePipe],
  providers: [provideIcons({ faBrandGithub, faBrandLinkedin, faSolidEnvelope, lucideMenu, lucideX })],
  host: {
    '(document:keydown.escape)': 'menuOpen.set(false)',
    '(document:click)': 'onDocumentClick($event)',
  },
  templateUrl: './navigation.html',
  styleUrl: './navigation.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Navigation {
  private readonly sections = inject(SectionScrollService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly language = inject(LanguageService);
  protected readonly menuOpen = signal(false);
  protected readonly currentLanguage = this.language.current;
  protected readonly languages: readonly { code: AppLanguage; name: string }[] = [
    { code: 'de', name: 'Deutsch' },
    { code: 'en', name: 'English' },
  ];
  protected readonly socials = [GITHUB_LINK, LINKEDIN_LINK];
  protected readonly mailto = `mailto:${CONTACT_EMAIL}`;
  protected readonly links: readonly NavLink[] = [
    { section: 'projects', labelKey: 'nav.projects' },
    { section: 'about', labelKey: 'nav.about' },
    { section: 'skills', labelKey: 'nav.skills' },
    { section: 'contact', labelKey: 'nav.contact' },
  ];

  protected switchLanguage(code: AppLanguage): void {
    this.language.use(code);
    this.menuOpen.set(false);
  }

  protected onDocumentClick(event: Event): void {
    if (event.target instanceof Node && !this.host.nativeElement.contains(event.target))
      this.menuOpen.set(false);
  }

  protected goTo(event: MouseEvent, section: string | null): void {
    this.menuOpen.set(false);
    this.sections.goTo(event, section);
  }
}
