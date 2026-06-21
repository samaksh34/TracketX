import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export const Input = ({
    label,
    type = 'text',
    name,
    value,
    onChange,
    placeholder = ' ',
    error,
    required = false,
    disabled = false,
    icon: Icon,
    className = '',
    ...props
}) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPassword = type === 'password';
    const inputType = isPassword ? (showPassword ? 'text' : 'password') : type;

    return (
        <div className={`relative w-full ${className}`}>
            <div className="relative">
                {Icon && (
                    <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500 pointer-events-none">
                        <Icon className="w-4 h-4" />
                    </div>
                )}

                <input
                    type={inputType}
                    id={name}
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    required={required}
                    disabled={disabled}
                    className={`
            floating-input block w-full px-4 py-3 
            ${Icon ? 'pl-11' : ''} 
            ${isPassword ? 'pr-11' : ''}
            bg-slate-50 dark:bg-slate-900/50 
            border border-slate-200/60 dark:border-slate-800/60 
            rounded-xl text-slate-900 dark:text-white 
            placeholder-transparent 
            focus:outline-none focus:border-indigo-500 dark:focus:border-indigo-500 
            focus:ring-2 focus:ring-indigo-500/20 hover:border-indigo-200/60 dark:hover:border-indigo-800/60 transition-all duration-200
            disabled:opacity-50 disabled:cursor-not-allowed
            ${error ? 'border-rose-500 focus:border-rose-500 focus:ring-rose-500/20' : ''}
          `}
                    {...props}
                />

                {label && (
                    <label
                        htmlFor={name}
                        className={`
              floating-label absolute left-4 top-3 
              ${Icon ? 'left-11' : ''}
              text-slate-500 dark:text-slate-400 
              text-sm font-medium transition-all duration-200 pointer-events-none
              bg-slate-50 dark:bg-slate-900 px-1
            `}
                    >
                        {label}
                        {required && <span className="text-rose-500 ml-0.5">*</span>}
                    </label>
                )}

                {isPassword && (
                    <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                    >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                )}
            </div>

            {error && (
                <p className="mt-1.5 text-sm text-red-500 flex items-center animate-fade-in">
                    <span className="w-1 h-1 bg-red-500 rounded-full mr-2"></span>
                    {error}
                </p>
            )}
        </div>
    );
};
