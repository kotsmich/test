import { createFeatureSelector, createSelector } from '@ngrx/store';
import { FoodsState } from './products.reducer';
 

export const productsState = createFeatureSelector<FoodsState>('products')
 
export const getAllProductsSelector = createSelector(
  productsState,
  (state: FoodsState) => state.productsList
);

export const getAllProductsLoadingSelector = createSelector(
  productsState,
  (state: FoodsState) => state.loading
);