import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn, Wallet, ArrowRight, TrendingUp, Shield, Zap, User } from 'lucide-react';
import { Input } from '../components/UI/Input';
import { Button } from '../components/UI/Button';
import { useAuth } from '../hooks/useAuth';
import { ThemeToggle } from '../components/UI/ThemeToggle';
import { LoginIllustration } from '../components/Illustrations/FinanceIllustrations';

export const Login = () => {
    const navigate = useNavigate();
    const { login, register } = useAuth();
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        if (errors[name]) {
            setErrors((prev) => ({ ...prev, [name]: '' }));
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const newErrors = {};
        if (!isLogin && !formData.name.trim()) newErrors.name = 'Name is required';
        if (!formData.email) newErrors.email = 'Email is required';
        if (!formData.password) newErrors.password = 'Password is required';

        if (Object.keys(newErrors).length > 0) {
            setErrors(newErrors);
            return;
        }

        setLoading(true);
        try {
            if (isLogin) {
                await login(formData.email, formData.password);
            } else {
                await register(formData.name, formData.email, formData.password);
            }
            navigate('/dashboard');
        } catch (error) {
            setErrors({ general: error.message || 'Invalid credentials' });
        } finally {
            setLoading(false);
        }
    };

    const toggleMode = () => {
        setIsLogin(!isLogin);
        setErrors({});
        setFormData({ name: '', email: '', password: '' });
    };

    return (
        <div className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden bg-slate-100 dark:bg-slate-950 transition-colors duration-300">
            {/* Background Illustrations */}
            <LoginIllustration />
            
            {/* Additional Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-indigo-500/10 blur-[100px] animate-float" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-500/10 blur-[100px] animate-float" style={{ animationDelay: '2s' }} />
            </div>

            <div className="absolute top-6 right-6 z-10">
                <ThemeToggle />
            </div>

            <div className="w-full max-w-5xl relative z-10 animate-fade-in-up">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                    {/* Left Side - Branding & Features */}
                    <div className="hidden md:block space-y-6">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-glow">
                                <Wallet className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-50">ExpenseAI</h1>
                                <p className="text-sm text-slate-500 dark:text-slate-400">Smart Finance</p>
                            </div>
                        </div>
                        <h2 className="text-4xl font-bold text-slate-900 dark:text-slate-50 tracking-tight leading-tight">
                            Take Control of Your Finances
                        </h2>
                        <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                            AI-powered expense tracking that helps you understand your spending patterns and make smarter financial decisions.
                        </p>
                        <div className="space-y-4 pt-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-indigo-100 dark:bg-indigo-950/30 rounded-lg">
                                    <TrendingUp className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                                </div>
                                <span className="text-slate-700 dark:text-slate-300">Real-time analytics & insights</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-purple-100 dark:bg-purple-950/30 rounded-lg">
                                    <Shield className="w-5 h-5 text-purple-600 dark:text-purple-400" />
                                </div>
                                <span className="text-slate-700 dark:text-slate-300">Secure & encrypted data</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-pink-100 dark:bg-pink-950/30 rounded-lg">
                                    <Zap className="w-5 h-5 text-pink-600 dark:text-pink-400" />
                                </div>
                                <span className="text-slate-700 dark:text-slate-300">Lightning-fast performance</span>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Login Form */}
                    <div className="glass-card rounded-2xl p-8 md:p-10 shadow-large border border-slate-200/60 dark:border-slate-800/60">
                        <div className="text-center mb-10">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl mb-6 shadow-glow">
                                <Wallet className="w-8 h-8 text-white" />
                            </div>
                            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 mb-2 tracking-tight">
                                {isLogin ? 'Welcome Back' : 'Create Account'}
                            </h1>
                            <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
                                {isLogin ? 'Sign in to manage your finances' : 'Get started for free today'}
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">
                            {!isLogin && (
                                <Input
                                    label="Full Name"
                                    name="name"
                                    type="text"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="John Doe"
                                    error={errors.name}
                                    icon={User}
                                    required
                                />
                            )}

                            <Input
                                label="Email Address"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="john@example.com"
                                error={errors.email}
                                required
                            />

                            <Input
                                label="Password"
                                name="password"
                                type="password"
                                value={formData.password}
                                onChange={handleChange}
                                placeholder="••••••••"
                                error={errors.password}
                                required
                            />

                            {errors.general && (
                                <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/50 text-rose-600 dark:text-rose-400 text-sm text-center">
                                    {errors.general}
                                </div>
                            )}

                            {isLogin && (
                                <div className="flex items-center justify-between text-sm">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                        <input type="checkbox" className="w-4 h-4 rounded border-slate-300 dark:border-slate-700 text-indigo-600 focus:ring-indigo-500/50" />
                                        <span className="text-slate-600 dark:text-slate-400 text-sm">Remember me</span>
                                    </label>
                                    <a href="#" className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 font-medium text-sm transition-colors">
                                        Forgot password?
                                    </a>
                                </div>
                            )}

                            <Button
                                type="submit"
                                variant="primary"
                                className="w-full"
                                loading={loading}
                                icon={ArrowRight}
                            >
                                {loading ? (isLogin ? 'Signing in...' : 'Registering...') : (isLogin ? 'Sign In' : 'Register')}
                            </Button>
                        </form>

                        <div className="mt-8 text-center">
                            <p className="text-sm text-slate-500 dark:text-slate-400">
                                {isLogin ? "Don't have an account? " : 'Already have an account? '}
                                <button 
                                    type="button"
                                    onClick={toggleMode}
                                    className="text-indigo-600 dark:text-indigo-400 font-semibold hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
                                >
                                    {isLogin ? 'Create one' : 'Sign in'}
                                </button>
                            </p>
                        </div>

                        <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800 text-center text-xs text-slate-400 dark:text-slate-500">
                            <p>{isLogin ? 'Demo Credentials: john.doe@example.com / password (or use register mode)' : 'Register now to start tracking your own expenses!'}</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
