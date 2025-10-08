import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { OrderResponse } from 'src/app/Model/OrderResponse';
import { OrderServicesService } from 'src/app/Services/OrderService/order-services.service';
import { PrintServiceService } from 'src/app/Services/Print/print-service.service';

@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.css']
})
export class OrdersComponent implements OnInit {
  Orderresponse: OrderResponse[] = [];
  customerId:number=0;
  constructor(private orderService: OrderServicesService,private activeroute:ActivatedRoute,private printservice:PrintServiceService) { }

  ngOnInit(): void {
    this.activeroute.paramMap.subscribe((val)=>{
      const id=val.get('id');
      if(id){
        this.customerId=+id;
      }
    })
    this.loadOrders();
  }
  
  loadOrders(): void {

    this.orderService.getOrdersByCustomerId(this.customerId).subscribe((res: any) => {
      console.log(res)
      this.Orderresponse = res.map((order: any) => {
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

  generateAndPrintBill(order:OrderResponse){
    console.log("Generating bill for order:", order);
    this.printservice.printBill(order);
  }
  
}
