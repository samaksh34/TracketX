import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, DollarSign, FileText, CreditCard, Tag, Save, PlusCircle } from 'lucide-react';
import { useExpense } from '../context/ExpenseContext';
import { Input } from '../components/UI/Input';
import { Button } from '../components/UI/Button';
import { Select } from '../components/UI/Select';
import { Card } from '../components/UI/Card';
import { categories, paymentMethods } from '../utils/mockData';

export const AddExpense = () => {
    const navigate = useNavigate();
    const { addExpense } = useExpense();
    const [loading, setLoading] = useState(false);

    const [formData, setFormData] = useState({
        title: '',
        amount: '',
        category: 'Food',
        date: new Date().toISOString().split('T')[0],
        description: '',
        paymentMethod: 'Cash',
    });

    const [errors, setErrors] = useState({});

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

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = validate();
        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setLoading(true);
        try {
            await addExpense({ ...formData, amount: parseFloat(formData.amount) });
            navigate('/expenses');
        } catch (error) {
            setErrors({ general: error.message || 'Failed to add expense' });
        } finally {
            setLoading(false);
        }
    };

    const categoryOptions = categories.map(cat => ({ value: cat, label: cat }));
    const paymentOptions = paymentMethods.map(method => ({ value: method, label: method }));

    return (
        <div className="p-6 lg:p-10 max-w-3xl mx-auto animate-fade-in">
            <div className="mb-8">
                <Button
                    variant="ghost"
                    onClick={() => navigate(-1)}
                    className="mb-6 pl-0 hover:bg-transparent hover:text-indigo-600 dark:hover:text-indigo-400"
                    icon={ArrowLeft}
                >
                    Back
                </Button>
                <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-gradient-to-br from-indigo-100 to-purple-100 dark:from-indigo-950/30 dark:to-purple-950/30 rounded-xl border border-indigo-200 dark:border-indigo-900/50">
                        <PlusCircle className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                    </div>
                    <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wide">New Transaction</span>
                </div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-slate-50 tracking-tight mb-1.5">Add New Expense</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Track a new transaction and manage your finances</p>
            </div>

            <Card className="shadow-soft border-slate-200/60 dark:border-slate-800/60">
                <form onSubmit={handleSubmit} className="space-y-6">
                    {errors.general && (
                        <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 text-rose-600 dark:text-rose-400 text-sm text-center">
                            {errors.general}
                        </div>
                    )}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-6">
                            <Input
                                label="Title"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                placeholder="e.g., Weekly Groceries"
                                error={errors.title}
                                icon={FileText}
                                required
                                autoFocus
                            />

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

                        <div className="space-y-6">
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

                            <div>
                                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                                    Description
                                </label>
                                <textarea
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="Add any additional notes..."
                                    rows="4"
                                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800/60 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 hover:border-indigo-200/60 dark:hover:border-indigo-800/60 transition-all resize-none"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="pt-6 border-t border-slate-200/60 dark:border-slate-800/60 flex justify-end gap-3">
                        <Button
                            variant="secondary"
                            onClick={() => navigate(-1)}
                        >
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            variant="primary"
                            loading={loading}
                            icon={Save}
                        >
                            Save Transaction
                        </Button>
                    </div>
                </form>
            </Card>
        </div>
    );
};
