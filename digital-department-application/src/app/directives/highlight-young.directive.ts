import { Directive, ElementRef, Input, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHighlightYoung]',
  standalone: true
})
export class HighlightYoungDirective implements OnInit {
  @Input() birthYear!: number;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnInit() {
    const currentYear = new Date().getFullYear();
    const age = currentYear - this.birthYear;

    if (age < 18) {
      this.renderer.setStyle(this.el.nativeElement, 'font-style', 'italic');
      this.renderer.setStyle(this.el.nativeElement, 'color', '#555');
    }
  }
}
