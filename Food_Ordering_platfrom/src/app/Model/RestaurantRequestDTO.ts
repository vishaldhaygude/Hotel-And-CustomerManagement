import { OrderItemRequestDTO } from "./OrderItemRequestDto";

export class RestaurantRequestDTO{
    restaurantName?:string;
    orderItems?:OrderItemRequestDTO[];
}