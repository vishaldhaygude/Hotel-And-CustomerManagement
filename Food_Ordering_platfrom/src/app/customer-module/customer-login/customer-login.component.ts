import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { Customer } from 'src/app/Model/Customer';
import { AuthServiceService } from 'src/app/Services/Auth/auth-service.service';
import { CustomerServicesService } from 'src/app/Services/CustomerService/customer-services.service';

@Component({
  selector: 'app-customer-login',
  templateUrl: './customer-login.component.html',
  styleUrls: ['./customer-login.component.css']
})
export class CustomerLoginComponent implements OnInit {

  isLoginMode = true;
  customerlist:Customer[]=[];
  constructor(private customerservice:CustomerServicesService,private authService:AuthServiceService, private router: Router) { }

  ngOnInit(): void {
  }
  
  toggleMode() {
    this.isLoginMode = !this.isLoginMode;
  }

  addcustomer(signupcustomer:NgForm){
    debugger;
    const customer:Customer={
      name:signupcustomer.value.name,
      email:signupcustomer.value.email,
      phone:signupcustomer.value.phone,
      address:signupcustomer.value.address

    }
    this.customerlist.push(customer);
    this.customerservice.postcustomer(this.customerlist).subscribe((res)=>{
      alert("Customer Added Sucessfully......\nUsername-"+customer.email+"\nPassword-"+customer.phone);
    })
    this.isLoginMode = !this.isLoginMode;
  }

  loginCustomer(logincustomer:NgForm){
    if (logincustomer.invalid) {
      return;
    }

    const loginEmail = logincustomer.value.email;
    const loginPassword = logincustomer.value.password;

    this.customerservice.getcustomers().subscribe((response: any) => {
      
      const allCustomers = response.payload;
      console.log(allCustomers)
      const foundUser = allCustomers.find(
        (customer: any) => customer.phone  == loginPassword  && customer.email.toLowerCase() == loginEmail.toLowerCase() 
      );

      if (foundUser) {
         this.authService.loginCustomer(foundUser.id);
        alert('Login successful! Welcome, ' + foundUser.name);
        this.router.navigate(['/customer/restaurant']); 

      } else {
        alert('Invalid email or password. Please try again.');
      }
    });
  }
}
