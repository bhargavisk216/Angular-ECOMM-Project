import { Component } from '@angular/core';
import { Product } from '../services/product';
import { product } from '../data-type';

import { faTrash ,faEdit} from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-seller-home',
  imports: [FontAwesomeModule, RouterModule],
  templateUrl: './seller-home.html',
  styleUrl: './seller-home.css',
})
export class SellerHome {
  constructor(private product: Product) { }
  productList: undefined | product[];
  productMessage: undefined | string;
  icon = faTrash;
  iconEdit=faEdit;
  ngOnInit(): void {
    this.list();
  }
  deleteProduct(id: string) {
    this.product.deleteProduct(id).subscribe((result) => {
      if (result) {
        this.productMessage = "Deleted the Product"
        this.list();
      }
    });
    setTimeout(() => {
      this.productMessage = undefined;
    }, 3000)
  }
  list() {
    this.product.productList().subscribe((result) => {
      console.warn(result);
      if (result) {
        this.productList = result;
      }
    })
  }
}
