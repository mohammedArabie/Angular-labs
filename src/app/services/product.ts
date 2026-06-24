import {Injectable, inject, signal, computed} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable, EMPTY} from 'rxjs';
import {catchError, tap} from 'rxjs/operators';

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
  private readonly apiUrl = 'https://dummyjson.com/products';

  // Signal to store the products list
  #products = signal<Product[]>([]);
  public products = computed(() => this.#products());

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
}
