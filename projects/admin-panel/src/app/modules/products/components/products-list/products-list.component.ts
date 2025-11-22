import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { getAllProductsRequest, productAddedRequest } from '../../store/products-actions';
import { getAllProductsLoadingSelector, getAllProductsSelector, } from '../../store/products.selectors';

@Component({
  selector: 'nfw-products-list',
  templateUrl: './products-list.component.html',
  styleUrls: ['./products-list.component.scss']
})
export class ProductsListComponent {
  public allFoods =  this.store.select(getAllProductsSelector);
  public foodsLoading = this.store.select(getAllProductsLoadingSelector);
  public visible = false;
  constructor(private store: Store) {
    this.store.dispatch(getAllProductsRequest())
  }

  openAddProductDialog() {
    this.visible = true;
  }

  productAdded(product: any) {
  this.store.dispatch(productAddedRequest({product: product}));
    this.visible = false
  }
}
