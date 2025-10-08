import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { MenuitemServicesService } from 'src/app/Services/MenuItemService/menuitem-services.service';

@Component({
  selector: 'app-add-menu',
  templateUrl: './add-menu.component.html',
  styleUrls: ['./add-menu.component.css']
})
export class AddMenuComponent implements OnInit {
  restaurantId:number=0;
  constructor(private menuitemservie:MenuitemServicesService,private activeroute:ActivatedRoute) { }
   
  ngOnInit(): void {
    this.activeroute.paramMap.subscribe((res)=>{
      const id=res.get('id');
      if(id){
        this.restaurantId=+id;
      }

    })

  }
  

  onsubmit(data:NgForm){
    alert("Menu Item "+data.value.name+" added sucessfully.....")
    this.menuitemservie.postmenuitems(this.restaurantId,data.value.name,data.value.price,data.value.category,data.value.available).subscribe((data)=>{
      console.log(data)
    });
    
  }
}
