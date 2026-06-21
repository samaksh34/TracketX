export const Card = ({
    children,
    className = '',
    hover = false,
    glass = false,
    noPadding = false,
    ...props
}) => {
    return (
        <div
            className={`
        relative overflow-hidden rounded-2xl
        ${glass
                    ? 'glass-card'
                    : 'bg-slate-50 dark:bg-slate-900/50 border border-slate-200/60 dark:border-slate-800/60 shadow-soft'
                }
        ${hover ? 'card-hover' : ''}
        ${noPadding ? '' : 'p-6'}
        ${className}
      `}
            {...props}
        >
            {children}
        </div>
    );
};
