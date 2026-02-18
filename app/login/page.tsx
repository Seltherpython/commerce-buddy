'use client';

import { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Zap, Mail, Lock, ArrowRight, Github, Loader2, Eye, EyeOff } from 'lucide-react';
import { AnimatedGridBackground, Noise, SpotlightCard, GradientText, DecryptedText } from '@/components/react-bits';

export default function AuthPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [isLogin, setIsLogin] = useState(true);
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const router = useRouter();
    const [isChecking, setIsChecking] = useState(true);

    useEffect(() => {
        const checkUser = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (session) {
                router.push('/dashboard');
            } else {
                setIsChecking(false);
            }
        };
        checkUser();
    }, [router]);

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || !password) {
            setError('Please fill in all fields');
            return;
        }

        setLoading(true);
        setError('');

        try {
            if (isLogin) {
                const { error } = await supabase.auth.signInWithPassword({ email, password });
                if (error) throw error;
            } else {
                // Email Verification (Disify API) to block spam/disposable accounts
                try {
                    const verifyRes = await fetch('https://disify.com/api/email', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                        body: `email=${encodeURIComponent(email)}`
                    });

                    if (verifyRes.ok) {
                        const verifyData = await verifyRes.json();
                        if (verifyData.disposable) {
                            throw new Error("Security Alert: Disposable email addresses are prohibited. Please use a legitimate provider.");
                        }
                        if (!verifyData.format) {
                            throw new Error("Format Error: The provided email signature is invalid.");
                        }
                    }
                } catch (vErr: any) {
                    // Fail-safe: If API is down, we might want to continue or block. 
                    // Given the request to "insure no spam", we'll only throw if we have a definitive block.
                    if (vErr.message.includes("Disposable") || vErr.message.includes("Format")) {
                        throw vErr;
                    }
                }

                const { error } = await supabase.auth.signUp({ email, password });
                if (error) throw error;
            }
            router.push('/dashboard');
        } catch (error: any) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    const handleOAuthLogin = async (provider: 'github' | 'google') => {
        try {
            const { error } = await supabase.auth.signInWithOAuth({
                provider,
                options: {
                    redirectTo: `${window.location.origin}/dashboard`
                }
            });
            if (error) throw error;
        } catch (error: any) {
            setError(error.message);
        }
    };

    return (
        <div className="min-h-screen bg-background text-foreground flex items-center justify-center p-6">
            <Noise opacity={0.015} />
            <AnimatedGridBackground />

            <div className="w-full max-w-md relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    {/* Logo */}
                    <Link href="/" className="flex items-center justify-center gap-3 mb-8 group">
                        <div className="w-12 h-12 rounded-xl bg-gradient-brand flex items-center justify-center shadow-lg shadow-purple-500/25 group-hover:shadow-purple-500/40 transition-shadow">
                            <Zap className="w-6 h-6 text-white" />
                        </div>
                    </Link>

                    {/* Heading */}
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-bold mb-2">
                            <DecryptedText
                                text={isLogin ? 'Welcome back' : 'Create account'}
                                className="text-foreground"
                            />
                        </h1>
                        <p className="text-muted-foreground">
                            {isLogin
                                ? 'Sign in to your account'
                                : 'Create your account'
                            }
                        </p>
                    </div>

                    {/* Auth Card */}
                    <SpotlightCard className="p-8 border-border bg-card/50 backdrop-blur-xl shadow-2xl">
                        <form onSubmit={handleAuth} className="space-y-5">
                            {/* Email */}
                            <div className="space-y-2">
                                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                    Email Address
                                </label>
                                <div className="relative">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/50" />
                                    <input
                                        type="email"
                                        placeholder="you@example.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full h-12 pl-11 pr-4 bg-accent/30 border border-border rounded-xl text-foreground placeholder:text-muted-foreground/30 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all"
                                    />
                                </div>
                            </div>

                            {/* Password */}
                            <div className="space-y-2">
                                <label className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                                    Password
                                </label>
                                <div className="relative">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/50" />
                                    <input
                                        type={showPassword ? 'text' : 'password'}
                                        placeholder="••••••••"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full h-12 pl-11 pr-12 bg-accent/30 border border-border rounded-xl text-foreground placeholder:text-muted-foreground/30 focus:outline-none focus:border-primary/50 focus:ring-2 focus:ring-primary/10 transition-all"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowPassword(!showPassword)}
                                        className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground/50 hover:text-foreground transition-colors"
                                    >
                                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                    </button>
                                </div>
                            </div>

                            {/* Error Message */}
                            {error && (
                                <motion.div
                                    initial={{ opacity: 0, y: -10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="p-3 bg-destructive/10 border border-destructive/20 rounded-lg text-destructive text-sm"
                                >
                                    {error}
                                </motion.div>
                            )}

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full h-12 bg-gradient-brand text-white font-semibold rounded-xl flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-purple-500/25 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                            >
                                {loading ? (
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                ) : (
                                    <>
                                        {isLogin ? 'Sign In' : 'Create Account'}
                                        <ArrowRight className="w-4 h-4" />
                                    </>
                                )}
                            </button>
                        </form>
                    </SpotlightCard>

                    {/* Toggle Auth Mode */}
                    <div className="text-center mt-6">
                        <button
                            onClick={() => {
                                setIsLogin(!isLogin);
                                setError('');
                            }}
                            className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                        >
                            {isLogin
                                ? "Don't have an account? "
                                : 'Already have an account? '
                            }
                            <span className="text-primary font-medium">
                                {isLogin ? 'Sign up' : 'Sign in'}
                            </span>
                        </button>
                    </div>

                    {/* Back to Home */}
                    <div className="text-center mt-4">
                        <Link
                            href="/"
                            className="text-sm text-muted-foreground/50 hover:text-foreground transition-colors"
                        >
                            ← Back to home
                        </Link>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}
