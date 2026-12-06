import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { MotionService } from './motion.service';

@Injectable({ providedIn: 'root' })
export class SectionScrollService {
  private readonly motion = inject(MotionService);
  private readonly router = inject(Router);

  goTo(event: MouseEvent, section: string | null): void {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    const onHome = this.router.url.split(/[?#]/)[0] === '/';
    if (!onHome) {
      void this.router
        .navigate(['/'], section ? { fragment: section } : {})
        .then(() => requestAnimationFrame(() => this.scrollTo(section)));
      return;
    }
    window.history.replaceState(window.history.state, '', section ? '/#' + section : '/');
    this.scrollTo(section);
  }

  private scrollTo(section: string | null): void {
    const behavior = this.motion.scrollBehavior();
    if (!section) {
      window.scrollTo({ top: 0, behavior });
      return;
    }
    document.getElementById(section)?.scrollIntoView({ behavior, block: 'start' });
  }
}
