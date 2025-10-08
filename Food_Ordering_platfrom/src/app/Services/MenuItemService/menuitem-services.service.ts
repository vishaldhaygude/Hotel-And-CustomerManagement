import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { MenuItemApiRespose } from 'src/app/Model/ApiResponse';
import { MenuItem } from 'src/app/Model/MenuItem';
import { Restaurant } from 'src/app/Model/Restaurant';

@Injectable({
  providedIn: 'root'
})
export class MenuitemServicesService {

  constructor(private http: HttpClient) { }

  getMenuItems():Observable<MenuItemApiRespose>{
      return this.http.get<MenuItemApiRespose>("/menuitems");
  }

  postmenuitems(restaurantId:number,name:string,price:number,category:string,available:boolean){
    console.log("added in db-",{restaurantId,name,price,category,available})
    return this.http.post("/menuitems",{restaurantId,name,price,category,available})
   
  }

  getMenuItemsByRestaurantId(id:number){
    let url1=`/menuitems/restaurant/${id}`
    return this.http.get(url1);
  }

  deleteMenuItem(id?:Number){
     return this.http.delete(`/menuitems/${id}`)
  }

  updateMenuItem(updatedItem:MenuItem){
    console.log(updatedItem)
    return this.http.put(`/menuitems/${updatedItem.id}`,updatedItem)
  }
}
