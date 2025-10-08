import { RestaurantRequestDTO } from "./RestaurantRequestDTO";

export class OrderRequestDTO{
    customerId?:number;
    restaurantOrders?:RestaurantRequestDTO[];
}