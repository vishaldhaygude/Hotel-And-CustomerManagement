import { Component, OnInit } from '@angular/core';
import { LoaderServiceService } from './LoaderService/loader-service.service';
@Component({
  selector: 'app-loader',
  templateUrl: './loader.component.html',
  styleUrls: ['./loader.component.css']
})
export class LoaderComponent implements OnInit {

  isLoading$ = this.loaderService.isLoading$;

  constructor(private loaderService: LoaderServiceService) { }

  
  ngOnInit(): void {
  }

}
