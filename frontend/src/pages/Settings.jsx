import { useState } from 'react';
import { User, Bell, Lock, Database, Moon, Globe, Shield, CreditCard } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { Button } from '../components/UI/Button';
import { Input } from '../components/UI/Input';
import { Card } from '../components/UI/Card';
import { ThemeToggle } from '../components/UI/ThemeToggle';
import { Select } from '../components/UI/Select';

export const Settings = () => {
    const { user } = useAuth();
    const [notifications, setNotifications] = useState(true);
    const [emailNotifications, setEmailNotifications] = useState(false);
    const [currency, setCurrency] = useState('INR');

    const handleClearData = () => {
        if (window.confirm('Are you sure you want to clear all expense data? This cannot be undone.')) {
            localStorage.removeItem('expenses');
            window.location.reload();
        }
    };

    const currencyOptions = [
        { value: 'USD', label: 'USD - US Dollar' },
        { value: 'EUR', label: 'EUR - Euro' },
        { value: 'GBP', label: 'GBP - British Pound' },
        { value: 'INR', label: 'INR - Indian Rupee' },
    ];

    return (
        <div className="p-6 lg:p-8 space-y-8 max-w-5xl mx-auto animate-fade-in">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white tracking-tight">Settings</h1>
                <p className="text-slate-500 dark:text-slate-400 mt-1 font-medium">Manage your account and preferences</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Sidebar Navigation (Visual only for now) */}
                <div className="lg:col-span-1 space-y-2">
                    {['General', 'Notifications', 'Security', 'Billing'].map((item, i) => (
                        <button
                            key={item}
                            className={`w-full text-left px-4 py-3 rounded-xl font-medium transition-colors ${i === 0
                                ? 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400'
                                : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                                }`}
                        >
                            {item}
                        </button>
                    ))}
                </div>

                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Profile Settings */}
                    <Card>
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2.5 bg-indigo-50 dark:bg-indigo-900/30 rounded-xl">
                                <User className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                            </div>
                            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Profile Information</h2>
                        </div>

                        <div className="flex items-center gap-6 mb-8">
                            <div className="relative">
                                <img
                                    src={user?.avatar}
                                    alt={user?.name}
                                    className="w-20 h-20 rounded-full ring-4 ring-slate-50 dark:ring-slate-800"
                                />
                                <button className="absolute bottom-0 right-0 p-1.5 bg-indigo-600 text-white rounded-full shadow-lg hover:bg-indigo-700 transition-colors">
                                    <User className="w-3 h-3" />
                                </button>
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-slate-900 dark:text-white">{user?.name}</h3>
                                <p className="text-slate-500 dark:text-slate-400 text-sm">Pro Member</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input
                                label="Full Name"
                                name="name"
                                value={user?.name || ''}
                                disabled
                                placeholder="Your name"
                            />
                            <Input
                                label="Email Address"
                                name="email"
                                type="email"
                                value={user?.email || ''}
                                disabled
                                placeholder="your.email@example.com"
                            />
                        </div>
                    </Card>

                    {/* Preferences */}
                    <Card>
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2.5 bg-purple-50 dark:bg-purple-900/30 rounded-xl">
                                <Globe className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                            </div>
                            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Preferences</h2>
                        </div>

                        <div className="space-y-6">
                            <div className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-white dark:bg-slate-700 rounded-lg shadow-sm">
                                        <Moon className="w-5 h-5 text-slate-600 dark:text-slate-300" />
                                    </div>
                                    <div>
                                        <p className="font-medium text-slate-900 dark:text-white">Appearance</p>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">Customize look and feel</p>
                                    </div>
                                </div>
                                <ThemeToggle />
                            </div>

                            <Select
                                label="Currency"
                                options={currencyOptions}
                                value={currency}
                                onChange={setCurrency}
                                icon={CreditCard}
                            />
                        </div>
                    </Card>

                    {/* Notifications */}
                    <Card>
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2.5 bg-teal-50 dark:bg-teal-900/30 rounded-xl">
                                <Bell className="w-5 h-5 text-teal-600 dark:text-teal-400" />
                            </div>
                            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Notifications</h2>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium text-slate-900 dark:text-white">Push Notifications</p>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Receive alerts about your expenses</p>
                                </div>
                                <button
                                    onClick={() => setNotifications(!notifications)}
                                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 ${notifications ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'
                                        }`}
                                >
                                    <span
                                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 shadow-sm ${notifications ? 'translate-x-6' : 'translate-x-1'
                                            }`}
                                    />
                                </button>
                            </div>

                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium text-slate-900 dark:text-white">Email Reports</p>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">Receive weekly expense summaries</p>
                                </div>
                                <button
                                    onClick={() => setEmailNotifications(!emailNotifications)}
                                    className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 ${emailNotifications ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-700'
                                        }`}
                                >
                                    <span
                                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 shadow-sm ${emailNotifications ? 'translate-x-6' : 'translate-x-1'
                                            }`}
                                    />
                                </button>
                            </div>
                        </div>
                    </Card>

                    {/* Data Management */}
                    <Card className="border-red-100 dark:border-red-900/30">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2.5 bg-red-50 dark:bg-red-900/20 rounded-xl">
                                <Database className="w-5 h-5 text-red-600 dark:text-red-400" />
                            </div>
                            <h2 className="text-lg font-bold text-slate-900 dark:text-white">Data Zone</h2>
                        </div>

                        <div className="p-4 bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30 rounded-xl mb-4">
                            <div className="flex gap-3">
                                <Shield className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                                <div>
                                    <h4 className="text-sm font-bold text-red-700 dark:text-red-400">Warning: Irreversible Action</h4>
                                    <p className="text-sm text-red-600/80 dark:text-red-400/80 mt-1">
                                        This will permanently delete all your expense data from local storage.
                                    </p>
                                </div>
                            </div>
                        </div>

                        <Button variant="danger" onClick={handleClearData} className="w-full sm:w-auto">
                            Clear All Data
                        </Button>
                    </Card>
                </div>
            </div>
        </div>
    );
};
