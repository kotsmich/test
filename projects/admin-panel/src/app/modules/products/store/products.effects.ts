import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import {delay, map, tap } from 'rxjs/operators';
import { ProductsService } from '../services/products.service';
import * as ProductsActions from './products-actions'
@Injectable()
export class ProductsEffects {

  constructor(private actions$: Actions, private productsService: ProductsService) {}
  
  getProductsEffect$ = createEffect(() =>
    this.actions$.pipe(
        ofType(ProductsActions.getAllProductsRequest),
        delay(1000),
        map((action) => ProductsActions.getAllProductsSuccess({list: this.productsService.getProducts()})
        )
    ),);

    productAddedRequestEffect$ = createEffect(() =>
    this.actions$.pipe(
        ofType(ProductsActions.productAddedRequest),
        map((product) => ProductsActions.productAddedSuccess({product: product}) )
    ),);
}

