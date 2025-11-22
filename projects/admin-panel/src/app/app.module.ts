import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AuthModule } from '@auth0/auth0-angular';
import { AppRoutingModule } from './app-routing.module';

import { AppComponent } from './app.component';
import { SidenavComponent } from './components/sidenav/sidenav.component';
import { StoreModule } from '@ngrx/store';
import { EffectsModule } from '@ngrx/effects';
import { productsReducer } from './modules/products/store/products.reducer';
import { ProductsEffects } from './modules/products/store/products.effects';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { PrimengModule } from './modules/primeng/primeng.module';
import { CoreModule } from './core/core.module';
@NgModule({
  declarations: [
    AppComponent, 
  ],
  imports: [
    CoreModule,
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    PrimengModule,
    AuthModule.forRoot({
      domain: 'dev-jwrdh4154a3wjbkx.us.auth0.com',
      clientId: 'ZE8SacGxL434UZbFu20vUid7l4TERph5',
      authorizationParams: {
        redirect_uri: window.location.origin
      }
    }),
    StoreModule.forRoot({ products: productsReducer }),
    EffectsModule.forRoot(ProductsEffects),
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
