import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthServiceService } from 'src/app/Services/Auth/auth-service.service';
import { RestaurantServicesService } from 'src/app/Services/RestaurntService/restaurant-services.service';

@Component({
  selector: 'app-restaurant-login',
  templateUrl: './restaurant-login.component.html',
  styleUrls: ['./restaurant-login.component.css'],
})
export class RestaurantLoginComponent implements OnInit {
  constructor(private restaurantservice: RestaurantServicesService,private authService:AuthServiceService,private router:Router) {}

  ngOnInit(): void {}
  RestaurantLogin(restauraantlogin: NgForm) {
    const loginname = restauraantlogin.value.name;
    const password = restauraantlogin.value.password;
    this.restaurantservice.getrestaurants().subscribe((res: any) => {
      const allRestaurant = res.payload;
      console.log(allRestaurant)
      const foundRestaurant = allRestaurant.find(
        (restaurant: any) =>
          restaurant.phone == password &&
          restaurant.name == loginname
      );
      console.log(foundRestaurant)
      if (foundRestaurant) {
        this.authService.loginRestaurant(foundRestaurant.id);
        alert('Login successful! Welcome, ' + foundRestaurant.name);
        this.router.navigate(['/restaurant/addmenu/:id']); 

      } else {
        alert('Invalid email or password. Please try again.');
      }
    });
  }
}
