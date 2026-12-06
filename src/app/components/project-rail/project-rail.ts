import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronLeft, lucideChevronRight } from '@ng-icons/lucide';
import { TranslatePipe } from '@ngx-translate/core';
import { projectsBySlug } from '../../constants/showcase-projects.constants';
import { MotionService } from '../../services/motion.service';

const RAIL_SLUGS = ['videoflix', 'join', 'dabubble', 'coderr', 'kanmind', 'el-pollo-loco', 'pokedex'];

@Component({
  selector: 'app-project-rail',
  imports: [NgIcon, NgOptimizedImage, RouterLink, TranslatePipe],
  providers: [provideIcons({ lucideChevronLeft, lucideChevronRight })],
  templateUrl: './project-rail.html',
  styleUrl: './project-rail.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '(window:resize)': 'sync()' },
})
export class ProjectRail {
  private readonly motion = inject(MotionService);
  private readonly router = inject(Router);
  private readonly rail = viewChild.required<ElementRef<HTMLElement>>('rail');

  protected readonly projects = projectsBySlug(RAIL_SLUGS);
  protected readonly pages = signal<number[]>([0]);
  protected readonly active = signal(0);
  protected readonly atStart = signal(true);
  protected readonly atEnd = signal(false);

  constructor() {
    afterNextRender(() => this.sync());
  }

  protected sync(): void {
    const rail = this.rail().nativeElement;
    const step = this.step();
    const perView = Math.max(1, Math.round(rail.clientWidth / step));
    const count = Math.max(1, this.projects.length - perView + 1);
    const atEnd = rail.scrollLeft > rail.scrollWidth - rail.clientWidth - 4;
    if (this.pages().length !== count) {
      this.pages.set(Array.from({ length: count }, (_, index) => index));
    }
    this.atStart.set(rail.scrollLeft < 4);
    this.atEnd.set(atEnd);
    this.active.set(atEnd ? count - 1 : Math.min(count - 1, Math.round(rail.scrollLeft / step)));
  }

  protected move(direction: number): void {
    this.rail().nativeElement.scrollBy({
      left: direction * this.step(),
      behavior: this.motion.scrollBehavior(),
    });
  }

  protected goTo(index: number): void {
    this.rail().nativeElement.scrollTo({
      left: index * this.step(),
      behavior: this.motion.scrollBehavior(),
    });
  }

  protected onKeydown(event: KeyboardEvent): void {
    if (event.target !== this.rail().nativeElement) return;
    const direction = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0;
    if (!direction) return;
    event.preventDefault();
    this.move(direction);
  }

  protected open(event: MouseEvent, slug: string): void {
    if (event.target instanceof Element && event.target.closest('a, button')) return;
    void this.router.navigate(['/projects', slug]);
  }

  protected onPointerMove(event: PointerEvent): void {
    if (event.pointerType !== 'mouse' || !(event.currentTarget instanceof HTMLElement)) return;
    const card = event.currentTarget;
    const bounds = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${event.clientX - bounds.left}px`);
    card.style.setProperty('--my', `${event.clientY - bounds.top}px`);
  }

  private step(): number {
    const [first, second] = Array.from(this.rail().nativeElement.children);
    return first instanceof HTMLElement && second instanceof HTMLElement
      ? second.offsetLeft - first.offsetLeft
      : 1;
  }
}
