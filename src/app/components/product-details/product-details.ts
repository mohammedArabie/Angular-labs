import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CartService, Product } from '../../services/cart';
import { ProductService } from '../../services/product';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, RouterLink],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetailsComponent {
  product: Product | undefined;

  constructor(
    private route: ActivatedRoute,
    public cartService: CartService,
    private productService: ProductService,
  ) {
    const id = this.route.snapshot.paramMap.get('id');
    this.product = this.productService.getProduct(Number(id));
  }

  addToCart() {
    if (this.product) {
      this.cartService.addToCart(this.product);
    }
  }
}

  addToCart() {
    if (this.product) {
      this.cartService.addToCart(this.product);
    }
  }
}
