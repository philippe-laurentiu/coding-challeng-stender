import type { ApiError, CartItem, Order, Product } from './types.js';

export async function fetchProducts(query = ''): Promise<Product[]> {
  const response = await fetch(`/api/products.php?q=${encodeURIComponent(query)}`);
  if (!response.ok) {
    throw new Error('Could not load products.');
  }
  return (await response.json()) as Product[];
}

export async function placeOrder(items: readonly CartItem[]): Promise<Order> {
  const response = await fetch('/api/orders.php', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      items: items.map((item) => ({ productId: item.product.id, quantity: item.quantity })),
    }),
  });

  const data: unknown = await response.json();
  if (!response.ok) {
    throw new Error((data as ApiError).error ?? 'Unknown error.');
  }
  return data as Order;
}
