import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RestaurantComponent } from './restaurant/restaurant.component';
import { OrdersComponent } from './orders/orders.component';
import { CartComponent } from './cart/cart.component';
import { MenuitemsComponent } from './menuitems/menuitems.component';
import { CustomerLoginComponent } from './customer-login/customer-login.component';
import { ProfileComponent } from './profile/profile.component';
import { AuthgaurdService } from '../AuthGuard/authgaurd.service';

const routes: Routes = [
  {path:'',component:CustomerLoginComponent},
  {path:'restaurant',component:RestaurantComponent,canActivate: [AuthgaurdService],data:{expectedRole:'customer'}},
  {path:'restaurant/menuitems/:id',component:MenuitemsComponent,canActivate: [AuthgaurdService],data:{expectedRole:'customer'}},
  {path:'orders/:id',component:OrdersComponent,canActivate: [AuthgaurdService],data:{expectedRole:'customer'}},
  {path:'cart/:id',component:CartComponent,canActivate: [AuthgaurdService],data:{expectedRole:'customer'}},
  {path:'profile/:id',component:ProfileComponent,canActivate: [AuthgaurdService],data:{expectedRole:'customer'}},

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CustomerModuleRoutingModule { }
