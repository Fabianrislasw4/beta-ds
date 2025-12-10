import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TkButtonComponent } from '@beta-ds/core-ui';

@Component({
  standalone: true,
  imports: [
    CommonModule,
    TkButtonComponent, // ← ESTE ES EL QUE FALTABA
  ],
  templateUrl: './button-docs.component.html',
  styleUrls: ['./button-docs.component.scss'],
})
export class ButtonDocsComponent {}
