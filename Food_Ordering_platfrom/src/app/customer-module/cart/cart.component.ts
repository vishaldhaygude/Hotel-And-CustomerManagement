import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { firstValueFrom, isEmpty } from 'rxjs';
import { MenuItem } from 'src/app/Model/MenuItem';
import { OrderItemRequestDTO } from 'src/app/Model/OrderItemRequestDto';
import { OrderRequestDTO } from 'src/app/Model/OrderRequestDto';
import { RestaurantRequestDTO } from 'src/app/Model/RestaurantRequestDTO';
import { CartServiceService } from 'src/app/Services/CartService/cart-service.service';
import { OrderServicesService } from 'src/app/Services/OrderService/order-services.service';
import { RestaurantServicesService } from 'src/app/Services/RestaurntService/restaurant-services.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {

  OrderRequest: OrderRequestDTO = {};
  menuitems: MenuItem[] = [];
  customerId?: number;
  constructor(private cartservice: CartServiceService, private ActiveRoute: ActivatedRoute, private restaurantservice: RestaurantServicesService,private orderservice:OrderServicesService) { }
  ngOnInit(): void {
    this.menuitems = this.cartservice.carts;
    console.log(this.menuitems)
    this.ActiveRoute.paramMap.subscribe((val) => {
      const custid = val.get('id')
      if (custid) {
        this.customerId = +custid
      }
    })
  }
  increaseQuantity(item: MenuItem): void {
    if (item.quantity) {
      item.quantity = item.quantity + 1;
    }
    console.log(item.quantity)
  }

  decreaseQuantity(item: MenuItem): void {
    if (item.quantity && item.quantity > 1) {
      item.quantity--;
    }
  }

  async placeOrder() {
    if (!this.menuitems || this.menuitems.length === 0) {
      alert("Your cart is empty!");
      return;
    }


    const groupedByRestaurant = new Map<number, MenuItem[]>();
    for (const item of this.menuitems) {
      const restaurantId = Number(item.restaurantId);
      if (isNaN(restaurantId)) continue;
      if (!groupedByRestaurant.has(restaurantId)) {
        groupedByRestaurant.set(restaurantId, []);
      }
      groupedByRestaurant.get(restaurantId)!.push(item);
    }


    const restaurantOrders: RestaurantRequestDTO[] = [];

    for (const [restaurantId, items] of groupedByRestaurant.entries()) {
      try {
        const response: any = await firstValueFrom(this.restaurantservice.getRestaurantById(restaurantId));


        const restaurantName = response.payload.name;

        const orderItems: OrderItemRequestDTO[] = items.map(item => ({
          menuItemName: item.name,
          quantity: item.quantity
        }));

        const restaurantOrder: RestaurantRequestDTO = {
          restaurantName: restaurantName,
          orderItems: orderItems
        };

        restaurantOrders.push(restaurantOrder);

      } catch (error) {
        console.error(`Failed to get details for restaurant ID ${restaurantId}`, error);
        alert(`Could not get details for one of the restaurants. Please try again.`);
        return;
      }
    }
    this.OrderRequest = {
      customerId: this.customerId,
      restaurantOrders: restaurantOrders
    };
    this.orderservice.placeorder(this.OrderRequest).subscribe((res:any)=>{
      console.log(res.payload)
      alert("You Have Placed "+res.payload.length+" Orders")
    });
    
    console.log("Final Order DTO to be sent:", JSON.stringify(this.OrderRequest, null, 2));
    alert("Order has been prepared. Check the console for the final data structure.");
  }
}
