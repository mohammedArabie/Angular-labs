import { Routes } from '@angular/router';
import { ProductListComponent } from './components/product-list/product-list';
import { ProductDetailsComponent } from './components/product-details/product-details';
import { ProductFormComponent } from './components/product-form/product-form';

export const routes: Routes = [
  { path: '', component: ProductListComponent },
  { path: 'product/add', component: ProductFormComponent },
  { path: 'product/:id/edit', component: ProductFormComponent },
  { path: 'product/:id', component: ProductDetailsComponent },
  { path: '**', redirectTo: '' },
];
