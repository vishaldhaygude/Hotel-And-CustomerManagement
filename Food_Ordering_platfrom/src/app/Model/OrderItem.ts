// src/app/Model/order-item.model.ts

import { MenuItem } from "./MenuItem";

export interface OrderItem {
  id: number;
  quantity: number;
  price: number;
  menuItem: MenuItem;
}