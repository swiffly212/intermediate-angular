import { Component, model } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar.html',
  imports: [FormsModule],
})
export class SearchBar {
  // TODO add model
  query = model('');
}
