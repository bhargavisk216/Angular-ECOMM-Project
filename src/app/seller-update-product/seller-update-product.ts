import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { product } from '../data-type';
import { Product } from '../services/product';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-seller-update-product',
  imports: [FormsModule],
  templateUrl: './seller-update-product.html',
  styleUrl: './seller-update-product.css',
})
export class SellerUpdateProduct {
  productData: undefined | product;
  updateMessage: undefined | string;

  constructor(private product: Product, private route: ActivatedRoute) { }

  ngOnInit(): void {
    let ProductId = this.route.snapshot.paramMap.get('id');
    console.warn("ProductId:", ProductId);
    ProductId && this.product.getProduct(ProductId).subscribe((data) => {
      console.warn(data);
      this.productData = data;
    })
  }

  submit(data: product, formRef: any) {

    if (this.productData) {
      data.id = this.productData?.id
    }
    this.product.updateProduct(data).subscribe((result) => {
      if (result) {
        this.updateMessage = "Product Updated Successfully"
      }
      else {
        console.warn("Error for updating");
        this.updateMessage = undefined
      }
    })
    setTimeout(() => {
      this.updateMessage = undefined;
      formRef.resetForm();
    }, 3000);
  }

}
