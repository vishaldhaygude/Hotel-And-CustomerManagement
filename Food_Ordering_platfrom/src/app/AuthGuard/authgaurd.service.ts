import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router } from '@angular/router';
import { AuthServiceService } from '../Services/Auth/auth-service.service';

@Injectable({
  providedIn: 'root'
})
export class AuthgaurdService implements CanActivate {
   
   constructor(private authService: AuthServiceService, private router: Router) {}
  canActivate(route: ActivatedRouteSnapshot): boolean {
    const expectedRole = route.data['expectedRole'];
  
    const currentUserRole = this.authService.getRole();
    if (this.authService.getRole() && currentUserRole === expectedRole) {
      return true;
    }
    alert('Access Denied! You do not have permission to view this page.');
    return false;
  }
}
