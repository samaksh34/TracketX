import { NavLink, Link, useLocation } from 'react-router-dom';
import { LogOut, User, Menu, Bell, Search, X, Wallet, LayoutDashboard, Receipt, PlusCircle, BarChart3, Settings } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { ThemeToggle } from './UI/ThemeToggle';
import { useState, useEffect } from 'react';

export const Navbar = () => {
    const { user, logout } = useAuth();
    const [scrolled, setScrolled] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navItems = [
        { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
        { path: '/expenses', icon: Receipt, label: 'Expenses' },
        { path: '/add-expense', icon: PlusCircle, label: 'Add' },
        { path: '/reports', icon: BarChart3, label: 'Reports' },
        { path: '/settings', icon: Settings, label: 'Settings' },
    ];

    return (
        <>
            <nav
                className={`
                    sticky top-0 z-40 w-full transition-all duration-300
                    ${scrolled
                        ? 'glass border-b border-slate-200/50 dark:border-slate-800/50 py-2'
                        : 'bg-slate-50/95 dark:bg-slate-950/90 backdrop-blur-xl border-b border-slate-200/60 dark:border-slate-800/60 py-3'
                    }
                `}
            >
                <div className="px-4 md:px-6 lg:px-8 max-w-7xl mx-auto flex items-center justify-between">
                    {/* Logo */}
                    <div className="flex items-center gap-2.5">
                        <Link to="/dashboard" className="flex items-center gap-2.5 group">
                            <div className="relative">
                                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-md shadow-indigo-500/25 group-hover:shadow-lg group-hover:shadow-indigo-500/35 transition-all duration-300 group-hover:scale-105">
                                    <Wallet className="w-4.5 h-4.5 text-white" />
                                </div>
                                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-indigo-400 to-purple-500 opacity-0 group-hover:opacity-20 blur-md transition-opacity duration-300" />
                            </div>
                            <div className="hidden sm:block">
                                <h1 className="text-base font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 tracking-tight">
                                    ExpenseAI
                                </h1>
                                <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium leading-none mt-0.5">Smart Finance</p>
                            </div>
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-0.5 flex-1 justify-center mx-6">
                        <div className="flex items-center gap-0.5 p-1 bg-slate-100/60 dark:bg-slate-900/60 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 shadow-soft">
                            {navItems.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <NavLink
                                        key={item.path}
                                        to={item.path}
                                        className={({ isActive }) =>
                                            `relative flex items-center gap-1.5 px-3.5 py-2 rounded-xl transition-all duration-200 text-sm font-medium group ${
                                                isActive
                                                    ? 'bg-slate-50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm border border-indigo-100/50 dark:border-indigo-900/50'
                                                    : 'text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-50/80 dark:hover:bg-slate-800/60'
                                            }`
                                        }
                                    >
                                        {({ isActive }) => (
                                            <>
                                                <Icon className={`w-4 h-4 transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-105'}`} />
                                                <span className="whitespace-nowrap">{item.label}</span>
                                                {isActive && (
                                                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-1 bg-indigo-600 dark:bg-indigo-400 rounded-full" />
                                                )}
                                            </>
                                        )}
                                    </NavLink>
                                );
                            })}
                        </div>
                    </div>

                    {/* Right Side Actions */}
                    <div className="flex items-center gap-1.5">
                        {/* Search - Desktop */}
                        <div className="hidden md:flex items-center relative">
                            <Search className="w-4 h-4 absolute left-3 text-slate-400 dark:text-slate-500 pointer-events-none" />
                            <input
                                type="text"
                                placeholder="Search..."
                                className="pl-9 pr-3 py-2 bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500/50 w-40 transition-all text-slate-700 dark:text-slate-300 placeholder:text-slate-400 dark:placeholder:text-slate-500 hover:border-indigo-200/60 dark:hover:border-indigo-800/60"
                            />
                        </div>

                        <div className="flex items-center gap-1">
                            <ThemeToggle />

                            <button className="relative p-2 text-slate-500 dark:text-slate-400 hover:bg-indigo-50 dark:hover:bg-slate-800/60 rounded-xl transition-all duration-200 hover:text-indigo-600 dark:hover:text-indigo-400 group">
                                <Bell className="w-4.5 h-4.5 transition-transform duration-200 group-hover:scale-110" />
                                <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-rose-500 rounded-full ring-2 ring-white dark:ring-slate-950 animate-pulse"></span>
                            </button>

                            {user && (
                                <div className="relative">
                                    <button
                                        onClick={() => setShowUserMenu(!showUserMenu)}
                                        className="flex items-center gap-2 p-0.5 pr-2.5 rounded-xl border border-slate-200/60 dark:border-slate-800/60 hover:bg-indigo-50 dark:hover:bg-slate-800/60 hover:border-indigo-200/60 dark:hover:border-indigo-800/60 transition-all duration-200 group"
                                    >
                                        <img
                                            src={user.avatar}
                                            alt={user.name}
                                            className="w-8 h-8 rounded-lg ring-1 ring-slate-200 dark:ring-slate-800 group-hover:ring-indigo-200 dark:group-hover:ring-indigo-900/50 transition-all"
                                        />
                                        <span className="text-sm font-medium text-slate-700 dark:text-slate-200 hidden md:block">
                                            {user.name.split(' ')[0]}
                                        </span>
                                    </button>

                                    {showUserMenu && (
                                        <>
                                            <div
                                                className="fixed inset-0 z-40"
                                                onClick={() => setShowUserMenu(false)}
                                            />
                                            <div className="absolute right-0 mt-2 w-56 bg-slate-50/98 dark:bg-slate-900/95 backdrop-blur-xl rounded-2xl shadow-large border border-slate-200/60 dark:border-slate-800/60 py-2 z-50 animate-scale-in origin-top-right">
                                                <div className="px-4 py-3 border-b border-slate-100/60 dark:border-slate-800/60">
                                                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{user.name}</p>
                                                    <p className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">{user.email}</p>
                                                </div>
                                                <div className="py-1">
                                                    <Link
                                                        to="/settings"
                                                        className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-slate-700 dark:text-slate-300 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-lg mx-1 transition-all duration-200"
                                                        onClick={() => setShowUserMenu(false)}
                                                    >
                                                        <User className="w-4 h-4" />
                                                        Profile
                                                    </Link>
                                                    <button
                                                        onClick={logout}
                                                        className="w-full flex items-center gap-2.5 px-4 py-2.5 text-sm text-rose-600 dark:text-rose-400 hover:bg-rose-50/60 dark:hover:bg-rose-950/20 rounded-lg mx-1 transition-colors duration-200"
                                                    >
                                                        <LogOut className="w-4 h-4" />
                                                        Sign out
                                                    </button>
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>
                            )}

                            {/* Mobile Menu Button */}
                            <button
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className="lg:hidden p-2 text-slate-600 dark:text-slate-400 hover:bg-indigo-50 dark:hover:bg-slate-800/60 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-xl transition-all duration-200"
                            >
                                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Navigation Menu */}
                {mobileMenuOpen && (
                    <div className="lg:hidden border-t border-slate-200/60 dark:border-slate-800/60 bg-slate-50/98 dark:bg-slate-950/95 backdrop-blur-xl">
                        <div className="px-4 py-2 space-y-0.5">
                            {navItems.map((item) => {
                                const Icon = item.icon;
                                return (
                                    <NavLink
                                        key={item.path}
                                        to={item.path}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className={({ isActive }) =>
                                            `flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all duration-200 ${isActive
                                                ? 'bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 font-semibold border border-indigo-100/50 dark:border-indigo-900/50'
                                                : 'text-slate-600 dark:text-slate-400 hover:bg-indigo-50/60 dark:hover:bg-slate-800/60 hover:text-indigo-600 dark:hover:text-indigo-400'
                                            }`
                                        }
                                    >
                                        <Icon className="w-4.5 h-4.5" />
                                        <span className="text-sm">{item.label}</span>
                                    </NavLink>
                                );
                            })}
                        </div>
                    </div>
                )}
            </nav>
        </>
    );
};
