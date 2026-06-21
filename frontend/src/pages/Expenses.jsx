import { useContext, useState } from 'react';
import { Search, Filter, Plus, SlidersHorizontal, Calendar, Receipt } from 'lucide-react';
import { ExpenseContext } from '../context/ExpenseContext';
import { ExpenseCard } from '../components/ExpenseCard';
import { AddExpenseModal } from '../components/AddExpenseModal';
import { EmptyState } from '../components/EmptyState';
import { Button } from '../components/UI/Button';
import { Input } from '../components/UI/Input';
import { Select } from '../components/UI/Select';
import { Card } from '../components/UI/Card';
import { categories } from '../utils/mockData';
import { ExpensesHeaderIllustration } from '../components/Illustrations/FinanceIllustrations';
import { FinanceBackgroundPattern } from '../components/Illustrations/FinanceCarousel';

export const Expenses = () => {
    const { expenses, addExpense, updateExpense, deleteExpense, searchExpenses } = useContext(ExpenseContext);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingExpense, setEditingExpense] = useState(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [showFilters, setShowFilters] = useState(false);
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [sortBy, setSortBy] = useState('newest');

    const handleSaveExpense = (expenseData) => {
        if (editingExpense) {
            updateExpense(editingExpense.id, expenseData);
        } else {
            addExpense(expenseData);
        }
        setEditingExpense(null);
    };

    const handleEditExpense = (expense) => {
        setEditingExpense(expense);
        setIsModalOpen(true);
    };

    const handleDeleteExpense = (id) => {
        if (window.confirm('Are you sure you want to delete this expense?')) {
            deleteExpense(id);
        }
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setEditingExpense(null);
    };

    // Filter expenses
    let filteredExpenses = expenses;
    if (searchQuery) {
        filteredExpenses = searchExpenses(searchQuery);
    }
    if (selectedCategory !== 'All') {
        filteredExpenses = filteredExpenses.filter((e) => e.category === selectedCategory);
    }
    if (startDate) {
        filteredExpenses = filteredExpenses.filter((e) => new Date(e.date) >= new Date(startDate));
    }
    if (endDate) {
        filteredExpenses = filteredExpenses.filter((e) => new Date(e.date) <= new Date(endDate));
    }

    // Sort expenses
    filteredExpenses = [...filteredExpenses].sort((a, b) => {
        if (sortBy === 'newest') {
            return new Date(b.date) - new Date(a.date);
        } else if (sortBy === 'oldest') {
            return new Date(a.date) - new Date(b.date);
        } else if (sortBy === 'highest') {
            return b.amount - a.amount;
        } else if (sortBy === 'lowest') {
            return a.amount - b.amount;
        }
        return 0;
    });

    const categoryOptions = [
        { value: 'All', label: 'All Categories' },
        ...categories.map(cat => ({ value: cat, label: cat }))
    ];

    return (
        <div className="p-6 lg:p-10 space-y-8 max-w-7xl mx-auto animate-fade-in">
            {/* Header with Visual Element */}
            <Card className="relative overflow-hidden border-0 p-0 bg-gradient-to-br from-slate-100 to-indigo-100/40 dark:from-slate-900/50 dark:to-indigo-950/20">
                <FinanceBackgroundPattern />
                <div className="absolute top-0 right-0 w-48 h-48 opacity-20">
                    <ExpensesHeaderIllustration />
                </div>
                <div className="relative z-10 p-6 md:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                    <div>
                        <div className="flex items-center gap-2 mb-3">
                            <div className="p-2 bg-indigo-100 dark:bg-indigo-950/30 rounded-lg border border-indigo-200 dark:border-indigo-900/50">
                                <Receipt className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                            </div>
                            <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wide">Transaction Management</span>
                        </div>
                        <h1 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-slate-50 tracking-tight mb-1.5">Expenses</h1>
                        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                            {filteredExpenses.length} transactions found
                        </p>
                    </div>
                    <Button
                        variant="primary"
                        onClick={() => setIsModalOpen(true)}
                        icon={Plus}
                    >
                        Add Expense
                    </Button>
                </div>
            </Card>

            {/* Filters & Search */}
            <div className="bg-slate-50 dark:bg-slate-900/50 rounded-2xl p-5 shadow-soft border border-slate-200/60 dark:border-slate-800/60">
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1">
                        <Input
                            placeholder="Search expenses..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            icon={Search}
                            className="w-full"
                        />
                    </div>
                    <div className="flex gap-3">
                        <div className="w-full md:w-64">
                            <Select
                                options={categoryOptions}
                                value={selectedCategory}
                                onChange={setSelectedCategory}
                                icon={Filter}
                            />
                        </div>
                        <Button
                            variant="outline"
                            icon={SlidersHorizontal}
                            onClick={() => setShowFilters(!showFilters)}
                            className="hidden md:flex"
                        >
                            Filters
                        </Button>
                    </div>
                </div>

                {/* Advanced Filters (Collapsible) */}
                {showFilters && (
                    <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700 grid grid-cols-1 md:grid-cols-3 gap-4 animate-fade-in-up">
                        <Input 
                            type="date" 
                            label="Start Date" 
                            icon={Calendar} 
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                        />
                        <Input 
                            type="date" 
                            label="End Date" 
                            icon={Calendar} 
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                        />
                        <Select
                            label="Sort By"
                            options={[
                                { value: 'newest', label: 'Newest First' },
                                { value: 'oldest', label: 'Oldest First' },
                                { value: 'highest', label: 'Highest Amount' },
                                { value: 'lowest', label: 'Lowest Amount' },
                            ]}
                            value={sortBy}
                            onChange={setSortBy}
                        />
                    </div>
                )}
            </div>

            {/* Expenses List */}
            <div className="space-y-3">
                {filteredExpenses.length > 0 ? (
                    <div className="grid gap-3">
                        {filteredExpenses.map((expense, index) => (
                            <div
                                key={expense.id}
                                className="animate-slide-up"
                                style={{ animationDelay: `${index * 0.05}s` }}
                            >
                                <ExpenseCard
                                    expense={expense}
                                    onEdit={handleEditExpense}
                                    onDelete={handleDeleteExpense}
                                />
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="py-12">
                        <EmptyState
                            title="No expenses found"
                            description={
                                searchQuery || selectedCategory !== 'All'
                                    ? 'Try adjusting your filters to find what you looking for.'
                                    : 'Start tracking your expenses by adding your first one.'
                            }
                            action={() => setIsModalOpen(true)}
                            actionLabel="Add Expense"
                            illustrationType="expense"
                            showIllustration={true}
                        />
                    </div>
                )}
            </div>

            {/* Add/Edit Expense Modal */}
            <AddExpenseModal
                isOpen={isModalOpen}
                onClose={handleCloseModal}
                onSave={handleSaveExpense}
                expense={editingExpense}
            />
        </div>
    );
};
