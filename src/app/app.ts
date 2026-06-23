import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './components/header/header';
import { CartComponent } from './components/cart/cart';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, CartComponent, RouterOutlet],
  templateUrl: './app.html',
  styles: `
    main {
      padding: 2rem;
    }
  `,
})
export class App {
  isCartOpen = false;

  handleToggleCart(isOpen: boolean) {
    this.isCartOpen = isOpen;
  }
}
