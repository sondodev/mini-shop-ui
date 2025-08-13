import { Routes } from '@angular/router';
import { adminGuard } from './core/role.guard';
import { authGuard } from './core/auth.guard';

export const routes: Routes = [
    { path: '', loadComponent: () => import('./products/products-list/products-list.component').then(m => m.ProductsListComponent) },
    { path: 'login', loadComponent: () => import('./auth/login/login.component').then(m => m.LoginComponent) },

    { path: 'admin/products/new', canActivate: [adminGuard], loadComponent: () => import('./admin/admin-product-form/admin-product-form.component').then(m => m.AdminProductFormComponent) },

    { path: 'cart', canActivate: [authGuard], loadComponent: () => import('./cart/cart/cart.component').then(m => m.CartComponent) },

    { path: 'checkout', canActivate: [authGuard], loadComponent: () => import('./checkout/checkout/checkout.component').then(m => m.CheckoutComponent)},

    { path: '**', redirectTo: '' }
];
