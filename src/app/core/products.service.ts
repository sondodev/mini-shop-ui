import { inject, Injectable, signal } from "@angular/core";
import { Product } from "./models";
import { HttpClient } from "@angular/common/http";
import { firstValueFrom } from "rxjs";
import { environment } from "../../environments/environment";

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
    products = signal<Product[]>([]);
    loading = signal(false);

    http = inject(HttpClient);

    async load() {
        this.loading.set(true);
        try {
            const response = await firstValueFrom(this.http.get<Product[]>(`${environment.apiUrl}/api/products`));
            this.products.set(response ?? []);
        } finally {
            this.loading.set(false);
        }
    }

    create(product: { name: string; price: number; stock: number }) {
        return firstValueFrom(this.http.post<Product>(`${environment.apiUrl}/api/products`, product));
    }
}