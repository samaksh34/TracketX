import express from 'express';
import { Expense } from '../models/Expense.js';
import { auth } from '../middleware/auth.js';

const router = express.Router();

// Apply auth middleware to all routes in this file
router.use(auth);

// @route   GET /api/expenses
// @desc    Get all user expenses
router.get('/', async (req, res) => {
    try {
        const expenses = await Expense.findByUserId(req.user.id);
        res.json(expenses);
    } catch (error) {
        console.error('Fetch expenses error:', error.message);
        res.status(500).json({ message: 'Server error fetching expenses' });
    }
});

// @route   POST /api/expenses
// @desc    Create a new expense
router.post('/', async (req, res) => {
    try {
        const { title, amount, category, date, description, paymentMethod } = req.body;

        if (!title || !amount || !category || !date) {
            return res.status(400).json({ message: 'Title, amount, category, and date are required' });
        }

        const newExpense = await Expense.create(req.user.id, {
            title,
            amount,
            category,
            date,
            description,
            paymentMethod
        });

        res.status(201).json(newExpense);
    } catch (error) {
        console.error('Create expense error:', error.message);
        res.status(500).json({ message: 'Server error creating expense' });
    }
});

// @route   PUT /api/expenses/:id
// @desc    Update an expense
router.put('/:id', async (req, res) => {
    try {
        const { title, amount, category, date, description, paymentMethod } = req.body;

        if (!title || !amount || !category || !date) {
            return res.status(400).json({ message: 'Title, amount, category, and date are required' });
        }

        const updatedExpense = await Expense.update(req.user.id, req.params.id, {
            title,
            amount,
            category,
            date,
            description,
            paymentMethod
        });

        if (!updatedExpense) {
            return res.status(404).json({ message: 'Expense not found or unauthorized' });
        }

        res.json(updatedExpense);
    } catch (error) {
        console.error('Update expense error:', error.message);
        res.status(500).json({ message: 'Server error updating expense' });
    }
});

// @route   DELETE /api/expenses/:id
// @desc    Delete an expense
router.delete('/:id', async (req, res) => {
    try {
        const success = await Expense.delete(req.user.id, req.params.id);
        if (!success) {
            return res.status(404).json({ message: 'Expense not found or unauthorized' });
        }

        res.json({ message: 'Expense deleted successfully' });
    } catch (error) {
        console.error('Delete expense error:', error.message);
        res.status(500).json({ message: 'Server error deleting expense' });
    }
});

export default router;
