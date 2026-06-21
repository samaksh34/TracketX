import { useContext } from 'react';
import { PieChart, BarChart3, TrendingUp, ArrowUpRight, ArrowDownRight, LineChart } from 'lucide-react';
import { ExpenseContext } from '../context/ExpenseContext';
import { calculateTotal, calculateTotalByCategory } from '../utils/calculateTotal';
import { formatCurrency } from '../utils/formatCurrency';
import { Card } from '../components/UI/Card';
import { AnalyticsIllustration, MoneyFlowIllustration } from '../components/Illustrations/FinanceIllustrations';
import { FinanceBackgroundPattern, AnimatedFinanceIcons } from '../components/Illustrations/FinanceCarousel';

export const Reports = () => {
    const { expenses } = useContext(ExpenseContext);
    const categoryTotals = calculateTotalByCategory(expenses);
    const total = calculateTotal(expenses);

    const sortedCategories = Object.entries(categoryTotals).sort(([, a], [, b]) => b - a);
    const highestCategory = sortedCategories.length > 0 ? sortedCategories[0][0] : 'N/A';
    const lowestCategory = sortedCategories.length > 1 ? sortedCategories[sortedCategories.length - 1][0] : highestCategory;

    const maxCategoryTotal = Object.keys(categoryTotals).length > 0 ? Math.max(...Object.values(categoryTotals)) : 0;

    return (
        <div className="p-6 lg:p-10 space-y-8 max-w-7xl mx-auto animate-fade-in">
            {/* Header with Illustration */}
            <div className="relative">
                <Card className="relative overflow-hidden border-0 p-0 bg-gradient-to-br from-indigo-100/40 via-purple-100/40 to-pink-100/40 dark:from-indigo-950/20 dark:via-purple-950/20 dark:to-pink-950/20">
                    <FinanceBackgroundPattern />
                    <AnimatedFinanceIcons className="opacity-20" />
                    <div className="absolute right-0 top-0 w-64 h-64 opacity-30">
                        <AnalyticsIllustration />
                    </div>
                    <div className="relative z-10 p-8 md:p-12">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-3 bg-indigo-100 dark:bg-indigo-950/30 rounded-xl border border-indigo-200 dark:border-indigo-900/50">
                                <LineChart className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                            </div>
                            <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wide">Analytics Dashboard</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-slate-50 tracking-tight mb-3">
                            Reports & Analytics
                        </h1>
                        <p className="text-base text-slate-600 dark:text-slate-400 max-w-2xl">
                            Deep insights into your spending patterns, category breakdowns, and financial trends to help you make informed decisions.
                        </p>
                    </div>
                </Card>
            </div>

            {/* Summary Card */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-700 p-8 text-white shadow-large border border-indigo-500/20">
                <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white/10 rounded-full blur-3xl animate-pulse" />
                <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-purple-500/20 rounded-full blur-2xl" />
                <div className="absolute top-4 right-4 w-32 h-32 opacity-20">
                    <MoneyFlowIllustration />
                </div>

                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                        <p className="text-indigo-100 font-medium mb-2">Total Spending</p>
                        <h2 className="text-5xl font-bold mb-2 tracking-tight">{formatCurrency(total)}</h2>
                        <div className="flex items-center gap-2 text-indigo-100 text-sm bg-white/10 w-fit px-3 py-1 rounded-full backdrop-blur-sm">
                            <TrendingUp className="w-4 h-4" />
                            <span>Across {expenses.length} transactions</span>
                        </div>
                    </div>
                    <div className="w-full md:w-auto flex gap-4">
                        <div className="flex-1 md:w-40 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">
                            <div className="flex items-center gap-2 text-indigo-100 mb-1">
                                <ArrowUpRight className="w-4 h-4" />
                                <span className="text-xs font-medium">Highest</span>
                            </div>
                            <p className="text-xl font-bold">{highestCategory}</p>
                        </div>
                        <div className="flex-1 md:w-40 bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10">
                            <div className="flex items-center gap-2 text-indigo-100 mb-1">
                                <ArrowDownRight className="w-4 h-4" />
                                <span className="text-xs font-medium">Lowest</span>
                            </div>
                            <p className="text-xl font-bold">{lowestCategory}</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Category Breakdown */}
                <Card className="h-full">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="p-2.5 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl">
                            <PieChart className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
                        </div>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Spending by Category</h2>
                    </div>

                    <div className="space-y-6">
                        {Object.entries(categoryTotals)
                            .sort(([, a], [, b]) => b - a)
                            .map(([category, amount], index) => {
                                const percentage = ((amount / total) * 100).toFixed(1);
                                return (
                                    <div key={category} className="group">
                                        <div className="flex items-center justify-between mb-2">
                                            <div className="flex items-center gap-3">
                                                <span className="text-sm font-medium text-slate-700 dark:text-slate-300 w-24">{category}</span>
                                                <span className="text-xs text-slate-400">{percentage}%</span>
                                            </div>
                                            <span className="text-sm font-bold text-slate-900 dark:text-white">
                                                {formatCurrency(amount)}
                                            </span>
                                        </div>
                                        <div className="w-full bg-slate-100 dark:bg-slate-700/50 rounded-full h-2.5 overflow-hidden">
                                            <div
                                                className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2.5 rounded-full transition-all duration-1000 ease-out group-hover:shadow-glow"
                                                style={{ width: `${percentage}%`, transitionDelay: `${index * 100}ms` }}
                                            ></div>
                                        </div>
                                    </div>
                                );
                            })}
                    </div>
                </Card>

                {/* Top Categories */}
                <Card className="h-full">
                    <div className="flex items-center gap-3 mb-8">
                        <div className="p-2.5 bg-purple-50 dark:bg-purple-900/30 rounded-xl">
                            <BarChart3 className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                        </div>
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Top Spending Categories</h2>
                    </div>

                    <div className="space-y-4">
                        {Object.entries(categoryTotals)
                            .sort(([, a], [, b]) => b - a)
                            .slice(0, 5)
                            .map(([category, amount], index) => {
                                const relativeWidth = (amount / maxCategoryTotal) * 100;
                                return (
                                    <div
                                        key={category}
                                        className="relative overflow-hidden p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/50 group hover:border-indigo-200/60 dark:hover:border-indigo-800/60 hover:bg-indigo-50/30 dark:hover:bg-indigo-950/20 transition-all duration-200"
                                    >
                                        <div
                                            className="absolute top-0 left-0 h-full bg-indigo-50/50 dark:bg-indigo-900/10 transition-all duration-1000"
                                            style={{ width: `${relativeWidth}%` }}
                                        />
                                        <div className="relative z-10 flex items-center justify-between">
                                            <div className="flex items-center gap-4">
                                                <div className={`
                          w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold
                          ${index === 0 ? 'bg-yellow-100 text-yellow-700' :
                                                        index === 1 ? 'bg-slate-200 text-slate-700' :
                                                            index === 2 ? 'bg-orange-100 text-orange-700' :
                                                                'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-400'}
                        `}>
                                                    {index + 1}
                                                </div>
                                                <span className="font-semibold text-slate-900 dark:text-white">{category}</span>
                                            </div>
                                            <span className="text-lg font-bold text-slate-900 dark:text-white">
                                                {formatCurrency(amount)}
                                            </span>
                                        </div>
                                    </div>
                                );
                            })}
                    </div>
                </Card>
            </div>
        </div>
    );
};
