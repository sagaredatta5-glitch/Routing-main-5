import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HomeDashbordComponent } from './component/home-dashbord/home-dashbord.component';
import { UserDashbordComponent } from './component/user-dashbord/user-dashbord.component';
import { ProductDashbordComponent } from './component/product-dashbord/product-dashbord.component';
import { FairsDashbordComponent } from './component/fairs-dashbord/fairs-dashbord.component';
import { NavbarComponent } from './component/navbar/navbar.component';
import { Approutingmodule } from './app-routing.module';
import { ProductFormComponent } from './component/product-dashbord/product-form/product-form.component';
import { ProductComponent } from './component/product-dashbord/product/product.component';
import { ReactiveFormsModule } from '@angular/forms';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import { GetconfirmationComponent } from './component/getconfirmation/getconfirmation.component';
import {MatDialogModule} from '@angular/material/dialog';
import { UserFormComponent } from './component/user-dashbord/user-form/user-form.component';
import { UserComponent } from './component/user-dashbord/user/user.component';
import {MatCardModule} from '@angular/material/card';
import { MatButtonModule } from "@angular/material/button";
import {MatChipsModule} from '@angular/material/chips';
import { FairsCardComponent } from './component/fairs-dashbord/fairs-card/fairs-card.component';
import { FairsDeatilesComponent } from './component/fairs-dashbord/fairs-deatiles/fairs-deatiles.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeDashbordComponent,
    UserDashbordComponent,
    ProductDashbordComponent,
    FairsDashbordComponent,
    NavbarComponent,
    ProductFormComponent,
    ProductComponent,
    GetconfirmationComponent,
    UserFormComponent,
    UserComponent,
    FairsCardComponent,
    FairsDeatilesComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    Approutingmodule,
    ReactiveFormsModule,
    MatSnackBarModule,
    MatDialogModule,
    MatCardModule,
    MatButtonModule,
    MatChipsModule,
    ReactiveFormsModule
],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
