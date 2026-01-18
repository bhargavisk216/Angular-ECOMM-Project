import { Component, OnInit } from '@angular/core';
import { Seller as SellerService } from '../services/seller';
import { FormsModule } from '@angular/forms';
import { signUp } from '../data-type';
import { Router } from '@angular/router';


@Component({
  selector: 'app-seller-auth',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './seller-auth.html',
  styleUrl: './seller-auth.css',
})
export class SellerAuthComponent implements OnInit {
  showLogin = false;
  authError:string='';
  constructor(private seller: SellerService) { }

  ngOnInit(): void {
    this.seller.reloadSeller();
  }

  signUp(data: signUp): void {
    console.warn(data)
    this.seller.userSignUp(data)
  }
  openLogin() {
    this.showLogin = true;
  }
  OpenSignUp() {
    this.showLogin = false;
  }
  login(data: signUp): void {
    this.seller.userlogin(data);
    this.seller.isLoginError.subscribe((isError) => {
      if (isError) {
        this.authError = "Please check your email and password";
      }
    });
  }
}
