import { Component, inject, signal } from '@angular/core';
import { CommonModule, NgClass, NgStyle } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductItemComponent } from '../product-item/product-item';
import { CartService } from '../../services/cart';
import { ProductService, Product } from '../../services/product';
import { HighlightDirective } from '../../shared/highlight.directive';
import { IfNotDirective } from '../../shared/if-not.directive';
import { ShortTitlePipe } from '../../shared/short-title.pipe';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [
    CommonModule, NgClass, NgStyle, RouterLink,
    ProductItemComponent, HighlightDirective, IfNotDirective, ShortTitlePipe,
  ],
  templateUrl: './product-list.html',
  styleUrl: './product-list.css',
})
export class ProductListComponent {
  private cartService = inject(CartService);
  protected productService = inject(ProductService);

  products = this.productService.visibleProducts;
  featuredIndex = signal(-1);
  greeting = 'Welcome to <strong>MyStore</strong> — your one-stop shop!';
  changes = this.productService.lastChange;

  addToCart(product: Product) {
    this.cartService.addToCart(product);
  }

  setFeatured(index: number) {
    this.featuredIndex.set(
      this.featuredIndex() === index ? -1 : index
    );
  }

  deleteProduct(id: number) {
    this.productService.deleteProduct(id);
  }
}
