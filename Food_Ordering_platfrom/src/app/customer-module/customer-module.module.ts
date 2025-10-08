import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CustomerModuleRoutingModule } from './customer-module-routing.module';
import { MenuitemsComponent } from './menuitems/menuitems.component';
import { RestaurantComponent } from './restaurant/restaurant.component';
import { OrdersComponent } from './orders/orders.component';
import { CartComponent } from './cart/cart.component';
import { CustomerLoginComponent } from './customer-login/customer-login.component';
import { FormsModule } from '@angular/forms';
import { ProfileComponent } from './profile/profile.component';

@NgModule({
  declarations: [
    MenuitemsComponent,
    RestaurantComponent,
    OrdersComponent,
    CartComponent,
    CustomerLoginComponent,
    ProfileComponent
  ],
  imports: [
    CommonModule,
    CustomerModuleRoutingModule,
    FormsModule
  ]
})
export class CustomerModuleModule { }
