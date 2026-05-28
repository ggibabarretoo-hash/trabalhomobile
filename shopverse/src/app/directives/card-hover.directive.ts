import { Directive, HostBinding, HostListener } from '@angular/core';

@Directive({
  selector: '[appCardHover]',
  standalone: true,
})
export class CardHoverDirective {
  // Setup smooth easing transitions for all transformations
  @HostBinding('style.transition') transition = 'all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)';
  @HostBinding('style.transform') transform = 'translateY(0) scale(1)';
  @HostBinding('style.box-shadow') boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)';
  @HostBinding('style.border') border = '1px solid rgba(0, 0, 0, 0.05)';

  // HostListener for desktop hover
  @HostListener('mouseenter') onMouseEnter() {
    this.applyActiveState();
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.applyDefaultState();
  }

  // HostListener for mobile touches to trigger responsive reactions
  @HostListener('touchstart') onTouchStart() {
    this.applyActiveState();
  }

  @HostListener('touchend') onTouchEnd() {
    this.applyDefaultState();
  }

  private applyActiveState() {
    this.transform = 'translateY(-6px) scale(1.02)';
    // Neon translucent shadow using Ionic primary color theme
    this.boxShadow = '0 12px 24px rgba(56, 128, 255, 0.18)'; 
    this.border = '1px solid rgba(56, 128, 255, 0.25)';
  }

  private applyDefaultState() {
    this.transform = 'translateY(0) scale(1)';
    this.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.08)';
    this.border = '1px solid rgba(0, 0, 0, 0.05)';
  }
}
