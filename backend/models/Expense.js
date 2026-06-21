import { getDb, saveDb } from './db.js';

export const Expense = {
    async findByUserId(userId) {
        const db = await getDb();
        return db.expenses.filter(e => e.userId === userId);
    },

    async create(userId, { title, amount, category, date, description, paymentMethod }) {
        const db = await getDb();
        
        const newExpense = {
            id: Date.now().toString(),
            userId,
            title,
            amount: parseFloat(amount),
            category,
            date,
            description: description || '',
            paymentMethod: paymentMethod || 'Cash'
        };

        db.expenses.unshift(newExpense); // Put newest first
        saveDb(db);
        
        return newExpense;
    },

    async update(userId, id, { title, amount, category, date, description, paymentMethod }) {
        const db = await getDb();
        const index = db.expenses.findIndex(e => e.id === id && e.userId === userId);
        
        if (index === -1) return null;

        db.expenses[index] = {
            ...db.expenses[index],
            title,
            amount: parseFloat(amount),
            category,
            date,
            description: description || '',
            paymentMethod: paymentMethod || 'Cash'
        };

        saveDb(db);
        return db.expenses[index];
    },

    async delete(userId, id) {
        const db = await getDb();
        const initialLength = db.expenses.length;
        
        db.expenses = db.expenses.filter(e => !(e.id === id && e.userId === userId));
        
        if (db.expenses.length === initialLength) return false;
        
        saveDb(db);
        return true;
    }
};
