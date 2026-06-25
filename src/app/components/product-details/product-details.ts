import { Component, inject, signal } from '@angular/core';
import { CommonModule, NgClass, NgStyle } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CartService } from '../../services/cart';
import { ProductService, Product } from '../../services/product';
import { HighlightDirective } from '../../shared/highlight.directive';
import { IfNotDirective } from '../../shared/if-not.directive';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, NgClass, NgStyle, RouterLink, HighlightDirective, IfNotDirective],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetailsComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  public cartService = inject(CartService);
  protected productService = inject(ProductService);

  product = signal<Product | undefined>(this.route.snapshot.data['product'] ?? undefined);
  showFull = signal(false);

  addToCart() {
    const p = this.product();
    if (p) this.cartService.addToCart(p);
  }

  deleteProduct() {
    const p = this.product();
    if (p) {
      this.productService.deleteProduct(p.id);
      this.product.set(undefined);
      this.router.navigateByUrl('/');
    }
  }

  toggleDescription() {
    this.showFull.update(v => !v);
  }
}
