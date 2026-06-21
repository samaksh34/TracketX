import React from 'react';

export const DashboardHero = () => (
    <svg viewBox="0 0 800 400" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="heroGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6366f1" stopOpacity="0.1" />
                <stop offset="100%" stopColor="#a855f7" stopOpacity="0.1" />
            </linearGradient>
            <linearGradient id="chartGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#6366f1" stopOpacity="0.2" />
                <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
            </linearGradient>
        </defs>

        {/* Abstract Background Shapes */}
        <circle cx="10%" cy="20%" r="150" fill="url(#heroGradient)" className="animate-float" style={{ animationDuration: '10s' }} />
        <circle cx="90%" cy="80%" r="200" fill="url(#heroGradient)" className="animate-float" style={{ animationDuration: '15s', animationDelay: '2s' }} />

        {/* Decorative Grid */}
        <pattern id="grid" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeOpacity="0.03" strokeWidth="1" />
        </pattern>
        <rect width="100%" height="100%" fill="url(#grid)" className="text-slate-900 dark:text-white" />

        {/* Abstract Chart Line */}
        <path
            d="M0,300 Q200,250 400,320 T800,200"
            fill="none"
            stroke="url(#heroGradient)"
            strokeWidth="2"
            className="animate-pulse"
        />
    </svg>
);

export const LoginIllustration = () => (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <svg className="absolute w-full h-full" viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="loginGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#4f46e5" stopOpacity="0.05" />
                    <stop offset="100%" stopColor="#7c3aed" stopOpacity="0.05" />
                </linearGradient>
            </defs>
            <circle cx="800" cy="200" r="300" fill="url(#loginGrad1)" className="animate-float" />
            <circle cx="200" cy="800" r="250" fill="url(#loginGrad1)" className="animate-float" style={{ animationDelay: '3s' }} />
        </svg>
    </div>
);

export const AnalyticsIllustration = () => (
    <svg viewBox="0 0 400 400" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="barGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#6366f1" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#a855f7" stopOpacity="0.3" />
            </linearGradient>
        </defs>
        <rect x="50" y="150" width="40" height="200" rx="8" fill="url(#barGradient)" opacity="0.4" className="animate-pulse" />
        <rect x="110" y="100" width="40" height="250" rx="8" fill="url(#barGradient)" opacity="0.6" className="animate-pulse" style={{ animationDelay: '0.2s' }} />
        <rect x="170" y="180" width="40" height="170" rx="8" fill="url(#barGradient)" opacity="0.5" className="animate-pulse" style={{ animationDelay: '0.4s' }} />
        <rect x="230" y="80" width="40" height="270" rx="8" fill="url(#barGradient)" opacity="0.8" className="animate-pulse" style={{ animationDelay: '0.6s' }} />
        <rect x="290" y="120" width="40" height="230" rx="8" fill="url(#barGradient)" opacity="0.7" className="animate-pulse" style={{ animationDelay: '0.8s' }} />
    </svg>
);

export const EmptyStateIllustration = ({ type = 'expense' }) => (
    <svg viewBox="0 0 200 200" className="w-48 h-48 mx-auto" xmlns="http://www.w3.org/2000/svg">
        <circle cx="100" cy="100" r="80" fill="#f1f5f9" className="dark:fill-slate-800" />
        <circle cx="100" cy="100" r="60" fill="#e2e8f0" className="dark:fill-slate-700" />
        {type === 'expense' ? (
            <g transform="translate(60, 60) scale(2)">
                <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" stroke="#94a3b8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            </g>
        ) : (
            <g transform="translate(60, 60) scale(2)">
                <rect x="3" y="3" width="18" height="18" rx="2" stroke="#94a3b8" strokeWidth="2" fill="none" />
                <path d="M3 9h18M9 21V9" stroke="#94a3b8" strokeWidth="2" />
            </g>
        )}
    </svg>
);

