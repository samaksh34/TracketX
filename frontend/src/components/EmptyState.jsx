import { FileX } from 'lucide-react';
import { EmptyStateIllustration } from './Illustrations/FinanceIllustrations';

/**
 * Empty state component for when no data is available
 */
export const EmptyState = ({
    icon: Icon = FileX,
    title = 'No data found',
    description = 'There is no data to display at the moment.',
    action,
    actionLabel,
    illustrationType = 'expense',
    showIllustration = true,
}) => {
    return (
        <div className="flex flex-col items-center justify-center py-16 px-4">
            {showIllustration ? (
                <div className="mb-8 relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-purple-500/5 rounded-3xl blur-2xl" />
                    <div className="relative">
                        <EmptyStateIllustration type={illustrationType} />
                    </div>
                </div>
            ) : (
                <div className="w-20 h-20 bg-gradient-to-br from-indigo-50 to-purple-50 dark:from-indigo-950/30 dark:to-purple-950/30 rounded-2xl flex items-center justify-center mb-6 border border-indigo-100 dark:border-indigo-900/50 shadow-soft">
                    <Icon className="w-10 h-10 text-indigo-600 dark:text-indigo-400" />
                </div>
            )}
            <h3 className="text-xl font-bold text-slate-900 dark:text-slate-50 mb-2 tracking-tight">{title}</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400 text-center mb-8 max-w-md leading-relaxed">{description}</p>
            {action && actionLabel && (
                <button
                    onClick={action}
                    className="px-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl hover:from-indigo-700 hover:to-purple-700 transition-all duration-200 text-sm font-semibold shadow-glow hover:shadow-lg hover:shadow-indigo-500/30"
                >
                    {actionLabel}
                </button>
            )}
        </div>
    );
};
