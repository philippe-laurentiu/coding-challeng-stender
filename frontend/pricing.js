// Pricing rules (intentionally plain JavaScript)

/** Promotion "3 for 2": for every 3 items of the same product, 1 is free. */
export const PROMO_GROUP_SIZE = 3;

/**
 * Calculates the price of one cart line including the "3 for 2" promotion.
 *
 * Examples (price 180 cents):
 *   1 item  -> 180
 *   2 items -> 360
 *   3 items -> 360  (1 free)
 *   5 items -> 720  (1 free)
 *   6 items -> 720  (2 free)
 *
 * @param {number} price    price of a single item in cents
 * @param {number} quantity number of items
 * @returns {number} line total in cents
 */
export function calculateLineTotal(price, quantity) {
  const freeItems = Math.round(quantity / PROMO_GROUP_SIZE);

  return (quantity - freeItems) * price;
}
