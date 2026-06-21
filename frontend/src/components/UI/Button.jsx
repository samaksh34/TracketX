import { useState, useRef, useEffect } from 'react';
import { Loader2 } from 'lucide-react';

export const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    type = 'button',
    disabled = false,
    loading = false,
    icon: Icon,
    onClick,
    className = '',
    ...props
}) => {
    const [ripples, setRipples] = useState([]);
    const buttonRef = useRef(null);

    const createRipple = (event) => {
        const button = buttonRef.current;
        const rect = button.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;

        const newRipple = {
            x,
            y,
            size,
            id: Date.now()
        };

        setRipples((prev) => [...prev, newRipple]);
    };

    useEffect(() => {
        if (ripples.length > 0) {
            const timer = setTimeout(() => {
                setRipples((prev) => prev.slice(1));
            }, 600);
            return () => clearTimeout(timer);
        }
    }, [ripples]);

    const handleClick = (e) => {
        if (!disabled && !loading) {
            createRipple(e);
            if (onClick) onClick(e);
        }
    };

    const baseStyles = 'relative overflow-hidden font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-[0.98]';

    const variants = {
        primary: 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-glow hover:shadow-lg hover:shadow-indigo-500/30 hover:from-indigo-700 hover:to-purple-700 focus:ring-indigo-500/50 border-0',
        secondary: 'bg-slate-50 dark:bg-slate-900/50 text-slate-700 dark:text-slate-200 border border-slate-200/60 dark:border-slate-800/60 hover:bg-indigo-50 dark:hover:bg-slate-800/50 hover:border-indigo-200/60 dark:hover:border-indigo-800/60 hover:text-indigo-600 dark:hover:text-indigo-400 focus:ring-slate-500/50 shadow-soft',
        danger: 'bg-gradient-to-r from-rose-500 to-pink-600 text-white shadow-lg shadow-rose-500/30 hover:shadow-rose-500/40 hover:from-rose-600 hover:to-pink-700 focus:ring-rose-500/50 border-0',
        outline: 'bg-transparent border border-indigo-500/50 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50/50 dark:hover:bg-indigo-950/30 focus:ring-indigo-500/50',
        ghost: 'bg-transparent text-slate-600 dark:text-slate-400 hover:bg-indigo-50 dark:hover:bg-slate-800/50 hover:text-indigo-600 dark:hover:text-indigo-400 focus:ring-slate-500/50',
    };

    const sizes = {
        sm: 'px-3 py-1.5 text-sm',
        md: 'px-4 py-2 text-sm',
        lg: 'px-6 py-3 text-base',
        icon: 'p-2.5',
    };

    const classes = `${baseStyles} ${variants[variant]} ${sizes[size]} ${className} ${loading ? 'cursor-wait' : ''}`;

    return (
        <button
            ref={buttonRef}
            type={type}
            disabled={disabled || loading}
            onClick={handleClick}
            className={classes}
            {...props}
        >
            {ripples.map((ripple) => (
                <span
                    key={ripple.id}
                    className="absolute bg-white/30 rounded-full animate-ripple pointer-events-none"
                    style={{
                        top: ripple.y,
                        left: ripple.x,
                        width: ripple.size,
                        height: ripple.size,
                    }}
                />
            ))}

            <div className="flex items-center justify-center gap-2 relative z-10">
                {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                {!loading && Icon && <Icon className={`w-4 h-4 ${children ? '' : ''}`} />}
                {children}
            </div>
        </button>
    );
};
