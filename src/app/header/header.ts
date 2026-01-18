import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthTimeoutService } from '../services/auth-timeout.service';

@Component({
  selector: 'app-header',
  imports: [RouterModule, CommonModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header {
  menuType: string = 'default';
  sellerName: string = "";

  constructor(private route: Router, private authTimeoutService: AuthTimeoutService) {
  }
  ngOnInit(): void {

    this.route.events.subscribe((val: any) => {
      if (val.url) {
        console.warn(val.url);
      }
      if (localStorage.getItem('seller') && val.url.includes('seller')) {
        let sellerstore = localStorage.getItem('seller');
        let sellerData = sellerstore && JSON.parse(sellerstore)[0];
        this.sellerName = sellerData.name;
        console.warn(this.sellerName);
        console.warn("Seller Logged in");
        this.menuType = 'seller';
      }
      else {
        console.warn("Seller not Logged in");
        this.menuType = 'default';
      }
    });
  }
  logout() {
    localStorage.removeItem('seller');
    this.route.navigate(['/']);
  }

}
