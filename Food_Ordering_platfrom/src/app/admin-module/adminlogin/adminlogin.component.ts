import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthServiceService } from 'src/app/Services/Auth/auth-service.service';

@Component({
  selector: 'app-adminlogin',
  templateUrl: './adminlogin.component.html',
  styleUrls: ['./adminlogin.component.css']
})
export class AdminloginComponent implements OnInit {

  constructor(private authService:AuthServiceService,private router:Router) { }

  ngOnInit(): void {
  }
  AdminLogin(adminlogin:NgForm){
    const username=adminlogin.value.username;
    const password=adminlogin.value.password;
    if(username=='admin' && password=='123'){
      this.authService.loginAdmin(1);
        alert('Login successful! Welcome, ' + "admin");
        this.router.navigate(['/admin/customer']); 
    }
  }

}
