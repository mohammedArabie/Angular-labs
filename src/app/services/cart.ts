import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
}

export interface CartItem extends Product {
  quantity: number;
}

@Injectable({
  providedIn: 'root',
})
export class CartService {
  public items: CartItem[] = [];

  private cartItemsSubject = new BehaviorSubject<CartItem[]>([]);
  public cartItems$ = this.cartItemsSubject.asObservable();

  getTotalItems(): number {
    let total = 0;
    this.items.forEach((item) => (total += item.quantity));
    return total;
  }

  getSubTotal(): number {
    let total = 0;
    this.items.forEach((item) => (total += item.price * item.quantity));
    return total;
  }

  getDiscount(): number {
    const subtotal = this.getSubTotal();
    return subtotal > 100 ? subtotal * 0.1 : 0;
  }

  getTotalFinal(): number {
    return this.getSubTotal() - this.getDiscount();
  }

  addToCart(product: Product) {
    const existingItem = this.items.find((item) => item.id === product.id);
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      this.items.push({ ...product, quantity: 1 });
    }
    this.refresh();
  }

  updateQuantity(productId: number, quantity: number) {
    const item = this.items.find((i) => i.id === productId);
    if (item && quantity > 0) {
      item.quantity = quantity;
    }
    this.refresh();
  }

  removeFromCart(productId: number) {
    this.items = this.items.filter((item) => item.id !== productId);
    this.refresh();
  }

  private refresh() {
    this.cartItemsSubject.next([...this.items]);
  }
}
