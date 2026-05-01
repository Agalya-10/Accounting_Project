import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DashboardComponent } from './Component/dashboard/dashboard.component';
import { ReportComponent } from './Component/report/report.component';
import { ExpensesComponent } from './Component/expenses/expenses.component';
import { PurchasesComponent } from './Component/purchases/purchases.component';
import { InvoiceComponent } from './Component/invoice/invoice.component';
import { ItemsComponent } from './Component/items/items.component';
import { CustomersComponent } from './Component/customers/customers.component';
import { VendorsComponent } from './Component/vendors/vendors.component';
import { SidebarComponent } from './Component/sidebar/sidebar.component';
import { HeaderComponent } from './Component/header/header.component';
// import { SigninComponent } from './HomePage/signin/signin.component';
// import { SignupComponent } from './HomePage/signup/signup.component';
// import { ForgetpasswordComponent } from './HomePage/forgetpassword/forgetpassword.component';

@NgModule({
  declarations: [
    AppComponent,
    DashboardComponent,
    ReportComponent,
    ExpensesComponent,
    PurchasesComponent,
    InvoiceComponent,
    ItemsComponent,
    CustomersComponent,
    VendorsComponent,
    SidebarComponent,
    HeaderComponent,
 
  ],
  imports: [
    BrowserModule,
    AppRoutingModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
