import { Action, createReducer, on } from '@ngrx/store';
import * as ProductsPageActions from './products-actions';

export interface FoodsState {
    productsList: any[];
    loading: boolean;
    productAddedLoading: boolean
}

export const initialState: FoodsState = {
  productsList: [],
    loading: true, //
    productAddedLoading: false
  };

  export const productsReducer = createReducer(
    initialState,
    on(ProductsPageActions.getAllProductsRequest, state => ({
       ...state, 
       loading: true, 
    })),
    on(ProductsPageActions.getAllProductsSuccess, (state, { list }) => ({
       ...state, 
       loading: false, 
       productsList: list 
    })),

    on(ProductsPageActions.productAddedRequest, (state) => ({
      ...state,
      productAddedLoading: true
    })),
    on(ProductsPageActions.productAddedSuccess, (state, { product }) => ({
      ...state,
      productAddedLoading: false,
      productsList: [...state.productsList, product]
    }))
  );