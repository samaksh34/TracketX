import { useState, useEffect } from 'react';
import { TrendingUp, DollarSign, PieChart, BarChart3, Wallet, CreditCard } from 'lucide-react';

/**
 * Finance-themed carousel gallery with animated finance visuals
 */
export const FinanceCarousel = ({ className = '' }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const financeItems = [
        {
            icon: DollarSign,
            title: 'Smart Tracking',
            description: 'AI-powered expense tracking',
            gradient: 'from-indigo-500/20 to-purple-500/20',
            iconColor: 'text-indigo-600 dark:text-indigo-400',
        },
        {
            icon: TrendingUp,
            title: 'Analytics',
            description: 'Real-time insights & trends',
            gradient: 'from-purple-500/20 to-pink-500/20',
            iconColor: 'text-purple-600 dark:text-purple-400',
        },
        {
            icon: PieChart,
            title: 'Reports',
            description: 'Detailed spending breakdowns',
            gradient: 'from-pink-500/20 to-rose-500/20',
            iconColor: 'text-pink-600 dark:text-pink-400',
        },
        {
            icon: BarChart3,
            title: 'Budgeting',
            description: 'Plan and control expenses',
            gradient: 'from-teal-500/20 to-cyan-500/20',
            iconColor: 'text-teal-600 dark:text-teal-400',
        },
        {
            icon: Wallet,
            title: 'Digital Payments',
            description: 'Track all payment methods',
            gradient: 'from-cyan-500/20 to-blue-500/20',
            iconColor: 'text-cyan-600 dark:text-cyan-400',
        },
        {
            icon: CreditCard,
            title: 'Categories',
            description: 'Organize by spending type',
            gradient: 'from-blue-500/20 to-indigo-500/20',
            iconColor: 'text-blue-600 dark:text-blue-400',
        },
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % financeItems.length);
        }, 4000);
        return () => clearInterval(interval);
    }, [financeItems.length]);

    return (
        <div className={`relative overflow-hidden rounded-2xl ${className}`}>
            <div className="relative h-full">
                {financeItems.map((item, index) => {
                    const Icon = item.icon;
                    const isActive = index === currentIndex;
                    const offset = index - currentIndex;
                    
                    return (
                        <div
                            key={index}
                            className={`absolute inset-0 transition-all duration-700 ease-in-out ${
                                isActive
                                    ? 'opacity-100 translate-x-0 scale-100'
                                    : offset > 0
                                    ? 'opacity-0 translate-x-full scale-95'
                                    : 'opacity-0 -translate-x-full scale-95'
                            }`}
                        >
                            <div className={`h-full bg-gradient-to-br ${item.gradient} rounded-2xl p-8 flex flex-col items-center justify-center border border-slate-200/40 dark:border-slate-800/30`}>
                                <div className={`p-4 bg-slate-50/80 dark:bg-slate-900/60 rounded-2xl mb-4 border border-slate-200/60 dark:border-slate-800/50 shadow-soft hover:shadow-medium transition-all duration-300`}>
                                    <Icon className={`w-8 h-8 ${item.iconColor}`} />
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-50 mb-1">{item.title}</h3>
                                <p className="text-sm text-slate-600 dark:text-slate-400 text-center">{item.description}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
            
            {/* Indicators */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                {financeItems.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => setCurrentIndex(index)}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                            index === currentIndex
                                ? 'w-6 bg-indigo-600 dark:bg-indigo-400'
                                : 'w-1.5 bg-slate-300 dark:bg-slate-700'
                        }`}
                        aria-label={`Go to slide ${index + 1}`}
                    />
                ))}
            </div>
        </div>
    );
};

/**
 * Subtle finance background pattern
 */
export const FinanceBackgroundPattern = ({ className = '' }) => (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
        <svg className="w-full h-full opacity-[0.03] dark:opacity-[0.05]" viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <pattern id="financePattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                    <circle cx="20" cy="20" r="1.5" fill="currentColor" className="text-indigo-600 dark:text-indigo-400" />
                    <path d="M 0 20 L 40 20" stroke="currentColor" strokeWidth="0.5" className="text-indigo-600 dark:text-indigo-400" />
                    <path d="M 20 0 L 20 40" stroke="currentColor" strokeWidth="0.5" className="text-indigo-600 dark:text-indigo-400" />
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#financePattern)" />
        </svg>
    </div>
);

/**
 * Animated finance icons background
 */
export const AnimatedFinanceIcons = ({ className = '' }) => (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
        <svg className="w-full h-full opacity-10 dark:opacity-5" viewBox="0 0 600 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Floating dollar signs */}
            <g className="animate-float" style={{ animationDuration: '8s' }}>
                <text x="50" y="100" fontSize="40" fill="currentColor" className="text-indigo-600 dark:text-indigo-400" opacity="0.3">$</text>
            </g>
            <g className="animate-float" style={{ animationDuration: '10s', animationDelay: '2s' }}>
                <text x="500" y="200" fontSize="50" fill="currentColor" className="text-purple-600 dark:text-purple-400" opacity="0.2">$</text>
            </g>
            <g className="animate-float" style={{ animationDuration: '12s', animationDelay: '4s' }}>
                <text x="300" y="300" fontSize="35" fill="currentColor" className="text-pink-600 dark:text-pink-400" opacity="0.25">$</text>
            </g>
            
            {/* Chart lines */}
            <path
                d="M 0 350 Q 150 300, 300 320 T 600 280"
                stroke="currentColor"
                strokeWidth="2"
                fill="none"
                className="text-indigo-600 dark:text-indigo-400"
                opacity="0.2"
            />
            <path
                d="M 0 380 Q 200 330, 400 360 T 600 320"
                stroke="currentColor"
                strokeWidth="1.5"
                fill="none"
                strokeDasharray="4 4"
                className="text-purple-600 dark:text-purple-400"
                opacity="0.15"
            />
        </svg>
    </div>
);

