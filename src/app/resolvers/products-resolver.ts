import { inject } from '@angular/core';
import { ResolveFn } from '@angular/router';
import { ProductService, Product } from '../services/product';
import { map, take } from 'rxjs';

export const productsResolver: ResolveFn<Product[]> = () => {
  const service = inject(ProductService);
  return service.loadProducts$().pipe(
    map(() => service.products())
  );
};
