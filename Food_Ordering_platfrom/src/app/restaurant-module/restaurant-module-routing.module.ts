import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AddMenuComponent } from './add-menu/add-menu.component';
import { MenuItemRestaurantComponent } from './menu-item-restaurant/menu-item-restaurant.component';
import { OrdersComponent } from './orders/orders.component';
import { RestaurantLoginComponent } from './restaurant-login/restaurant-login.component';
import { ProfileComponent } from './profile/profile.component';
import { AuthgaurdService } from '../AuthGuard/authgaurd.service';

const routes: Routes = [
  {path:'',component:RestaurantLoginComponent},
  {path:'addmenu/:id',component:AddMenuComponent,canActivate: [AuthgaurdService],data:{expectedRole:'restaurant'}},
  {path:'menuitemsrestaurant/:id',component:MenuItemRestaurantComponent,canActivate: [AuthgaurdService],data:{expectedRole:'restaurant'}},
  {path:'orders/:id',component:OrdersComponent,canActivate: [AuthgaurdService],data:{expectedRole:'restaurant'}},
  {path:'profile/:id',component:ProfileComponent,canActivate: [AuthgaurdService],data:{expectedRole:'restaurant'}}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class RestaurantModuleRoutingModule { }
