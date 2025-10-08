import { Component, OnInit } from '@angular/core';
import { OrderResponse } from 'src/app/Model/OrderResponse';
import { OrderServicesService } from 'src/app/Services/OrderService/order-services.service';

@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.css']
})
export class OrdersComponent implements OnInit {

  Orderresponse: OrderResponse[] = [];
  constructor(private orderservice: OrderServicesService) { }

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {

    this.orderservice.getAllOrders().subscribe((res: any) => {
      console.log(res.payload)
      this.Orderresponse = res.payload.map((order: any) => {
        return {
          id: order.id,
          totalPrice: order.totalPrice,
          status: order.status,
          createdAt: order.createdAt,
          orderItems: order.orderItems
        };
      });

      console.log("Orders loaded and mapped:", this.Orderresponse);
    });
  }
}
