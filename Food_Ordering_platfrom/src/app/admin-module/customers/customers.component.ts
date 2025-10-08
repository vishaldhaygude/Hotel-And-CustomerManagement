import { Component, OnInit } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Customer } from 'src/app/Model/Customer';
import { CustomerServicesService } from 'src/app/Services/CustomerService/customer-services.service';

@Component({
  selector: 'app-customers',
  templateUrl: './customers.component.html',
  styleUrls: ['./customers.component.css'],
})
export class CustomersComponent implements OnInit {
  customerlist: Customer[] = [];
  showUpdateForm = false;
  customerToUpdate: Customer | null = null;

  constructor(private customerservice: CustomerServicesService) {}

  ngOnInit(): void {
    this.loadcustomers();
  }

  loadcustomers() {
    this.customerservice.getcustomers().subscribe((res: any) => {
      console.log(res);
      this.customerlist = res.payload.map((customers: any) => {
        return {
          id: customers.id,
          name: customers.name,
          email: customers.email,
          address: customers.address,
          phone:customers.phone
        };
      });
      console.log(this.customerlist);
    });
  }

  deleteCustomer(customer: Customer) {
    this.customerservice.deleteCustomer(customer.id).subscribe((res: any) => {
      const deletedcustomer: any = res.payload;
      alert('Customer ' + deletedcustomer.name + ' deleted sucessfully');
      this.loadcustomers();
    });
  }

   openUpdateForm(customer: Customer): void {
    this.customerToUpdate = { ...customer };
    this.showUpdateForm = true;
  }

  onUpdateSubmit(form: NgForm): void {
    if (form.invalid || !this.customerToUpdate) {
      return; 
    }
    this.customerservice.updateCustomer(this.customerToUpdate).subscribe(
    (response: any) => {
      console.log('Successfully updated customer on the server', response);
      alert('Customer updated successfully!');
      this.closeUpdateForm();
      this.loadcustomers();
    },
    (error) => {
      console.error('Error updating customer:', error);
      alert('Failed to update customer. Please check the console for details.');
    }
  );
  }

  closeUpdateForm(): void {
    this.showUpdateForm = false;
    this.customerToUpdate = null; 
  }
}
