import { Injectable } from '@angular/core';
import { MenuItem } from 'src/app/Model/MenuItem';

@Injectable({
  providedIn: 'root'
})
export class CartServiceService {

  constructor() { }

  carts:MenuItem[]=[];

}
