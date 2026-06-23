import { TestBed } from '@angular/core/testing';

import { CartComponent } from '../components/cart/cart';

describe('Cart', () => {
  let service: CartComponent;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CartComponent);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
