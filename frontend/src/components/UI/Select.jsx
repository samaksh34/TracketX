import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Check, Search } from 'lucide-react';

export const Select = ({
    label,
    options = [],
    value,
    onChange,
    placeholder = 'Select an option',
    searchable = false,
    icon: Icon,
    error,
    required = false,
    className = '',
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const containerRef = useRef(null);

    const filteredOptions = searchable
        ? options.filter(opt =>
            opt.label.toLowerCase().includes(searchQuery.toLowerCase())
        )
        : options;

    const selectedOption = options.find(opt => opt.value === value);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (containerRef.current && !containerRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className={`relative w-full ${className}`} ref={containerRef}>
            {label && (
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5 ml-1">
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}

            <div className="relative">
                {Icon && (
                    <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 z-10">
                        <Icon className="w-5 h-5" />
                    </div>
                )}

                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    className={`
            w-full text-left px-4 py-3.5 
            ${Icon ? 'pl-12' : ''} pr-10
            bg-slate-50 dark:bg-slate-800/50 
            border-2 ${error ? 'border-red-500' : 'border-slate-200/60 dark:border-slate-700'} 
            ${isOpen ? 'border-indigo-500 ring-4 ring-indigo-500/10' : ''}
            rounded-xl text-slate-900 dark:text-white 
            hover:border-indigo-200/60 dark:hover:border-indigo-800/60
            transition-all duration-200
            focus:outline-none
          `}
                >
                    <span className={selectedOption ? '' : 'text-slate-400'}>
                        {selectedOption ? selectedOption.label : placeholder}
                    </span>
                    <div className={`absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}>
                        <ChevronDown className="w-5 h-5" />
                    </div>
                </button>

                {isOpen && (
                    <div className="absolute z-50 w-full mt-2 bg-slate-50 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60 rounded-xl shadow-xl overflow-hidden animate-scale-in origin-top">
                        {searchable && (
                            <div className="p-2 border-b border-slate-100 dark:border-slate-700">
                                <div className="relative">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                                    <input
                                        type="text"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        placeholder="Search..."
                                        className="w-full pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-900/50 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                                        autoFocus
                                    />
                                </div>
                            </div>
                        )}

                        <div className="max-h-60 overflow-y-auto p-1 custom-scrollbar">
                            {filteredOptions.length > 0 ? (
                                filteredOptions.map((option) => (
                                    <button
                                        key={option.value}
                                        type="button"
                                        onClick={() => {
                                            onChange(option.value);
                                            setIsOpen(false);
                                            setSearchQuery('');
                                        }}
                                        className={`
                      w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-sm transition-colors
                      ${value === option.value
                                                ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 font-medium'
                                                : 'text-slate-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-slate-700/50 hover:text-indigo-600 dark:hover:text-indigo-400'
                                            }
                    `}
                                    >
                                        <div className="flex items-center gap-3">
                                            {option.icon && <option.icon className="w-4 h-4 opacity-70" />}
                                            {option.label}
                                        </div>
                                        {value === option.value && <Check className="w-4 h-4" />}
                                    </button>
                                ))
                            ) : (
                                <div className="px-4 py-3 text-sm text-slate-500 text-center">
                                    No options found
                                </div>
                            )}
                        </div>
                    </div>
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
