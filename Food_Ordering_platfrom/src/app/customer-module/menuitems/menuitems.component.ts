import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MenuItemApiRespose } from 'src/app/Model/ApiResponse';
import { MenuItem } from 'src/app/Model/MenuItem';
import { CartServiceService } from 'src/app/Services/CartService/cart-service.service';
import { MenuitemServicesService } from 'src/app/Services/MenuItemService/menuitem-services.service';

@Component({
  selector: 'app-menuitems',
  templateUrl: './menuitems.component.html',
  styleUrls: ['./menuitems.component.css']
})
export class MenuitemsComponent implements OnInit {
   
  menuitems?:MenuItem[];
  restaurantid:number=0;
  constructor(private menuitemservice:MenuitemServicesService,private activeroute:ActivatedRoute,
    private cartservice:CartServiceService) { }

  ngOnInit(): void {

    this.activeroute.paramMap.subscribe((val)=>{
       const id=val.get('id');
       if(id){
          this.restaurantid=+ id;
       }
      
    })
    this.menuitemservice.getMenuItemsByRestaurantId(this.restaurantid).subscribe((res:any)=>{
      this.menuitems=res.payload;
       console.log(this.menuitems)
    })
  }

  AddToCart(menuitem:MenuItem){
    const existingItem = this.cartservice.carts.find(item => item.id === menuitem.id);
     if (existingItem) {
      existingItem.quantity = (existingItem.quantity || 0) + 1;
      alert(`${existingItem.name} quantity updated in cart.`);

    }
    else{
      const itemToAdd = {
        ...menuitem, 
        restaurantId: this.restaurantid,
        quantity:1

    };
    alert("Menu Item-"+itemToAdd.name+" added Sucessfully in Cart.....")
    this.cartservice.carts.push(itemToAdd);
    console.log(itemToAdd)
  }
 
}
    
}


