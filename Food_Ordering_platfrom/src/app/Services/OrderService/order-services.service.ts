import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { OrderRequestDTO } from 'src/app/Model/OrderRequestDto';

@Injectable({
  providedIn: 'root'
})
export class OrderServicesService {

  constructor(private http:HttpClient) { }

  placeorder(dto:OrderRequestDTO){
    return this.http.post("/order",dto);
  }

  getAllOrders(){
    return this.http.get("/order");
  }
  getOrdersByCustomerId(id:number){
    return this.http.get(`/order/${id}`)
  }

  getOrdersByRestaurantId(id:number){
    return this.http.get(`/order/restaurant/${id}`)
  }
}
