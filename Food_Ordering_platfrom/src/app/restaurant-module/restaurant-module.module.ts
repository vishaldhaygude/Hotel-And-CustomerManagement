import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RestaurantModuleRoutingModule } from './restaurant-module-routing.module';
import { AddMenuComponent } from './add-menu/add-menu.component';
import { FormsModule } from '@angular/forms';
import { MenuItemRestaurantComponent } from './menu-item-restaurant/menu-item-restaurant.component';
import { OrdersComponent } from './orders/orders.component';
import { RestaurantLoginComponent } from './restaurant-login/restaurant-login.component';
import { ProfileComponent } from './profile/profile.component';


@NgModule({
  declarations: [
    AddMenuComponent,
    MenuItemRestaurantComponent,
    OrdersComponent,
    RestaurantLoginComponent,
    ProfileComponent
  ],
  imports: [
    CommonModule,
    RestaurantModuleRoutingModule,
    FormsModule
  ]
})
export class RestaurantModuleModule { }
