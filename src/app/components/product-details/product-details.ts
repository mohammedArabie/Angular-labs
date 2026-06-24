import {Component, inject, OnInit, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { CartService } from '../../services/cart';
import { ProductService, Product } from '../../services/product';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, CurrencyPipe],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetailsComponent implements OnInit{
  private route = inject(ActivatedRoute);
  public cartService = inject(CartService);
  private productService = inject(ProductService);

  product = signal<Product | undefined>(undefined);
  isLoading = signal(true);

  ngOnInit() {
    this.isLoading.set(true);
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      try {
        const p = this.productService.getProductById(parseInt(id, 10));
        console.log(p);
        p.subscribe({next:(product)=> this.product.set(product) })

        console.log(this.product());
      } catch (e) {
        console.error('Failed to fetch product:', e);
      } finally {
        this.isLoading.set(false);
      }
    } else {
      this.isLoading.set(false);
    }
  }

  addToCart() {
    const p = this.product();
    if (p) {
      this.cartService.addToCart(p);
    }
  }
}
