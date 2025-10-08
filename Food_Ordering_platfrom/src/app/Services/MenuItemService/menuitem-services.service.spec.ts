import { TestBed } from '@angular/core/testing';

import { MenuitemServicesService } from './menuitem-services.service';

describe('MenuitemServicesService', () => {
  let service: MenuitemServicesService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(MenuitemServicesService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
