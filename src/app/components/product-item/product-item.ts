import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router'; // Fixed: RouterLink is in @angular/router, not @angular/common

@Component({
  selector: 'app-product-item',
  standalone: true,
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './product-item.html',
  styleUrl: './product-item.css',
})
export class ProductItemComponent {
  @Input() product!: any;
  @Output() onAddToCart = new EventEmitter<any>();

  sendToCart() {
    this.onAddToCart.emit(this.product);
  }
}
