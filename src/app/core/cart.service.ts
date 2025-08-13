import { computed, Injectable, signal } from "@angular/core";
import { CartItem, Product } from "./models";

@Injectable({
  providedIn: 'root'})
export class CartService {
    items = signal<CartItem[]>([]);
    count = computed(() => {
        return this.items().reduce((sum, item) => sum + item.quantity, 0);
    })
    total = computed(() => {
        return this.items().reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
    })

    add(product: Product, quantity = 1) {
        this.items.update(items => {
            const idx = items.findIndex(item => item.product.id === product.id);
            if (idx > -1) {
                // Create a new array with updated quantity
                const updated = [...items];
                updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + quantity };
                return updated;
            }
            return [...items, { product, quantity }];
        });
    }

    remove(product: Product) {
        this.items.update(items => items.filter(item => item.product.id !== product.id));
    }

    clear() {
        this.items.set([]);
    }
}