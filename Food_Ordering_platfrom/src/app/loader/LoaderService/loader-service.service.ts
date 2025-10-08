import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LoaderServiceService {
   private isLoading = new BehaviorSubject<boolean>(false);

 
  public readonly isLoading$ = this.isLoading.asObservable();

  constructor() { }

  show(): void {
    this.isLoading.next(true);
  }
  hide(): void {
    this.isLoading.next(false);
  }
}
