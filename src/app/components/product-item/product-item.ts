import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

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
  @Output() onEdit = new EventEmitter<void>();
  @Output() onDelete = new EventEmitter<void>();

  sendToCart() {
    this.onAddToCart.emit(this.product);
  }

  editProduct() {
    this.onEdit.emit();
  }

  deleteProduct() {
    this.onDelete.emit();
  }
}
