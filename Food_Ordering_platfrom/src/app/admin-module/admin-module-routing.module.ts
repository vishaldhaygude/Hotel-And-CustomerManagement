import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CustomersComponent } from './customers/customers.component';
import { OrdersComponent } from './orders/orders.component';
import { RestaurantsComponent } from './restaurants/restaurants.component';
import { AdminloginComponent } from './adminlogin/adminlogin.component';
import { ProfileComponent } from './profile/profile.component';
import { AuthgaurdService } from '../AuthGuard/authgaurd.service';

const routes: Routes = [
  {path:'',component:AdminloginComponent},
  {path:'customer',component:CustomersComponent,canActivate:[AuthgaurdService],data:{expectedRole:'admin'}},
  {path:'orders',component:OrdersComponent,canActivate:[AuthgaurdService],data:{expectedRole:'admin'}},
  {path:'restaurants',component:RestaurantsComponent,canActivate:[AuthgaurdService],data:{expectedRole:'admin'}},
  {path:'profile',component:ProfileComponent,canActivate:[AuthgaurdService],data:{expectedRole:'admin'}}

];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminModuleRoutingModule { }
