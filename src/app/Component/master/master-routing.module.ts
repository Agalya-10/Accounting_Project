import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MasterComponent } from './master.component';
import { SigninComponent } from '../signin/signin.component';
import { SignupComponent } from '../signup/signup.component';
import { DashboardComponent } from '../dashboard/dashboard.component';
import { ForgetpasswordComponent } from '../forgetpassword/forgetpassword.component';
import { ReportComponent } from '../report/report.component';
import { ExpensesComponent } from '../expenses/expenses.component';
import { PurchasesComponent } from '../purchases/purchases.component';
import { InvoiceComponent } from '../invoice/invoice.component';
import { ItemsComponent } from '../items/items.component';
import { CustomersComponent } from '../customers/customers.component';
import { VendorsComponent } from '../vendors/vendors.component';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { HeaderComponent } from '../header/header.component';

const routes: Routes = [

  { path: '', redirectTo: 'login', pathMatch: 'full' },

  { path: 'login', component: SigninComponent },

  // master layout
  {
    path: '',
    component: MasterComponent,
    children: [
      { path: 'signup', component: SignupComponent },
      { path: 'sidebar', component: SidebarComponent },
      { path: 'header', component: HeaderComponent },
      { path: 'forgetpassword', component: ForgetpasswordComponent },
      { path: 'dashboard', component: DashboardComponent },
      { path: 'report', component: ReportComponent },
      { path: 'expenses', component: ExpensesComponent },
      { path: 'purchases', component: PurchasesComponent },
      { path: 'invoice', component: InvoiceComponent },
      { path: 'items', component: ItemsComponent },
      { path: 'customers', component: CustomersComponent },
      { path: 'vendors', component: VendorsComponent },


    ]
  }

];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class MasterRoutingModule { }
