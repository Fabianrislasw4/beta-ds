import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TkButtonComponent } from '@beta-ds/core-ui'; // Ajusta si tu scope es diferente

@Component({
  selector: 'app-landing-page',
  standalone: true,
  imports: [RouterLink, TkButtonComponent],
  templateUrl:  './landing-page.component.html',
  styleUrls: ['./landing-page.component.scss'],
})
export class LandingPageComponent {}
