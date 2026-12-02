import { calculateLineTotal } from './pricing.js';
import type { CartItem, Product } from './types.js';

export class Cart {
  private items: CartItem[] = [];

  add(product: Product): void {
    const existing = this.items.find((item) => (item.product.id === product.id));
    console.log(existing)
    if (existing) {
      existing.quantity++;
    } else {
      this.items.push({ product, quantity: 1 });
    }
  }

  removeOne(productId: number): void {
    const existing = this.items.find((item) => item.product.id === productId);
    if (!existing) {
      return;
    }

    existing.quantity--;
    if (existing.quantity <= 0) {
      this.items = this.items.filter((item) => item !== existing);
    }
  }

  getItems(): readonly CartItem[] {
    return this.items;
  }

  /** Total in cents (including promotions) */
  getTotal(): number {
    return this.items.reduce((sum, item) => sum + calculateLineTotal(item.product.price, item.quantity), 0);
  }

  clear(): void {
    this.items = [];
  }
}
