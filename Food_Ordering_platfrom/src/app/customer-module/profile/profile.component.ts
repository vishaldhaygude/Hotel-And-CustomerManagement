import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Customer } from 'src/app/Model/Customer';
import { AuthServiceService } from 'src/app/Services/Auth/auth-service.service';
import { CustomerServicesService } from 'src/app/Services/CustomerService/customer-services.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  id:number=0;
  customer:Customer={}
  constructor(private activeroute:ActivatedRoute,private customerservice:CustomerServicesService,private authService:AuthServiceService,private router:Router) { }

  ngOnInit(): void {
    this.activeroute.paramMap.subscribe((val)=>{
       const newid=val.get('id');
       if(newid){
        this.id=+newid;
       }
    })
    this.customerservice.getCustomerById(this.id).subscribe((res:any)=>{
        this.customer=res.payload;
        console.log(this.customer)
    })

  }
  logout(){
     this.authService.logout();
    alert("You have been logged out!");
    this.router.navigate(['/customer']);
  }

}
