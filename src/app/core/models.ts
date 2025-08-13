export interface Product {
  id: string;
  name: string;
  price: number;
  stock: number;
  isActive: boolean;
}

export interface LoginResponse {
  token: string;
  roles: string[];
}

export interface OrderItemRequest {
    productId: string;
    quantity: number;
}

export interface CartItem {
    product: Product;
    quantity: number;
}