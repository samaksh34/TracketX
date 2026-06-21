import { createContext, useState, useEffect, useContext } from 'react';
import { apiCall } from '../utils/api';
import { AuthContext } from './AuthContext';

export const ExpenseContext = createContext(null);

export const ExpenseProvider = ({ children }) => {
    const { isAuthenticated } = useContext(AuthContext);
    const [expenses, setExpenses] = useState([]);
    const [loading, setLoading] = useState(false);

    // Fetch expenses on mount / auth change
    useEffect(() => {
        const fetchExpenses = async () => {
            if (!isAuthenticated) {
                setExpenses([]);
                return;
            }

            setLoading(true);
            try {
                const data = await apiCall('/expenses');
                setExpenses(data);
            } catch (error) {
                console.error('Failed to fetch expenses:', error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchExpenses();
    }, [isAuthenticated]);

    // Add a new expense
    const addExpense = async (expenseData) => {
        try {
            const newExpense = await apiCall('/expenses', {
                method: 'POST',
                body: expenseData
            });
            setExpenses((prev) => [newExpense, ...prev]);
            return newExpense;
        } catch (error) {
            console.error('Failed to add expense:', error.message);
            throw error;
        }
    };

    // Update an existing expense
    const updateExpense = async (id, updatedExpenseData) => {
        try {
            const updatedExpense = await apiCall(`/expenses/${id}`, {
                method: 'PUT',
                body: updatedExpenseData
            });
            setExpenses((prev) =>
                prev.map((expense) => (expense.id === id ? updatedExpense : expense))
            );
            return updatedExpense;
        } catch (error) {
            console.error('Failed to update expense:', error.message);
            throw error;
        }
    };

    // Delete an expense
    const deleteExpense = async (id) => {
        try {
            await apiCall(`/expenses/${id}`, {
                method: 'DELETE'
            });
            setExpenses((prev) => prev.filter((expense) => expense.id !== id));
        } catch (error) {
            console.error('Failed to delete expense:', error.message);
            throw error;
        }
    };

    // Get expense by ID
    const getExpenseById = (id) => {
        return expenses.find((expense) => expense.id === id);
    };

    // Filter expenses by category
    const getExpensesByCategory = (category) => {
        return expenses.filter((expense) => expense.category === category);
    };

    // Filter expenses by date range
    const getExpensesByDateRange = (startDate, endDate) => {
        return expenses.filter((expense) => {
            const expenseDate = new Date(expense.date);
            const start = new Date(startDate);
            const end = new Date(endDate);
            return expenseDate >= start && expenseDate <= end;
        });
    };

    // Search expenses
    const searchExpenses = (query) => {
        const lowerQuery = query.toLowerCase();
        return expenses.filter(
            (expense) =>
                expense.title.toLowerCase().includes(lowerQuery) ||
                expense.description.toLowerCase().includes(lowerQuery) ||
                expense.category.toLowerCase().includes(lowerQuery)
        );
    };

    const value = {
        expenses,
        loading,
        addExpense,
        updateExpense,
        deleteExpense,
        getExpenseById,
        getExpensesByCategory,
        getExpensesByDateRange,
        searchExpenses,
    };

    return (
        <ExpenseContext.Provider value={value}>{children}</ExpenseContext.Provider>
    );
};

export const useExpense = () => {
    const context = useContext(ExpenseContext);
    if (!context) {
        throw new Error('useExpense must be used within an ExpenseProvider');
    }
    return context;
};
