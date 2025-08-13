import { Component, inject } from '@angular/core';
import { CartService } from '../../core/cart.service';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent {

  cart = inject(CartService);

  remove(id: string) {
    const item = this.cart.items().find(item => item.product.id === id);
    if (item) {
      this.cart.remove(item.product);
    }
}
}
