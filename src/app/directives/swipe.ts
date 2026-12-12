import { Directive, ElementRef, inject, output } from '@angular/core';

const MIN_DISTANCE = 40;

@Directive({
  selector: '[appSwipe]',
  host: {
    '(pointerdown)': 'start($event)',
    '(pointerup)': 'end($event)',
    '(pointercancel)': 'origin = undefined',
  },
})
export class Swipe {
  readonly swiped = output<number>();
  protected origin: { x: number; y: number } | undefined;
  private swipedAt = 0;

  constructor() {
    const element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    element.addEventListener('click', (event) => this.swallowClick(event), { capture: true });
  }

  protected start(event: PointerEvent): void {
    this.origin =
      event.pointerType === 'mouse' ? undefined : { x: event.clientX, y: event.clientY };
  }

  protected end(event: PointerEvent): void {
    const origin = this.origin;
    this.origin = undefined;
    if (!origin) return;
    const dx = event.clientX - origin.x;
    const dy = event.clientY - origin.y;
    if (Math.abs(dx) < MIN_DISTANCE || Math.abs(dx) < Math.abs(dy) * 1.2) return;
    this.swipedAt = performance.now();
    this.swiped.emit(dx < 0 ? 1 : -1);
  }

  protected swallowClick(event: MouseEvent): void {
    if (performance.now() - this.swipedAt > 500) return;
    event.stopImmediatePropagation();
    event.preventDefault();
  }
}
