import { Injectable, inject, signal, computed } from '@angular/core';
import { Product } from './product';

export interface CartItem extends Product {
  quantity: number;
}

@Injectable({
  providedIn: 'root',
})
export class CartService {
  // Signal for cart items
  #items = signal<CartItem[]>([]);
  public items = computed(() => this.#items());

  // Computed signals for totals
  public totalItems = computed(() => 
    this.#items().reduce((acc, item) => acc + item.quantity, 0)
  );

  public subTotal = computed(() => 
    this.#items().reduce((acc, item) => acc + (item.price * item.quantity), 0)
  );

  public discount = computed(() => {
    const sub = this.subTotal();
    return sub > 100 ? sub * 0.1 : 0;
  });

  public totalFinal = computed(() => this.subTotal() - this.discount());

  addToCart(product: Product) {
    this.#items.update((currentItems) => {
      const existingItem = currentItems.find((item) => item.id === product.id);
      if (existingItem) {
        return currentItems.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...currentItems, { ...product, quantity: 1 }];
    });
  }

  updateQuantity(productId: number, quantity: number) {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }
    this.#items.update((currentItems) =>
      currentItems.map((item) =>
        item.id === productId ? { ...item, quantity } : item
      )
    );
  }

  removeFromCart(productId: number) {
    this.#items.update((currentItems) => 
      currentItems.filter((item) => item.id !== productId)
    );
  }
}
