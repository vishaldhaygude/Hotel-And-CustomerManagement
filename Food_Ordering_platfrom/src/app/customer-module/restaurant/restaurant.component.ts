import { Component, OnInit } from '@angular/core';
import { MenuItemApiRespose } from 'src/app/Model/ApiResponse';
import { Restaurant } from 'src/app/Model/Restaurant';
import { RestaurantServicesService } from 'src/app/Services/RestaurntService/restaurant-services.service';

@Component({
  selector: 'app-restaurant',
  templateUrl: './restaurant.component.html',
  styleUrls: ['./restaurant.component.css']
})
export class RestaurantComponent implements OnInit {
  restaurants?:Restaurant[];
  constructor(private restaurantservice:RestaurantServicesService) { }
  ngOnInit(): void {
    this.restaurantservice.getrestaurants().subscribe((res : MenuItemApiRespose | any)=>{
       this.restaurants=res.payload.map((fullrestaurant:any)=>{
        return {
          id:fullrestaurant.id,
          name:fullrestaurant.name,
          address:fullrestaurant.address,
          phone:fullrestaurant.phone
        };
       });
      console.log(this.restaurants)
    })
  
  }

}
