// Sorting helpers (intentionally plain JavaScript)

/**
 * Returns a sorted copy of the product list.
 *
 * @param {import('./types').Product[]} products
 * @param {string} sortBy "name" (A–Z) or "price" (low to high)
 * @returns {import('./types').Product[]}
 */
export function sortProducts(products, sortBy) {
  if (sortBy === 'price') {
    return [...products].sort((a, b) => a.price - b.price);
  }
  return [...products].sort((a, b) => a.name.localeCompare(b.name));
}
