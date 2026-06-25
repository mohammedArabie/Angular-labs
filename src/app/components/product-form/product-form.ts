import { Component, inject, signal } from '@angular/core';
import { CommonModule, NgClass, NgStyle } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductService, Product } from '../../services/product';

@Component({
  selector: 'app-product-form',
  standalone: true,
  imports: [CommonModule, NgClass, NgStyle, RouterLink],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})
export class ProductFormComponent {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private productService = inject(ProductService);

  isEdit = signal(false);
  saved = signal(false);
  editId: number | null = null;

  constructor() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.editId = Number(id);
      this.isEdit.set(true);
    }
  }

  save(title: string, price: string, category: string, thumbnail: string, description: string) {
    if (!title || !price) return;

    const product: Product = {
      id: this.editId ?? 0,
      title,
      price: Number(price),
      category,
      thumbnail,
      image: [thumbnail],
      description,
    };

    if (this.isEdit() && this.editId !== null) {
      this.productService.updateProduct(this.editId, product);
    } else {
      this.productService.addProduct(product);
    }

    this.saved.set(true);
    setTimeout(() => this.router.navigateByUrl('/'), 1500);
  }
}
