export interface Product {
  id: number;
  name: string;
  /** Price in cents */
  price: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: number;
  /** Total in cents */
  total: number;
  /** ISO 8601, e.g. "2026-11-12T12:00:00+01:00" */
  pickupDate: string;
}

export interface ApiError {
  error: string;
}
