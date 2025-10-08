import { MenuItem } from "./MenuItem";
import { OrderItem } from "./OrderItem";

export class OrderResponse{
    id?:number;
    totalPrice?:number;
    status?:string;
    createdAt?:string;
    orderItems?:OrderItem[];
}