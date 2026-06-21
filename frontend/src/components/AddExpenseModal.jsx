import { useState, useEffect } from 'react';
import { X, Calendar, DollarSign, FileText, CreditCard, Tag } from 'lucide-react';
import { Input } from './UI/Input';
import { Button } from './UI/Button';
import { Select } from './UI/Select';
import { categories, paymentMethods } from '../utils/mockData';

export const AddExpenseModal = ({ isOpen, onClose, onSave, expense = null }) => {
    const [formData, setFormData] = useState({
        title: '',
        amount: '',
        category: 'Food',
        date: new Date().toISOString().split('T')[0],
        description: '',
        paymentMethod: 'Cash',
    });

    const [errors, setErrors] = useState({});
    const [isClosing, setIsClosing] = useState(false);

    useEffect(() => {
        if (expense) {
            setFormData(expense);
        } else {
            setFormData({
                title: '',
                amount: '',
                category: 'Food',
                date: new Date().toISOString().split('T')[0],
                description: '',
                paymentMethod: 'Cash',
            });
        }
    }, [expense, isOpen]);

    const handleClose = () => {
        setIsClosing(true);
        setTimeout(() => {
            setIsClosing(false);
            onClose();
        }, 300);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: '' }));
        }
    };

    const handleSelectChange = (name, value) => {
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.title.trim()) newErrors.title = 'Title is required';
        if (!formData.amount || formData.amount <= 0) newErrors.amount = 'Valid amount is required';
        if (!formData.date) newErrors.date = 'Date is required';
        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const newErrors = validate();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }
        onSave({ ...formData, amount: parseFloat(formData.amount) });
        handleClose();
    };

    if (!isOpen && !isClosing) return null;

    const categoryOptions = categories.map(cat => ({ value: cat, label: cat }));
    const paymentOptions = paymentMethods.map(method => ({ value: method, label: method }));

    return (
        <div className={`fixed inset-0 z-50 flex items-center justify-center p-4 ${isClosing ? 'animate-fade-out' : 'animate-fade-in'}`}>
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
                onClick={handleClose}
            />

            {/* Modal Content */}
            <div
                className={`
          relative w-full max-w-lg bg-slate-50 dark:bg-slate-900 rounded-3xl shadow-2xl 
          border border-slate-200 dark:border-slate-800 overflow-hidden
          ${isClosing ? 'animate-scale-out' : 'animate-scale-in'}
        `}
            >
                {/* Header */}
                <div className="px-8 py-6 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-800/50">
                    <div>
                        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                            {expense ? 'Edit Expense' : 'New Expense'}
                        </h2>
                        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                            {expense ? 'Update transaction details' : 'Add a new transaction to track'}
                        </p>
                    </div>
                    <button
                        onClick={handleClose}
                        className="p-2 rounded-full hover:bg-indigo-50 dark:hover:bg-slate-800 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all duration-200"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="p-8 space-y-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
                    <Input
                        label="Title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="e.g., Grocery Shopping"
                        error={errors.title}
                        icon={FileText}
                        required
                        autoFocus
                    />

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Input
                            label="Amount"
                            name="amount"
                            type="number"
                            step="0.01"
                            value={formData.amount}
                            onChange={handleChange}
                            placeholder="0.00"
                            error={errors.amount}
                            icon={DollarSign}
                            required
                        />

                        <Input
                            label="Date"
                            name="date"
                            type="date"
                            value={formData.date}
                            onChange={handleChange}
                            error={errors.date}
                            icon={Calendar}
                            required
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Select
                            label="Category"
                            options={categoryOptions}
                            value={formData.category}
                            onChange={(val) => handleSelectChange('category', val)}
                            icon={Tag}
                            required
                        />

                        <Select
                            label="Payment Method"
                            options={paymentOptions}
                            value={formData.paymentMethod}
                            onChange={(val) => handleSelectChange('paymentMethod', val)}
                            icon={CreditCard}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2 ml-1">
                            Description
                        </label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Add any additional notes..."
                            rows="3"
                            className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800/50 border-2 border-slate-200/60 dark:border-slate-700/60 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-500 hover:border-indigo-200/60 dark:hover:border-indigo-800/60 transition-all resize-none"
                        />
                    </div>
                </form>

                {/* Footer */}
                <div className="px-8 py-6 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-100 dark:border-slate-800 flex gap-4">
                    <Button
                        variant="secondary"
                        onClick={handleClose}
                        className="flex-1"
                    >
                        Cancel
                    </Button>
                    <Button
                        type="submit"
                        variant="primary"
                        onClick={handleSubmit}
                        className="flex-1 shadow-lg shadow-indigo-500/20"
                    >
                        {expense ? 'Save Changes' : 'Add Transaction'}
                    </Button>
                </div>
            </div>
        </div>
    );
};
