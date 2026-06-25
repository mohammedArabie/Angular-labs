import { inject } from '@angular/core';
import { ResolveFn, ActivatedRouteSnapshot } from '@angular/router';
import { ProductService, Product } from '../services/product';
import { of } from 'rxjs';
import { catchError } from 'rxjs/operators';

export const productResolver: ResolveFn<Product | null> = (route: ActivatedRouteSnapshot) => {
  const service = inject(ProductService);
  const id = Number(route.paramMap.get('id'));
  if (isNaN(id)) return of(null);

  const cached = service.getProductByIdValue(id);
  if (cached && !service.isDeleted(id)) return of(cached);

  return service.getProductById(id).pipe(
    catchError(() => of(null))
  );
};
