import { Component, inject, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class CartComponent {
  public cartService = inject(CartService);

  isOpen = input<boolean>(false);
  toggleCart = output<boolean>();

  updateQty(id: number, event: any) {
    const val = parseInt(event.target.value, 10);
    this.cartService.updateQuantity(id, val);
  }

  closeCart() {
    this.toggleCart.emit(false);
  }
}
