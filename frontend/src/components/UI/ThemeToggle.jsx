import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export const ThemeToggle = () => {
    const { theme, toggleTheme } = useTheme();
    const isDark = theme === 'dark';

    return (
        <button
            onClick={toggleTheme}
            className="relative p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:bg-indigo-50 dark:hover:bg-slate-700 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 overflow-hidden group"
            aria-label="Toggle theme"
        >
            <div className="relative w-6 h-6">
                <div className={`absolute inset-0 transform transition-transform duration-500 ${isDark ? 'rotate-90 opacity-0' : 'rotate-0 opacity-100'}`}>
                    <Sun className="w-6 h-6 text-amber-500" />
                </div>
                <div className={`absolute inset-0 transform transition-transform duration-500 ${isDark ? 'rotate-0 opacity-100' : '-rotate-90 opacity-0'}`}>
                    <Moon className="w-6 h-6 text-indigo-400" />
                </div>
            </div>
            <span className="sr-only">Toggle theme</span>
        </button>
    );
};