export const MoneyFlowIllustration = () => (
    <svg viewBox="0 0 200 200" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <path d="M20,100 C60,100 80,50 120,50 S160,100 200,100" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" className="text-white/20" />
        <circle cx="120" cy="50" r="4" fill="currentColor" className="text-white/40 animate-ping" />
    </svg>
);

export const ExpensesHeaderIllustration = () => (
    <svg viewBox="0 0 200 200" className="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
            <linearGradient id="expenseGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#a855f7" stopOpacity="0.3" />
            </linearGradient>
        </defs>
        <rect x="20" y="40" width="40" height="60" rx="4" fill="url(#expenseGradient)" className="animate-pulse" style={{ animationDuration: '3s' }} />
        <rect x="80" y="30" width="40" height="70" rx="4" fill="url(#expenseGradient)" className="animate-pulse" style={{ animationDuration: '3s', animationDelay: '1s' }} />
        <rect x="140" y="50" width="40" height="50" rx="4" fill="url(#expenseGradient)" className="animate-pulse" style={{ animationDuration: '3s', animationDelay: '2s' }} />
    </svg>
);

/**
 * Enhanced hero banner with animated finance visuals
 */
export const EnhancedDashboardHero = () => (
    <div className="relative w-full h-full overflow-hidden">
        <svg viewBox="0 0 800 400" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="enhancedHeroGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity="0.15" />
                    <stop offset="50%" stopColor="#a855f7" stopOpacity="0.12" />
                    <stop offset="100%" stopColor="#ec4899" stopOpacity="0.1" />
                </linearGradient>
                <linearGradient id="moneyGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#6366f1" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#a855f7" stopOpacity="0.3" />
                </linearGradient>
            </defs>

            {/* Background gradient */}
            <rect width="100%" height="100%" fill="url(#enhancedHeroGradient)" />

            {/* Animated floating money symbols */}
            <g className="animate-float" style={{ animationDuration: '12s' }}>
                <text x="10%" y="25%" fontSize="60" fill="url(#moneyGradient)" opacity="0.2">$</text>
            </g>
            <g className="animate-float" style={{ animationDuration: '15s', animationDelay: '3s' }}>
                <text x="85%" y="70%" fontSize="80" fill="url(#moneyGradient)" opacity="0.15">$</text>
            </g>
            <g className="animate-float" style={{ animationDuration: '10s', animationDelay: '6s' }}>
                <text x="50%" y="15%" fontSize="50" fill="url(#moneyGradient)" opacity="0.18">$</text>
            </g>

            {/* Animated chart lines */}
            <path
                d="M 0 350 Q 200 280, 400 320 T 800 250"
                fill="none"
                stroke="url(#moneyGradient)"
                strokeWidth="3"
                className="animate-pulse"
                opacity="0.3"
            />
            <path
                d="M 0 380 Q 250 300, 500 340 T 800 280"
                fill="none"
                stroke="url(#moneyGradient)"
                strokeWidth="2"
                strokeDasharray="6 6"
                className="animate-pulse"
                style={{ animationDelay: '1s' }}
                opacity="0.25"
            />

            {/* Floating cards with gradients */}
            <g opacity="0.4">
                <rect x="50" y="80" width="100" height="70" rx="12" fill="url(#moneyGradient)" className="animate-float" style={{ animationDuration: '8s' }} />
                <rect x="200" y="120" width="90" height="60" rx="10" fill="url(#moneyGradient)" className="animate-float" style={{ animationDuration: '10s', animationDelay: '2s' }} />
                <rect x="350" y="60" width="120" height="80" rx="14" fill="url(#moneyGradient)" className="animate-float" style={{ animationDuration: '12s', animationDelay: '4s' }} />
            </g>

            {/* Decorative grid pattern */}
            <pattern id="enhancedGrid" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
                <path d="M 50 0 L 0 0 0 50" fill="none" stroke="currentColor" strokeOpacity="0.04" strokeWidth="1" />
            </pattern>
            <rect width="100%" height="100%" fill="url(#enhancedGrid)" className="text-slate-900 dark:text-white" />
        </svg>
    </div>
);
