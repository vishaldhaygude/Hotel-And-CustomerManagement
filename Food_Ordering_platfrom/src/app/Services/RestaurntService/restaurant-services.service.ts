import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Restaurant } from 'src/app/Model/Restaurant';

@Injectable({
  providedIn: 'root'
})
export class RestaurantServicesService {

  constructor(private http:HttpClient) { }
  baseurl="/restaurant";
  getrestaurants(){
    return this.http.get(this.baseurl);
  }

  getRestaurantById(id:number){
    return this.http.get(`${this.baseurl}/${id}`)
  }
  
  postrestaurant(restauranlist:Restaurant[]){
    return this.http.post(this.baseurl,restauranlist);
  }
  updateRestaurant(restaurant:Restaurant){
    let url1=`${this.baseurl}/${restaurant.id}`
    return this.http.put(url1,restaurant);
  }
  
  deleteRestaurant(id?:number){
    return this.http.delete(`${this.baseurl}/${id}`);
  }
}
