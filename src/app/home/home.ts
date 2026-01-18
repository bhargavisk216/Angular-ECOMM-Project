import { Component } from '@angular/core';
import { NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';
import { Product } from '../services/product';
import { product } from '../data-type';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [NgbCarouselModule, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  popularProducts: undefined | product[];
  constructor(private product: Product) { console.warn("home1 page"); }

  ngOnInit() {
    console.warn("home2 page");
    this.product.popularProducts().subscribe((data) => {
      this.popularProducts = data;
      console.warn(this.popularProducts);
    });
  }
}
