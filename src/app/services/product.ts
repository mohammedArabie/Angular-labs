import {Injectable, inject, signal, computed} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable, EMPTY, of} from 'rxjs';
import {catchError, map, tap} from 'rxjs/operators';
import {CartService} from './cart';

export interface Product {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  image: string[];
  category: string;
  description?: string;
  rating?: number;
  stock?: number;
}

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private http = inject(HttpClient);
  private cartService = inject(CartService);
  private readonly apiUrl = 'https://dummyjson.com/products';

  #products = signal<Product[]>([]);
  #deletedIds = signal<Set<number>>(new Set());
  #lastChange = signal(0);

  public products = computed(() => this.#products());
  public visibleProducts = computed(() =>
    this.#products().filter(p => !this.#deletedIds().has(p.id))
  );
  public lastChange = this.#lastChange.asReadonly();

  loadProducts$(): Observable<Product[]> {
    return this.http.get<{ products: Product[] }>(this.apiUrl).pipe(
      tap(data => this.#products.set(data.products)),
      map(data => data.products),
      catchError(error => {
        console.error('Error loading products:', error);
        return of([]);
      })
    );
  }

  loadProducts(): void {
    this.http.get<{ products: Product[] }>(this.apiUrl).pipe(
      tap(data => this.#products.set(data.products)),
      catchError(error => {
        console.error('Error loading products:', error);
        return EMPTY;
      })
    ).subscribe();
  }

  getProductById(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`).pipe(
      tap(data => console.log(data)),
      catchError(error => {
        console.error(`Error loading product ${id}:`, error);
        return EMPTY;
      })
    );
  }

  addProduct(product: Product): void {
    const nextId = this.#products().length > 0
      ? Math.max(...this.#products().map(p => p.id)) + 1
      : 1;
    this.#products.update(list => [...list, { ...product, id: nextId }]);
    this.#lastChange.update(c => c + 1);
  }

  updateProduct(id: number, changes: Partial<Product>): void {
    this.#products.update(list =>
      list.map(p => p.id === id ? { ...p, ...changes } : p)
    );
    this.#lastChange.update(c => c + 1);
  }

  deleteProduct(id: number): void {
    this.#products.update(list => list.filter(p => p.id !== id));
    this.#deletedIds.update(set => new Set(set).add(id));
    this.cartService.removeFromCart(id);
    this.#lastChange.update(c => c + 1);
  }

  getProductByIdValue(id: number): Product | undefined {
    return this.#products().find(p => p.id === id);
  }

  isDeleted(id: number): boolean {
    return this.#deletedIds().has(id);
  }
}
