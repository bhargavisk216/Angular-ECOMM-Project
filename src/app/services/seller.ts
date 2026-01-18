import { EventEmitter, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { login, signUp } from '../data-type';
import { BehaviorSubject, Observable } from 'rxjs';
import { Router } from '@angular/router';
import { ThisReceiver } from '@angular/compiler';

@Injectable({
  providedIn: 'root',
})
export class Seller {

  isSellerLoginIn = new BehaviorSubject<boolean>(false);
  isLoginError= new EventEmitter<boolean>(false);

  constructor(private http: HttpClient, private router: Router) { }
  userSignUp(data: signUp) {
    return this.http.post('http://localhost:3000/seller', data, { observe: 'response' }).
      subscribe((result) => {
        console.warn(result);
        if (result) {
          this.isSellerLoginIn.next(true);
          localStorage.setItem('seller', JSON.stringify(result.body));
          this.router.navigate(['seller-home'])

        }
      })
  }
  reloadSeller() {
    if (localStorage.getItem('seller')) {
      this.isSellerLoginIn.next(true);
      this.router.navigate(['seller-home']);
    }
  }
  userlogin(data: login) {
    this.http.get(`http://localhost:3000/seller?email=${data.email}&password=${data.password}`,
      { observe: 'response' }).subscribe((result:any) => {
        console.warn(result);
        if(result && result.body && result.body.length===1){
          this.isLoginError.emit(false);
          localStorage.setItem('seller',JSON.stringify(result.body));
          this.router.navigate(['seller-home']);
        }else{
          console.warn("Login Failed", result.body.length);
          this.isLoginError.emit(true);
        }
      });;
  }
}

