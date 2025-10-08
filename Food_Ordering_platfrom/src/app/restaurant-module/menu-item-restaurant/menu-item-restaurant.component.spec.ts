import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MenuItemRestaurantComponent } from './menu-item-restaurant.component';

describe('MenuItemRestaurantComponent', () => {
  let component: MenuItemRestaurantComponent;
  let fixture: ComponentFixture<MenuItemRestaurantComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MenuItemRestaurantComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MenuItemRestaurantComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
