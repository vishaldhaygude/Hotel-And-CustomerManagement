import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Restaurant } from '../Model/Restaurant';
import { RestaurantServicesService } from '../Services/RestaurntService/restaurant-services.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent implements OnInit {
  isFormVisible = false;
  constructor(private restaurantservice:RestaurantServicesService,private router:Router) { }
   restaurantList:Restaurant[]=[];
  ngOnInit(): void {
  }
  openForm(): void {
    this.isFormVisible = true;
  }

  closeForm(): void {
    this.isFormVisible = false;
  }

  addrestaurant(restaurantadd:NgForm){
    const restaurant:Restaurant={
      name:restaurantadd.value.name,
      address:restaurantadd.value.address,
      phone:restaurantadd.value.mobile
    }
    this.restaurantList.push(restaurant);
    this.restaurantservice.postrestaurant(this.restaurantList).subscribe((res)=>{
      alert("Restaurant Added Sucessfully.....\nLogin Credentials-\nUserName-"+restaurant.name+"\nPassword-"+restaurant.phone)
    })
    this.router.navigate(['/restaurant'])

  }
}
