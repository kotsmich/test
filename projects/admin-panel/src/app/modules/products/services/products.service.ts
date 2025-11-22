import { Injectable } from '@angular/core';
import { ProductItem, ProductType } from '../interfaces/product-item.model';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {

 public products: any = [
    // {name: 'bakaliaros', type: ProductType.food , price: 2, discount: 40, id: '1' ,quantity: 1},
    // {name: 'gavros',type: ProductType.food  , price: 2, discount: 60, id: '2',quantity: 1},
    // {name: 'xlamidia',type: ProductType.food  , price: 2, discount: 50, id: '3',quantity: 1},
  ]
  constructor() { }

  getProducts() {
    return this.products
  }

  addProduct(product: any) {
 
    this.products.push(product)
  }

  
}
 