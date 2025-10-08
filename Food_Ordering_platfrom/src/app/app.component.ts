import { Component, OnDestroy, OnInit } from '@angular/core';
import { AuthServiceService } from './Services/Auth/auth-service.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit,OnDestroy{
  title = 'Frontend';
  selectedRole:string ='customer';
  customerId: number | null = null;
  private authSubscription: Subscription | undefined;
  constructor(private auth:AuthServiceService){}
  
  ngOnInit(): void {
     this.authSubscription = this.auth.currentRole.subscribe(role => {
      if(role){
        this.selectedRole = role;
      }
    });
    this.auth.currentUserId.subscribe(id => {
        this.customerId = id;
    });
  }
  
  
  
  get verticalNav():any{
    return {
      customer:[
      {icon:'../assets/restaurant.png',link:'customer/restaurant'},
      {icon:'../assets/orders.png',link:`customer/orders/${this.customerId}`},
      {icon:'../assets/cart.png',link:`customer/cart/${this.customerId}`},
      {icon:'../assets/profile.png',link:`customer/profile/${this.customerId}`}
    ],
    admin:[
      {icon:'../assets/customers.png',link:'admin/customer'},
      {icon:'../assets/orders.png',link:'admin/orders'},
      {icon:'../assets/restaurant.png',link:'admin/restaurants'},
      {icon:'../assets/profile.png',link:'admin/profile'}

    ],
    restaurant:[
      {icon:'../assets/add menu.png',link:`restaurant/addmenu/${this.customerId}`},
      {icon:'../assets/menuitem.png',link:`restaurant/menuitemsrestaurant/${this.customerId}`},
      {icon:'../assets/orders.png',link:`restaurant/orders/${this.customerId}`},
      {icon:'../assets/profile.png',link:`restaurant/profile/${this.customerId}`}

    ]
    }
    
  }

  changeTheRole(data:string){
    this.selectedRole=data;
  }
  ngOnDestroy(): void {
     this.authSubscription?.unsubscribe();
  }
}
