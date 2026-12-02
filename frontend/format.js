// Formatting helpers (intentionally plain JavaScript)

/**
 * Formats a price in cents as euros, e.g. 250 -> "2.50 €".
 * @param {number} cents
 * @returns {string}
 */
export function formatPrice(cents) {
  return (cents / 100).toFixed(2) + ' €';
}

/**
 * Formats a date as DD.MM.YYYY, e.g. "05.03.2026".
 * @param {Date} date
 * @returns {string}
 */
export function formatDate(date) {
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();

  return `${day}.${month}.${year}`;
}
