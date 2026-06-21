/**
 * Format a number as currency
 * @param {number} amount - The amount to format
 * @param {string} currency - Currency code (default: USD)
 * @param {string} locale - Locale for formatting (default: en-US)
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (amount, currency = 'INR', locale = 'en-IN') => {
    return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: currency,
    }).format(amount);
};

/**
 * Format amount with custom symbol
 * @param {number} amount - The amount to format
 * @param {string} symbol - Currency symbol (default: ₹)
 * @returns {string} Formatted string with symbol
 */
export const formatAmount = (amount, symbol = '₹') => {
    return `${symbol}${amount.toFixed(2)}`;
};
