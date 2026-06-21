export const Skeleton = ({ className = '', variant = 'text', width, height }) => {
    const baseStyles = 'bg-slate-200 dark:bg-slate-700 animate-pulse';

    const variants = {
        text: 'rounded-md',
        circle: 'rounded-full',
        rect: 'rounded-xl',
    };

    const style = {
        width: width,
        height: height,
    };

    return (
        <div
            className={`${baseStyles} ${variants[variant]} ${className}`}
            style={style}
        />
    );
};

export const CardSkeleton = () => (
    <div className="p-6 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 bg-slate-50 dark:bg-slate-800">
        <div className="flex items-center justify-between mb-4">
            <Skeleton variant="text" width="40%" height="1rem" />
            <Skeleton variant="circle" width="2rem" height="2rem" />
        </div>
        <Skeleton variant="text" width="70%" height="2rem" className="mb-2" />
        <Skeleton variant="text" width="30%" height="0.875rem" />
    </div>
);

export const TableRowSkeleton = () => (
    <div className="flex items-center space-x-4 py-4 border-b border-slate-100 dark:border-slate-800">
        <Skeleton variant="circle" width="2.5rem" height="2.5rem" />
        <div className="flex-1 space-y-2">
            <Skeleton variant="text" width="30%" height="1rem" />
            <Skeleton variant="text" width="20%" height="0.75rem" />
        </div>
        <Skeleton variant="text" width="15%" height="1rem" />
    </div>
);
