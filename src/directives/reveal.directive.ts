import {afterNextRender, DestroyRef, Directive, ElementRef, inject} from '@angular/core';

/**
 * Fades an element in (opacity + slight upward slide) when it scrolls into view.
 * Runs in the browser only, so prerendered HTML stays fully visible.
 */
@Directive({
  selector: '[appReveal]',
  standalone: true,
})
export class RevealDirective {
  private element: HTMLElement = inject(ElementRef).nativeElement;

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
        return;
      }

      const el = this.element;
      const show = () => {
        el.style.opacity = '1';
        el.style.transform = 'none';
      };

      el.style.opacity = '0';
      el.style.transform = 'translateY(22px)';
      el.style.transition = 'opacity .7s ease, transform .7s cubic-bezier(.2,.7,.3,1)';

      const observer = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          show();
          observer.disconnect();
        }
      }, {threshold: 0.08, rootMargin: '0px 0px -6% 0px'});
      observer.observe(el);

      // Safety net: never leave content hidden.
      const fallback = setTimeout(show, 3500);

      destroyRef.onDestroy(() => {
        observer.disconnect();
        clearTimeout(fallback);
      });
    });
  }
}
