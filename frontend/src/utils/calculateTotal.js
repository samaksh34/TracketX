/**
 * Calculate total of all expenses
 * @param {Array} expenses - Array of expense objects
 * @returns {number} Total amount
 */
export const calculateTotal = (expenses) => {
    return expenses.reduce((total, expense) => total + expense.amount, 0);
};

/**
 * Calculate total by category
 * @param {Array} expenses - Array of expense objects
 * @returns {Object} Object with category totals
 */
export const calculateTotalByCategory = (expenses) => {
    return expenses.reduce((acc, expense) => {
        const category = expense.category;
        acc[category] = (acc[category] || 0) + expense.amount;
        return acc;
    }, {});
};

/**
 * Calculate total for current month
 * @param {Array} expenses - Array of expense objects
 * @returns {number} Total for current month
 */
export const calculateMonthlyTotal = (expenses) => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    return expenses
        .filter((expense) => {
            const expenseDate = new Date(expense.date);
            return (
                expenseDate.getMonth() === currentMonth &&
                expenseDate.getFullYear() === currentYear
            );
        })
        .reduce((total, expense) => total + expense.amount, 0);
};

/**
 * Get expense statistics
 * @param {Array} expenses - Array of expense objects
 * @returns {Object} Statistics object
 */
export const getExpenseStats = (expenses) => {
    if (expenses.length === 0) {
        return {
            total: 0,
            average: 0,
            highest: 0,
            lowest: 0,
            count: 0,
        };
    }

    const amounts = expenses.map((e) => e.amount);
    const total = calculateTotal(expenses);

    return {
        total,
        average: total / expenses.length,
        highest: Math.max(...amounts),
        lowest: Math.min(...amounts),
        count: expenses.length,
    };
};

/**
 * Filter expenses by date range
 * @param {Array} expenses - Array of expense objects
 * @param {string} startDate - Start date (YYYY-MM-DD)
 * @param {string} endDate - End date (YYYY-MM-DD)
 * @returns {Array} Filtered expenses
 */
export const filterByDateRange = (expenses, startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);

    return expenses.filter((expense) => {
        const expenseDate = new Date(expense.date);
        return expenseDate >= start && expenseDate <= end;
    });
};
