import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CardService } from '../core/cardservice';

@Component({
  selector: 'app-header',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './header.component.html',
})
export class Header {
  ticketCount = inject(CardService).ticketCount; //<== if not using service multiple times, can read it directly
}
