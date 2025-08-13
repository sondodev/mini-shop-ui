import { Component, inject, OnInit } from '@angular/core';
import { ProductsService } from '../../core/products.service';
import { CurrencyPipe } from '@angular/common';
import { Product } from '../../core/models';
import { AuthService } from '../../core/auth.service';
import { CartService } from '../../core/cart.service';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-products-list',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './products-list.component.html',
  styleUrl: './products-list.component.scss'
})
export class ProductsListComponent implements OnInit {

  ngOnInit(): void {
    this.psv.load();
  }

  psv = inject(ProductsService)
  cart = inject(CartService);
  auth = inject(AuthService);

  reload() {
    this.psv.load()
  }

  add(product: Product) {
    this.cart.add(product);
  }
}
