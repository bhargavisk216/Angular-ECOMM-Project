import { NgModule } from '@angular/core';
import { RouterModule,Routes } from '@angular/router';
import { Home } from './home/home';
import { SellerAuthComponent } from './seller-auth/seller-auth';
import { SellerHome } from './seller-home/seller-home';
import { AuthGuard } from './auth-guard';
import { SellerAddProduct } from './seller-add-product/seller-add-product';
import { SellerUpdateProduct } from './seller-update-product/seller-update-product';

 export const routes: Routes = [
    {
        component: Home,
        path: '',
    },{
        component:SellerAuthComponent,
        path:'seller-auth',
    },
    {
        component:SellerHome,
        path:'seller-home',
        canActivate:[AuthGuard]
    },
    {
        component:SellerAddProduct,
        path:'seller-add-product',
        canActivate:[AuthGuard]
    },{
        component:SellerUpdateProduct,
        path:'seller-update-product/:id',
        canActivate:[AuthGuard]
    }
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})

export class AppRoutingModule { }


