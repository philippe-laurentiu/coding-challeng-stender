import { fetchProducts, placeOrder } from './api.js';
import { Cart } from './cart.js';
import { formatDate, formatPrice } from './format.js';
import { calculateLineTotal } from './pricing.js';
import { sortProducts } from './sort.js';
import type { Product } from './types.js';

function byId<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) {
    throw new Error(`Element #${id} not found`);
  }
  return element as T;
}

const searchInput = byId<HTMLInputElement>('search');
const sortSelect = byId<HTMLSelectElement>('sort');
const productList = byId<HTMLUListElement>('product-list');
const cartList = byId<HTMLUListElement>('cart-list');
const cartTotal = byId<HTMLElement>('cart-total');
const orderButton = byId<HTMLButtonElement>('order-button');
const message = byId<HTMLElement>('message');

const cart = new Cart();
let products: Product[] = [];

function showMessage(text: string, type: 'success' | 'error'): void {
  message.textContent = text;
  message.className = `message ${type}`;
}

function renderProducts(): void {
  productList.innerHTML = '';

  if (products.length === 0) {
    productList.innerHTML = '<li class="empty">No products found.</li>';
    return;
  }

  for (const product of sortProducts(products, sortSelect.value)) {
    const li = document.createElement('li');
    li.innerHTML = `
      <span class="name"></span>
      <span class="price">${formatPrice(product.price)}</span>
      <button type="button" data-id="${product.id}">Add to cart</button>
    `;
    li.querySelector('.name')!.textContent = product.name;
    productList.appendChild(li);
  }
}

function renderCart(): void {
  cartList.innerHTML = '';

  const items = cart.getItems();
  if (items.length === 0) {
    cartList.innerHTML = '<li class="empty">Your cart is empty.</li>';
  }

  for (const item of items) {
    const li = document.createElement('li');
    li.innerHTML = `
      <span class="name"></span>
      <span class="qty">× ${item.quantity}</span>
      <span class="price">${formatPrice(calculateLineTotal(item.product.price, item.quantity))}</span>
      <button type="button" class="secondary" data-id="${item.product.id}" title="Remove one">−</button>
    `;
    li.querySelector('.name')!.textContent = item.product.name;
    cartList.appendChild(li);
  }

  cartTotal.textContent = formatPrice(cart.getTotal());
}

async function loadProducts(query = ''): Promise<void> {
  try {
    products = await fetchProducts(query);
    renderProducts();
  } catch (error) {
    showMessage((error as Error).message, 'error');
  }
}

productList.addEventListener('click', (event) => {
  const button = (event.target as HTMLElement).closest('button');
  if (!button) return;

  const product = products.find((p) => p.id === Number(button.dataset.id));
  if (product) {
    cart.add(product);
    renderCart();
  }
});

cartList.addEventListener('click', (event) => {
  const button = (event.target as HTMLElement).closest('button');
  if (!button) return;

  cart.removeOne(Number(button.dataset.id));
  renderCart();
});

sortSelect.addEventListener('change', renderProducts);

let searchTimeout: number | undefined;
searchInput.addEventListener('input', () => {
  window.clearTimeout(searchTimeout);
  searchTimeout = window.setTimeout(() => loadProducts(searchInput.value), 200);
});

orderButton.addEventListener('click', async () => {
  orderButton.disabled = true;
  try {
    const order = await placeOrder(cart.getItems());
    showMessage(
      `Order #${order.id} (${formatPrice(order.total)}) has been received. ` +
        `Pick-up on ${formatDate(new Date(order.pickupDate))}.`,
      'success',
    );
    cart.clear();
    renderCart();
  } catch (error) {
    showMessage((error as Error).message, 'error');
  } finally {
    orderButton.disabled = false;
  }
});

loadProducts();
renderCart();
