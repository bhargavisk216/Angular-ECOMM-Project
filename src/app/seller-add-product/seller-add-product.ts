import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Product } from '../services/product';
import { product } from '../data-type';

@Component({
  selector: 'app-seller-add-product',
  imports: [FormsModule],
  templateUrl: './seller-add-product.html',
  styleUrl: './seller-add-product.css',
})
export class SellerAddProduct {

  constructor(private product: Product) { }

  addMessage: string | undefined

  ngOnInit(): void {
  }
  submit(data: product, formRef: any) {
    console.warn(data);
    this.product.addProduct(data).subscribe((result) => {
      if (result) {
        this.addMessage = "Product Added Sucessfully";
      }
    })
    setTimeout(() => {
      this.addMessage = undefined;
      formRef.resetForm();
    }, 3000)
  }
  
}

