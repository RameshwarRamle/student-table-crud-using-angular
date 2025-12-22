import { Component } from '@angular/core';
import { IProduct } from './shared/models/interface';
import { products } from './shared/components/cardsdata';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Ecart';

  products:IProduct[] = products
}
