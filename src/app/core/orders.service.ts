import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { OrderItemRequest } from "./models";
import { firstValueFrom } from "rxjs";
import { environment } from "../../environments/environment";

@Injectable({ providedIn: 'root' })
export class OrdersService {
    http = inject(HttpClient);

    create(items: OrderItemRequest[]){
        return firstValueFrom(this.http.post<{ orderId: string }>(`${environment.apiUrl}/api/orders/create`, { customerId: '', items }));
    }
}