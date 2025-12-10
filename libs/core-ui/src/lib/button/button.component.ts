import { Component, Input } from '@angular/core';
import { NgClass } from '@angular/common';
import { TkButtonVariant, TkButtonColor, TkButtonSize } from './button.types';

@Component({
  selector: 'tk-button',
  standalone: true,
  imports: [NgClass],
  template: `
    <button
      class="tk-button"
      [ngClass]="[
        'tk-button--' + variant,
        'tk-button--' + color,
        'tk-button--' + size
      ]"
      [disabled]="disabled"
      type="button"
    >
      <ng-content></ng-content>
    </button>
  `,
  styleUrls: ['./button.component.scss'],

})
export class TkButtonComponent {
  @Input() variant: TkButtonVariant = 'solid';
  @Input() color: TkButtonColor = 'primary';
  @Input() size: TkButtonSize = 'md';
  @Input() disabled = false;
}
