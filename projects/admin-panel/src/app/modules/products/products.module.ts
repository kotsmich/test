import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductsListComponent } from './components/products-list/products-list.component';
import { FoodsRoutingModule } from './products-routing.module';
import { ProductItemComponent } from './components/product-item/product-item.component';
import { PrimengModule } from '../primeng/primeng.module';
import { AddProductFormComponent } from './components/add-product-form/add-product-form.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { BrowserModule } from '@angular/platform-browser';



@NgModule({
  declarations: [
    ProductsListComponent,
    ProductItemComponent,
    AddProductFormComponent
  ],
  imports: [
    CommonModule,
    FoodsRoutingModule,
    PrimengModule,
    FormsModule,
    ReactiveFormsModule,
    // BrowserModule,
  ]
})
export class FoodsModule { }
