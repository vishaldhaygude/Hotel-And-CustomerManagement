import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Restaurant } from 'src/app/Model/Restaurant';
import { AuthServiceService } from 'src/app/Services/Auth/auth-service.service';
import { RestaurantServicesService } from 'src/app/Services/RestaurntService/restaurant-services.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  restraurantId:number=0;
  restaurant:Restaurant={}
  constructor(private activeroute:ActivatedRoute,private restaurantservice:RestaurantServicesService,private auth:AuthServiceService,private router:Router) { }
  
  ngOnInit(): void {
    this.activeroute.paramMap.subscribe((val)=>{
      const restid=val.get('id');
      if(restid){
         this.restraurantId=+restid;
      }
      this.restaurantservice.getRestaurantById(this.restraurantId).subscribe((res:any)=>{
         this.restaurant=res.payload;
         console.log(this.restaurant)
      })
    })


  }

  logout(){
    this.auth.logout();
    alert("Logout Sucessfully.....")
    this.router.navigate(['/restaurant'])

  }

}
