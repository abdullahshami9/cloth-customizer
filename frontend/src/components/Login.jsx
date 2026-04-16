import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const { email, password } = formData;

    const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async e => {
        e.preventDefault();
        setError('');

        const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
        try {
            const res = await axios.post(`http://localhost:5000${endpoint}`, formData);
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('user', JSON.stringify(res.data.user));

            // Redirect based on whether user has measurements
            if (res.data.user.measurements && res.data.user.measurements.height) {
                navigate('/playground');
            } else {
                navigate('/onboarding');
            }

            // Need a full reload to update the simple auth check in App.jsx (in a real app we'd use context)
            window.location.reload();
        } catch (err) {
            setError(err.response?.data?.message || 'Authentication failed');
        }
    };

    return (
        <main className="flex min-h-screen">
            {/* Branding Section (Desktop Hero) */}
            <section className="hidden lg:flex lg:w-1/2 relative bg-surface-container-low overflow-hidden">
                <div className="absolute inset-0 z-10 bg-gradient-to-br from-primary/10 via-transparent to-transparent"></div>
                <div className="relative z-20 flex flex-col justify-between p-16 h-full">
                    <div className="flex items-center gap-2">
                        <span className="text-primary text-3xl font-bold tracking-tighter font-headline">TailoredCanvas</span>
                    </div>
                    <div className="max-w-md">
                        <h1 className="text-display-lg font-headline font-extrabold leading-tight tracking-tight text-on-surface mb-6">
                            The art of the <br /> <span className="text-primary">perfect fit.</span>
                        </h1>
                        <p className="text-body-md text-on-surface-variant leading-relaxed mb-8">
                            Experience a new era of digital fashion. Your custom measurements, our artisanal precision, crafted into a seamless digital wardrobe.
                        </p>
                    </div>
                    <div className="flex items-center gap-4 text-label-sm font-medium tracking-widest text-on-surface-variant uppercase">
                        <span>Paris</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-outline-variant"></span>
                        <span>Milan</span>
                        <span className="w-1.5 h-1.5 rounded-full bg-outline-variant"></span>
                        <span>New York</span>
                    </div>
                </div>
                {/* Hero Image Container */}
                <div className="absolute right-[-10%] top-[15%] w-[80%] h-[70%] rounded-l-[3rem] overflow-hidden editorial-shadow transform rotate-3">
                    <img className="w-full h-full object-cover grayscale-[0.2] hover:scale-105 transition-transform duration-700" alt="High-end fashion studio" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVfclWochtZtSoTGqQp-al34rNDmU_luO-eYn6EhJoR4Y-jx7P3LsByRuGeXXwQRFU4b7Ac4Xm7kVMa3cLoevC4eOyXLY1bMxiOFkbd05rNy2rZ_Wfwbib5X8RP5Id4kNR4uGSC25bzxOxyBebKjH0YdjD-T8UTmNwKoxHqX8x01rKCzI1cH-crSfsZLHCJL8mTTk2nS2iUp7r_aWLTX4tY-rhoCFM2CJofaAsomcS7fuZBFrq-MjY36aoAXLZJoHshWlbsmNCBOZU" />
                </div>
            </section>

            {/* Form Section */}
            <section className="w-full lg:w-1/2 flex items-center justify-center bg-surface-container-lowest p-8 md:p-16">
                <div className="w-full max-w-[420px] flex flex-col">
                    {/* Mobile Logo */}
                    <div className="lg:hidden flex items-center gap-2 mb-12">
                        <span className="text-primary text-2xl font-bold tracking-tighter font-headline">TailoredCanvas</span>
                    </div>

                    <header className="mb-10">
                        <h2 className="text-[1.75rem] font-headline font-bold text-on-surface mb-2">{isLogin ? 'Welcome Back' : 'Join the Studio'}</h2>
                        <p className="text-[0.875rem] text-on-surface-variant">{isLogin ? 'Log in to your Atelier Studio account.' : 'Create your Atelier Studio account.'}</p>
                    </header>

                    {error && <div className="mb-4 text-error text-sm font-semibold">{error}</div>}

                    {/* Social Login Cluster (Mock) */}
                    <div className="grid grid-cols-2 gap-4 mb-8">
                        <button className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-surface-container-low text-on-surface-variant text-sm font-medium hover:bg-surface-container-high transition-colors active:scale-[0.98]">
                            <img alt="Google" className="w-5 h-5" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCBYZiwqM2lb278u5S18agCx6P2CDTenzvUXjWhCLjkngaaPlF4XZVzLTtqLGrYh7_K44Szo6fEjysQJsruw11-sse0LULsWAdnxz3iP1f8fBnkaYy7SwnjrGZomb5bc_1BJiX2MNYEN9bunfUYNxN04k6RfJF0XKl7KP9DPCoSF7sNbooCTmZ2d8u07VnoNDofxxmzOouO7tPIOe-Rye76akqETLcfI5T-guwiuFsmtbY626DEADejMUhRKTYWfIMJvz07FUWy1xN8" />
                            Google
                        </button>
                        <button className="flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-surface-container-low text-on-surface-variant text-sm font-medium hover:bg-surface-container-high transition-colors active:scale-[0.98]">
                            <span className="material-symbols-outlined text-lg">ios</span>
                            Apple
                        </button>
                    </div>

                    <div className="relative flex items-center mb-8">
                        <div className="flex-grow border-t border-surface-container-highest"></div>
                        <span className="flex-shrink mx-4 text-[0.6875rem] font-medium text-outline-variant uppercase tracking-widest">Or email</span>
                        <div className="flex-grow border-t border-surface-container-highest"></div>
                    </div>

                    {/* Form Fields */}
                    <form onSubmit={onSubmit} className="space-y-6">
                        <div className="space-y-1.5">
                            <label htmlFor="email" className="text-[0.6875rem] font-semibold text-on-surface ml-1">EMAIL ADDRESS</label>
                            <div className="relative group">
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={email}
                                    onChange={onChange}
                                    className="w-full px-4 py-4 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all text-on-surface placeholder:text-outline-variant"
                                    placeholder="name@studio.com"
                                    required
                                />
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <div className="flex justify-between items-center ml-1">
                                <label htmlFor="password" className="text-[0.6875rem] font-semibold text-on-surface">PASSWORD</label>
                                {isLogin && <a href="#" className="text-[0.6875rem] font-semibold text-primary hover:text-primary-dim transition-colors">FORGOT?</a>}
                            </div>
                            <div className="relative group">
                                <input
                                    type="password"
                                    id="password"
                                    name="password"
                                    value={password}
                                    onChange={onChange}
                                    className="w-full px-4 py-4 bg-surface-container-low border-none rounded-xl focus:ring-2 focus:ring-primary/20 focus:bg-white transition-all text-on-surface placeholder:text-outline-variant"
                                    placeholder="••••••••"
                                    required
                                />
                                <button type="button" className="absolute right-4 top-1/2 -translate-y-1/2 text-outline hover:text-on-surface transition-colors">
                                    <span className="material-symbols-outlined text-[20px]">visibility</span>
                                </button>
                            </div>
                        </div>

                        {isLogin && (
                            <div className="flex items-center gap-3 ml-1 mb-8">
                                <input type="checkbox" id="remember" className="w-5 h-5 rounded border-surface-container-highest text-primary focus:ring-primary/20 transition-all cursor-pointer" />
                                <label htmlFor="remember" className="text-[0.875rem] text-on-surface-variant cursor-pointer select-none">Stay signed in for 30 days</label>
                            </div>
                        )}

                        <button type="submit" className="w-full bg-gradient-to-r from-primary to-primary-container text-on-primary py-4 rounded-full font-headline font-bold text-lg editorial-shadow hover:scale-[1.01] active:scale-[0.98] transition-all">
                            {isLogin ? 'Sign In' : 'Create Account'}
                        </button>
                    </form>

                    <footer className="mt-12 text-center">
                        <p className="text-[0.875rem] text-on-surface-variant">
                            {isLogin ? 'New to the Studio? ' : 'Already have an account? '}
                            <button onClick={() => setIsLogin(!isLogin)} className="text-primary font-bold hover:underline underline-offset-4 decoration-2">
                                {isLogin ? 'Create an account' : 'Sign In'}
                            </button>
                        </p>
                    </footer>
                </div>
            </section>
        </main>
    );
};

export default Login;
