import { Component, Input, Output, EventEmitter } from '@angular/core';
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
  constructor(public cartService: CartService) {}

  @Input() isOpen: boolean = false;
  @Output() toggleCart = new EventEmitter<boolean>();

  updateQty(id: number, event: any) {
    const val = parseInt(event.target.value, 10);
    this.cartService.updateQuantity(id, val);
  }
}
