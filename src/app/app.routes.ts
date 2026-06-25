import { Routes } from '@angular/router';
import { productsResolver } from './resolvers/products-resolver';
import { productResolver } from './resolvers/product-resolver';
import { LoadingComponent } from './components/loading/loading';

export const routes: Routes = [
  {
    path: '',
    resolve: { products: productsResolver },
    loadComponent: () =>
      import('./components/product-list/product-list').then(
        (m) => m.ProductListComponent
      ),
  },
  {
    path: 'product/new',
    loadComponent: () =>
      import('./components/product-form/product-form').then(
        (m) => m.ProductFormComponent
      ),
  },
  {
    path: 'product/:id',
    resolve: { product: productResolver },
    loadComponent: () =>
      import('./components/product-details/product-details').then(
        (m) => m.ProductDetailsComponent
      ),
  },
  {
    path: 'product/:id/edit',
    resolve: { product: productResolver },
    loadComponent: () =>
      import('./components/product-form/product-form').then(
        (m) => m.ProductFormComponent
      ),
  },
  { path: '**', redirectTo: '' },
];
