import { TestBed } from '@angular/core/testing';

import { OrderItemServicesService } from './order-item-services.service';

describe('OrderItemServicesService', () => {
  let service: OrderItemServicesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(OrderItemServicesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
