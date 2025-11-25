import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[resaltar]',
  standalone: true
})
export class ResaltarDirective {

  @Input('resaltar') color: string = '#ffe082'; 

  constructor(private el: ElementRef) {}

  @HostListener('mouseenter')
  onEnter() {
    this.el.nativeElement.style.backgroundColor = this.color;
  }

  @HostListener('mouseleave')
  onLeave() {
    this.el.nativeElement.style.backgroundColor = null;
  }
}
