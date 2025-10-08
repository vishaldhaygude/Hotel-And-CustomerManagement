import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Customer } from 'src/app/Model/Customer';

@Injectable({
  providedIn: 'root'
})
export class CustomerServicesService {

  constructor(private http:HttpClient) { }

  getcustomers(){
    return this.http.get("/customer");
  }

  postcustomer(customerlist:Customer[]){
    return this.http.post("/customer",customerlist);
  }

  deleteCustomer(id ? :number){
    let url1=`/customer/${id}`;
    return this.http.delete(url1);

  }

  updateCustomer(customer:Customer){
    let url1=`/customer/${customer.id}`;
    return this.http.put(url1,customer);
  }

  getCustomerById(id:number){
    return this.http.get(`customer/${id}`)
  }

  
}
