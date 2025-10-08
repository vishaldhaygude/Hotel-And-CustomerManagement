import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { MenuItem } from 'src/app/Model/MenuItem';
import { MenuitemServicesService } from 'src/app/Services/MenuItemService/menuitem-services.service';

@Component({
  selector: 'app-menu-item-restaurant',
  templateUrl: './menu-item-restaurant.component.html',
  styleUrls: ['./menu-item-restaurant.component.css']
})
export class MenuItemRestaurantComponent implements OnInit {
  menuitems: MenuItem[] = [];
  restaurantid: number = 0;
  showUpdateForm = false;
  menuItemToUpdate: MenuItem | null = null;
  constructor(private activeroute: ActivatedRoute, private menuitemservice: MenuitemServicesService) { }


  ngOnInit(): void {

    this.activeroute.paramMap.subscribe((params) => {
      const idFromRoute = params.get('id');
      if (idFromRoute) {
        this.restaurantid = +idFromRoute;
        this.loadMenuItems();
      }
    });

  }
  loadMenuItems() {
    this.menuitemservice.getMenuItemsByRestaurantId(this.restaurantid).subscribe((val: any) => {
      this.menuitems = val.payload;
    });
  }

  deleteMenuItem(item: MenuItem) {
    this.menuitemservice.deleteMenuItem(item.id).subscribe((res: any) => {
      alert('Menu item ' + item.name + ' deleted successfully!');
      this.loadMenuItems();
    });
  }


  openUpdateForm(item: MenuItem): void {
    this.menuItemToUpdate = { ...item };
    this.showUpdateForm = true;
  }

  onUpdateSubmit(form: NgForm): void {
    if (form.invalid || !this.menuItemToUpdate) {
      return;
    }
    console.log(this.menuItemToUpdate)
    this.menuitemservice.updateMenuItem(this.menuItemToUpdate).subscribe(
      (res: any) => {
        alert('Menu item updated successfully!');

        this.loadMenuItems();

        this.closeUpdateForm();
      },
      (error) => {
        console.error('Error updating menu item:', error);
        alert('Failed to update menu item.');
      }
    );
  }

  closeUpdateForm(): void {
    this.showUpdateForm = false;
    this.menuItemToUpdate = null;
  }
}
