import { Directive, ElementRef, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appShake]',
})
export class ShakeDirective {
  constructor(private el: ElementRef, private renderer: Renderer2) {}

  /**
   * Lance l'animation shake
   */
  trigger() {
    this.renderer.addClass(this.el.nativeElement, 'shake');
    setTimeout(() => {
      this.renderer.removeClass(this.el.nativeElement, 'shake');
    }, 500);
  }
}
