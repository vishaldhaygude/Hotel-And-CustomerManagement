import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Restaurant } from 'src/app/Model/Restaurant';
import { RestaurantServicesService } from 'src/app/Services/RestaurntService/restaurant-services.service';

@Component({
  selector: 'app-restaurants',
  templateUrl: './restaurants.component.html',
  styleUrls: ['./restaurants.component.css'],
})
export class RestaurantsComponent implements OnInit {
  restaurantList: Restaurant[] = [];
  showUpdateForm = false;
  restaurantToUpdate: Restaurant | null = null;

  constructor(private resstaurantservice: RestaurantServicesService) { }

  ngOnInit(): void {
    this.loadRestaurants();
  }

  loadRestaurants() {
    this.resstaurantservice.getrestaurants().subscribe((res: any) => {
      this.restaurantList = res.payload.map((r: any) => {
        return {
          id: r.id,
          name: r.name,
          address: r.address,
          phone: r.phone,
          menuitems: r.menuItems,
        };
      });
    });
  }

  deleteRestaurant(restaurant: Restaurant) {
    this.resstaurantservice.deleteRestaurant(restaurant.id).subscribe((res: any) => {
      alert('Restaurant ' + restaurant.name + ' deleted successfully');
      this.loadRestaurants();
    });
  }

 openUpdateForm(restaurant: Restaurant): void {
    this.restaurantToUpdate = { ...restaurant };
    this.showUpdateForm = true;
  }

  onUpdateSubmit(form: NgForm): void {
    if (form.invalid || !this.restaurantToUpdate) {
      return;
    }

    this.resstaurantservice.updateRestaurant(this.restaurantToUpdate).subscribe(
      (res: any) => {
        alert('Restaurant updated successfully!');
        this.loadRestaurants();

        this.closeUpdateForm();
      },
      (error) => {
        console.error('Error updating restaurant:', error);
        alert('Failed to update restaurant.');
      }
    );
  }


  closeUpdateForm(): void {
    this.showUpdateForm = false;
    this.restaurantToUpdate = null;
  }
}
