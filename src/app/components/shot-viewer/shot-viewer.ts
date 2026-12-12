import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  signal,
  viewChild,
} from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideChevronLeft, lucideChevronRight, lucideX } from '@ng-icons/lucide';
import { TranslatePipe } from '@ngx-translate/core';
import { Swipe } from '../../directives/swipe';
import {
  ShowcaseProject,
  screenshotsOf,
  wrapIndex,
} from '../../constants/showcase-projects.constants';

@Component({
  selector: 'app-shot-viewer',
  imports: [NgIcon, NgOptimizedImage, Swipe, TranslatePipe],
  providers: [provideIcons({ lucideChevronLeft, lucideChevronRight, lucideX })],
  templateUrl: './shot-viewer.html',
  styleUrl: './shot-viewer.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ShotViewer {
  protected readonly project = signal<ShowcaseProject | undefined>(undefined);
  protected readonly index = signal(0);
  protected readonly shots = computed(() => {
    const project = this.project();
    return project ? screenshotsOf(project) : [];
  });
  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');

  get isOpen(): boolean {
    return this.dialog().nativeElement.open;
  }

  open(project: ShowcaseProject, index = 0): void {
    this.project.set(project);
    this.index.set(index);
    this.dialog().nativeElement.showModal();
  }

  protected step(delta: number): void {
    const total = this.shots().length;
    if (total > 1) this.index.update((index) => wrapIndex(index, delta, total));
  }

  protected onKeydown(event: KeyboardEvent): void {
    const delta = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0;
    if (!delta) return;
    event.preventDefault();
    this.step(delta);
  }

  protected close(): void {
    this.dialog().nativeElement.close();
  }

  protected closeOnBackdrop(event: MouseEvent): void {
    if (event.target === event.currentTarget) this.close();
  }
}
