import { Component, inject, signal } from '@angular/core';
import { CartService } from '../../core/cart.service';
import { OrdersService } from '../../core/orders.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-checkout',
  imports: [],
  templateUrl: './checkout.component.html',
  styleUrl: './checkout.component.scss'
})
export class CheckoutComponent {
  msg = signal('');
  busy = signal(false);
  cart = inject(CartService);
  osv = inject(OrdersService);
  router = inject(Router);
  isError = signal(false);

  async placeOrder() {
    const items = this.cart.items().map(item => ({ productId: item.product.id, quantity: item.quantity }));
    if (items.length === 0) {
      this.msg.set('Your cart is empty.');
      return;
    }
    this.busy.set(true);
    try {
      const result = await this.osv.create(items);
      this.cart.clear();
      this.msg.set(`Order ${result.orderId} placed successfully!`);
    } catch {
      this.isError.set(true);
      this.msg.set('Failed to place order. Please try again later.');
    } finally {
      this.busy.set(false);
      this.isError.set(false);
    }
  }
}
