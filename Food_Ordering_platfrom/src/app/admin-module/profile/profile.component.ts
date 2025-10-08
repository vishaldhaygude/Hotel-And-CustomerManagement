import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthServiceService } from 'src/app/Services/Auth/auth-service.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {

  constructor(private auth:AuthServiceService,private router:Router) { }

  ngOnInit(): void {
  }
  
  logout(){
    this.auth.logout();
    alert("Logout Sucessfully.......");
    this.router.navigate(['/admin'])
  }

}
