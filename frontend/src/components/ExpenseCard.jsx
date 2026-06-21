import { Edit2, Trash2, Calendar, CreditCard, MoreVertical } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';
import { formatDate } from '../utils/dateUtils';
import { useState } from 'react';

/**
 * Card component to display individual expense items
 */
export const ExpenseCard = ({ expense, onEdit, onDelete }) => {
    const [showActions, setShowActions] = useState(false);

    const categoryColors = {
        Food: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/30 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800',
        Transportation: 'bg-blue-50 text-blue-700 dark:bg-blue-950/30 dark:text-blue-400 border-blue-200 dark:border-blue-800',
        Utilities: 'bg-amber-50 text-amber-700 dark:bg-amber-950/30 dark:text-amber-400 border-amber-200 dark:border-amber-800',
        Entertainment: 'bg-purple-50 text-purple-700 dark:bg-purple-950/30 dark:text-purple-400 border-purple-200 dark:border-purple-800',
        Health: 'bg-rose-50 text-rose-700 dark:bg-rose-950/30 dark:text-rose-400 border-rose-200 dark:border-rose-800',
        Shopping: 'bg-pink-50 text-pink-700 dark:bg-pink-950/30 dark:text-pink-400 border-pink-200 dark:border-pink-800',
        Education: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/30 dark:text-indigo-400 border-indigo-200 dark:border-indigo-800',
        Other: 'bg-slate-50 text-slate-700 dark:bg-slate-800/50 dark:text-slate-400 border-slate-200 dark:border-slate-700',
    };

    return (
        <div className="group relative bg-slate-50 dark:bg-slate-900/50 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 p-5 shadow-soft hover:shadow-medium hover:border-indigo-200/60 dark:hover:border-indigo-800/60 transition-all duration-300 hover:-translate-y-0.5">
            <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex-1 min-w-0">
                            <h3 className="text-base font-semibold text-slate-900 dark:text-slate-50 mb-1.5 truncate">
                                {expense.title}
                            </h3>
                            {expense.description && (
                                <p className="text-sm text-slate-500 dark:text-slate-400 line-clamp-2">
                                    {expense.description}
                                </p>
                            )}
                        </div>
                        <div className="relative flex-shrink-0">
                            <button
                                onClick={() => setShowActions(!showActions)}
                                className="p-1.5 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 rounded-lg transition-all duration-200 opacity-0 group-hover:opacity-100"
                                aria-label="More actions"
                            >
                                <MoreVertical className="w-4 h-4" />
                            </button>
                            {showActions && (
                                <>
                                    <div
                                        className="fixed inset-0 z-10"
                                        onClick={() => setShowActions(false)}
                                    />
                                    <div className="absolute right-0 mt-1 w-40 bg-slate-50 dark:bg-slate-800 rounded-xl shadow-large border border-slate-200/60 dark:border-slate-700/60 py-1 z-20 animate-scale-in origin-top-right">
                                        <button
                                            onClick={() => {
                                                onEdit(expense);
                                                setShowActions(false);
                                            }}
                                            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all duration-200"
                                        >
                                            <Edit2 className="w-4 h-4" />
                                            Edit
                                        </button>
                                        <button
                                            onClick={() => {
                                                onDelete(expense.id);
                                                setShowActions(false);
                                            }}
                                            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-rose-600 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/20 transition-colors"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                            Delete
                                        </button>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>

                    <div className="flex items-center gap-3 flex-wrap">
                        <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium border ${categoryColors[expense.category] || categoryColors.Other}`}
                        >
                            {expense.category}
                        </span>
                        <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>{formatDate(expense.date, 'short')}</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                            <CreditCard className="w-3.5 h-3.5" />
                            <span>{expense.paymentMethod}</span>
                        </div>
                    </div>
                </div>
                <div className="flex-shrink-0 text-right">
                    <div className="text-xl font-bold text-slate-900 dark:text-slate-50 tracking-tight">
                        {formatCurrency(expense.amount)}
                    </div>
                </div>
            </div>
        </div>
    );
};
