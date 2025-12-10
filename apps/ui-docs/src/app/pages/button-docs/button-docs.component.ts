import { Component } from '@angular/core';
import { TkButtonComponent } from '@beta-ds/core-ui'; // Ajustar si tu nombre de lib es diferente

@Component({
  selector: 'app-button-docs',
  standalone: true,
  imports: [TkButtonComponent],
  templateUrl: './button-docs.component.html',
  styleUrls: ['./button-docs.component.scss'],
})
export class ButtonDocsComponent {}
