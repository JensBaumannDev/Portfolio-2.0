import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterLink } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { filter, map } from 'rxjs';
import { SOCIAL_LINKS } from '../../constants/site.constants';
import { MotionService } from '../../services/motion.service';

const PLAIN_END_PAGES = ['/legal-notice', '/privacy-policy'];

@Component({
  selector: 'app-footer',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.plain-above]': 'plainAbove()' },
})
export class Footer {
  private readonly motion = inject(MotionService);
  private readonly router = inject(Router);
  private readonly url = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );
  protected readonly plainAbove = computed(() =>
    PLAIN_END_PAGES.includes(this.url().split(/[?#]/)[0]),
  );
  protected readonly socials = SOCIAL_LINKS;
  protected readonly year = new Date().getFullYear();

  protected toTop(event: Event): void {
    event.preventDefault();
    window.scrollTo({ top: 0, behavior: this.motion.scrollBehavior() });
  }
}
