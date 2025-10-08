import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CustomerModuleModule } from './customer-module/customer-module.module';
import { RestaurantComponent } from './customer-module/restaurant/restaurant.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AboutComponent } from './about/about.component';


const routes: Routes = [
  {path:'',component:DashboardComponent},
  {path:'customer',loadChildren:()=>import('./customer-module/customer-module.module').then(mod=>mod.CustomerModuleModule)},
  {path:'restaurant',loadChildren:()=>import('./restaurant-module/restaurant-module.module').then(mod=>mod.RestaurantModuleModule)},
  {path:'admin',loadChildren:()=>import('./admin-module/admin-module.module').then(mod=>mod.AdminModuleModule)},
  {path:'about',component:AboutComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
