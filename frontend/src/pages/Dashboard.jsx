import { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TrendingUp, TrendingDown, DollarSign, Receipt, Plus, ArrowUpRight, ArrowDownRight, Sparkles } from 'lucide-react';
import { ExpenseContext } from '../context/ExpenseContext';
import { calculateMonthlyTotal, getExpenseStats } from '../utils/calculateTotal';
import { formatCurrency } from '../utils/formatCurrency';
import { getCurrentMonthYear } from '../utils/dateUtils';
import { ExpenseCard } from '../components/ExpenseCard';
import { AddExpenseModal } from '../components/AddExpenseModal';
import { EmptyState } from '../components/EmptyState';
import { Button } from '../components/UI/Button';
import { Card } from '../components/UI/Card';
import { Skeleton, CardSkeleton } from '../components/UI/Skeleton';
import { EnhancedDashboardHero } from '../components/Illustrations/FinanceIllustrations';
import { FinanceCarousel, FinanceBackgroundPattern, AnimatedFinanceIcons } from '../components/Illustrations/FinanceCarousel';

export const Dashboard = () => {
    const navigate = useNavigate();
    const { expenses, addExpense, updateExpense, deleteExpense, loading } = useContext(ExpenseContext);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingExpense, setEditingExpense] = useState(null);

    const stats = getExpenseStats(expenses);
    const monthlyTotal = calculateMonthlyTotal(expenses);
    const recentExpenses = expenses.slice(0, 5);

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

    if (loading) {
        return (
            <div className="p-6 space-y-6 max-w-7xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <Skeleton variant="text" width="200px" height="40px" />
                    <Skeleton variant="rect" width="140px" height="40px" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {[1, 2, 3, 4].map(i => <CardSkeleton key={i} />)}
                </div>
                <div className="mt-8">
                    <Skeleton variant="text" width="150px" height="30px" className="mb-4" />
                    <div className="space-y-4">
                        {[1, 2, 3].map(i => <Skeleton key={i} variant="rect" width="100%" height="80px" />)}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="p-6 lg:p-10 space-y-8 max-w-7xl mx-auto animate-fade-in">
            {/* Hero Banner */}
            <Card className="relative overflow-hidden border-0 p-0 bg-gradient-to-br from-indigo-100/40 via-purple-100/40 to-pink-100/40 dark:from-indigo-950/20 dark:via-purple-950/20 dark:to-pink-950/20">
                <FinanceBackgroundPattern />
                <AnimatedFinanceIcons />
                <div className="absolute inset-0 opacity-60">
                    <EnhancedDashboardHero />
                </div>
                <div className="relative z-10 p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex-1">
                        <div className="flex items-center gap-2 mb-4">
                            <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                            <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wide">Financial Overview</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-slate-50 tracking-tight mb-2">
                            Welcome to Your Dashboard
                        </h1>
                        <p className="text-base text-slate-600 dark:text-slate-400 max-w-2xl">
                            Track your expenses, analyze spending patterns, and take control of your finances with AI-powered insights.
                        </p>
                    </div>
                    <div className="flex-shrink-0">
                        <Button
                            variant="primary"
                            onClick={() => setIsModalOpen(true)}
                            icon={Plus}
                            size="lg"
                        >
                            Add Expense
                        </Button>
                    </div>
                </div>
            </Card>

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                    <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-50 tracking-tight mb-1.5">Financial Summary</h2>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{getCurrentMonthYear()}</p>
                </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card hover className="relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 rounded-full blur-2xl group-hover:from-indigo-500/10 group-hover:to-purple-500/10 transition-opacity" />
                    <div className="relative z-10">
                        <div className="flex items-center justify-between mb-5">
                            <div className="p-2.5 bg-indigo-50 dark:bg-indigo-950/30 rounded-xl border border-indigo-100 dark:border-indigo-900/50">
                                <DollarSign className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                            </div>
                            <span className="flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/30 px-2 py-1 rounded-lg border border-emerald-200 dark:border-emerald-900/50">
                                <ArrowUpRight className="w-3 h-3" /> +12%
                            </span>
                        </div>
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wide">Total Expenses</p>
                        <p className="text-2xl font-bold text-slate-900 dark:text-slate-50 tracking-tight">{formatCurrency(stats.total)}</p>
                    </div>
                </Card>

                <Card hover className="relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500/5 to-pink-500/5 rounded-full blur-2xl group-hover:from-purple-500/10 group-hover:to-pink-500/10 transition-opacity" />
                    <div className="relative z-10">
                        <div className="flex items-center justify-between mb-5">
                            <div className="p-2.5 bg-purple-50 dark:bg-purple-950/30 rounded-xl border border-purple-100 dark:border-purple-900/50">
                                <TrendingUp className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                            </div>
                            <span className="flex items-center gap-1 text-xs font-semibold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-950/30 px-2 py-1 rounded-lg border border-rose-200 dark:border-rose-900/50">
                                <ArrowDownRight className="w-3 h-3" /> -5%
                            </span>
                        </div>
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wide">This Month</p>
                        <p className="text-2xl font-bold text-slate-900 dark:text-slate-50 tracking-tight">{formatCurrency(monthlyTotal)}</p>
                    </div>
                </Card>

                <Card hover className="relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-teal-500/5 to-cyan-500/5 rounded-full blur-2xl group-hover:from-teal-500/10 group-hover:to-cyan-500/10 transition-opacity" />
                    <div className="relative z-10">
                        <div className="flex items-center justify-between mb-5">
                            <div className="p-2.5 bg-teal-50 dark:bg-teal-950/30 rounded-xl border border-teal-100 dark:border-teal-900/50">
                                <Receipt className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                            </div>
                        </div>
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wide">Average Spend</p>
                        <p className="text-2xl font-bold text-slate-900 dark:text-slate-50 tracking-tight">{formatCurrency(stats.average)}</p>
                    </div>
                </Card>

                <Card hover className="relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-pink-500/5 to-rose-500/5 rounded-full blur-2xl group-hover:from-pink-500/10 group-hover:to-rose-500/10 transition-opacity" />
                    <div className="relative z-10">
                        <div className="flex items-center justify-between mb-5">
                            <div className="p-2.5 bg-pink-50 dark:bg-pink-950/30 rounded-xl border border-pink-100 dark:border-pink-900/50">
                                <TrendingDown className="w-5 h-5 text-pink-600 dark:text-pink-400" />
                            </div>
                        </div>
                        <p className="text-xs font-medium text-slate-500 dark:text-slate-400 mb-1.5 uppercase tracking-wide">Highest Spend</p>
                        <p className="text-2xl font-bold text-slate-900 dark:text-slate-50 tracking-tight">{formatCurrency(stats.highest)}</p>
                    </div>
                </Card>
            </div>

            {/* Finance Carousel Gallery */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-xl font-bold text-slate-900 dark:text-slate-50 tracking-tight">Recent Transactions</h2>
                                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Your latest expense entries</p>
                            </div>
                            <Button variant="ghost" size="sm" onClick={() => navigate('/expenses')}>
                                View All
                            </Button>
                        </div>

                        {recentExpenses.length > 0 ? (
                            <div className="grid gap-4">
                                {recentExpenses.map((expense, index) => (
                                    <div
                                        key={expense.id}
                                        className="animate-slide-up"
                                        style={{ animationDelay: `${index * 0.1}s` }}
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
                            <EmptyState
                                title="No expenses yet"
                                description="Start tracking your expenses by adding your first one."
                                action={() => setIsModalOpen(true)}
                                actionLabel="Add Expense"
                            />
                        )}
                    </div>
                </div>
                
                {/* Finance Carousel */}
                <div className="hidden lg:block">
                    <div className="mb-2">
                        <h3 className="text-sm font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-1">Features</h3>
                    </div>
                    <FinanceCarousel className="h-64" />
                </div>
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
