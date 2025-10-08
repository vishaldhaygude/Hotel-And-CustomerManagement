import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class AuthServiceService {
  private role$ = new BehaviorSubject<string | null>(this.getRoleFromStorage());
  private userId$ = new BehaviorSubject<number | null>(this.getUserIdFromStorage());
  public currentRole = this.role$.asObservable();
  public currentUserId = this.userId$.asObservable();

  constructor(private router: Router) {}

  private setLogin(id: number, role: 'customer' | 'restaurant' | 'admin') {
    localStorage.setItem('role', role);
    localStorage.setItem('userId', id.toString());
    this.role$.next(role);
    this.userId$.next(id);
  }

  loginCustomer(id: number) {
    this.setLogin(id, 'customer');
  }

  loginRestaurant(id: number) {
    this.setLogin(id, 'restaurant');
  }

  loginAdmin(id: number) {
    this.setLogin(id, 'admin');
  }

  getRole(): string | null {
    return this.role$.getValue();
  }

  getUserId(): number | null {
    return this.userId$.getValue();
  }
  private getRoleFromStorage(): string | null {
    return localStorage.getItem('role');
  }

  private getUserIdFromStorage(): number | null {
    const userId = localStorage.getItem('userId');
    return userId ? +userId : null;
  }

  getcurrentUserId(){
    return this.currentUserId;
  }

  isCustomer(): boolean {
    return this.getRole() === 'customer';
  }

  isRestaurant(): boolean {
    return this.getRole() === 'restaurant';
  }

  isAdmin(): boolean {
    return this.getRole() === 'admin';
  }

  logout() {
    localStorage.clear();
    this.role$.next(null);
    this.userId$.next(null);

    this.router?.navigate(['/']);
  }
}
