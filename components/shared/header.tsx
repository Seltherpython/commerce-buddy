'use client';

import {
    Search,
    Bell,
    Command,
    TrendingUp,
    LayoutGrid,
    X,
    LogOut,
    User,
    Zap,
    Menu,
    ChevronDown,
    Activity,
    Settings,
    ChevronRight
} from 'lucide-react';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import { User as SupabaseUser } from '@supabase/supabase-js';
import { cn } from '@/lib/utils';

import { SIDEBAR_NAV_ITEMS } from '@/lib/navigation';
import { useNotifications } from '@/components/shared/notification-provider';
import { MagneticButton, PulseBadge, ShinyText } from '@/components/react-bits';
import { getAccountStatus, UserTier } from '@/lib/credits';

export function Header() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [user, setUser] = useState<SupabaseUser | null>(null);
    const [showNotifications, setShowNotifications] = useState(false);
    const [showAccountMenu, setShowAccountMenu] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [tier, setTier] = useState<UserTier>('free');
    const [dailyRequests, setDailyRequests] = useState(0);
    const { notifications, removeNotification } = useNotifications();
    const router = useRouter();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 10);
        window.addEventListener('scroll', handleScroll);

        const getUser = async () => {
            try {
                const { data: { user } } = await supabase.auth.getUser();
                setUser(user);
                const status = getAccountStatus();
                setTier(status.tier);
                setDailyRequests(status.dailyRequests);
            } catch (error) {
                console.error('Error fetching user:', error);
                setUser(null);
            }
        };
        getUser();

        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setUser(session?.user ?? null);
        });

        const handleUpdate = () => {
            const status = getAccountStatus();
            setTier(status.tier);
            setDailyRequests(status.dailyRequests);
        };
        window.addEventListener('accountStatusUpdated', handleUpdate);

        return () => {
            subscription.unsubscribe();
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('accountStatusUpdated', handleUpdate);
        };
    }, []);

    const handleSignOut = async () => {
        await supabase.auth.signOut();
        router.push('/');
    };

    return (
        <>
            <header className={cn(
                "sticky top-0 z-[90] w-full transition-all duration-500 border-b",
                scrolled
                    ? "bg-[#050505]/80 backdrop-blur-2xl border-b-2 border-white/5 py-2 shadow-2xl shadow-black/50"
                    : "bg-transparent border-b-2 border-transparent py-4"
            )}>
                <div className="flex h-10 items-center justify-between px-4 md:px-8 gap-4 md:gap-8">

                    {/* Left: Mobile Nav Toggle & Breadcrumb-style Brand */}
                    <div className="flex items-center gap-2 md:gap-4 shrink-0">
                        <button
                            onClick={() => setMobileMenuOpen(true)}
                            className="lg:hidden p-2.5 rounded-xl bg-primary text-white shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all active:scale-90 border border-white/20 hover:bg-primary/90"
                        >
                            <Menu className="h-5 w-5" />
                        </button>

                        <div className="hidden lg:flex items-center gap-2">
                            <div className="px-3 py-1 rounded-full bg-white/5 border border-white/5 flex items-center gap-2">
                                <Activity className="w-3 h-3 text-primary animate-pulse" />
                                <span className="text-[9px] font-black text-muted-foreground/50 uppercase tracking-[0.2em]">System Status: Online</span>
                            </div>
                        </div>
                    </div>

                    {/* Center: Universal Search (Command Pallete style) */}
                    <div className="flex-1 max-w-xl relative group min-w-0">
                        <div className="absolute inset-y-0 left-3.5 flex items-center pointer-events-none">
                            <Search className="h-3.5 w-3.5 text-muted-foreground/30 group-focus-within:text-primary transition-all duration-500" />
                        </div>
                        <input
                            type="text"
                            placeholder="Find a tool..."
                            className="w-full h-9 pl-10 pr-10 bg-white/5 border-2 border-white/5 rounded-xl text-foreground placeholder:text-muted-foreground/20 focus:outline-none focus:border-primary/30 focus:bg-white/10 focus:ring-4 focus:ring-primary/5 transition-all text-[11px] font-bold tracking-tight truncate"
                        />
                        <div className="absolute inset-y-0 right-3 flex items-center">
                            <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded-md bg-white/5 text-[8px] font-black text-white/20 border border-white/5 uppercase">
                                CMD+K
                            </kbd>
                        </div>
                    </div>

                    {/* Right: Actions */}
                    <div className="flex items-center gap-1.5 md:gap-4 shrink-0">
                        {/* Notifications */}
                        <div className="relative">
                            <button
                                onClick={() => { setShowNotifications(!showNotifications); setShowAccountMenu(false); }}
                                className={cn(
                                    "relative p-2.5 rounded-xl transition-all active:scale-90 border duration-300",
                                    showNotifications
                                        ? "bg-primary/20 border-primary/40 text-primary shadow-[0_0_20px_rgba(139,92,246,0.2)]"
                                        : "bg-white/5 border-white/10 text-muted-foreground hover:text-white hover:bg-white/10"
                                )}
                            >
                                <Bell className="h-4 w-4" />
                                {notifications.length > 0 && (
                                    <span className="absolute top-2 right-2 w-2 h-2 bg-primary rounded-full shadow-[0_0_12px_rgba(139,92,246,1)] animate-pulse" />
                                )}
                            </button>

                            <AnimatePresence>
                                {showNotifications && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: 10, scale: 0.98 }}
                                        className="fixed inset-x-4 top-[60px] md:absolute md:inset-auto md:right-0 md:top-full md:mt-3 md:w-80 bg-[#0c0c0c] border border-white/10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden z-[100]"
                                    >
                                        <div className="p-4 border-b border-white/5 flex justify-between items-center bg-white/2">
                                            <h3 className="text-[10px] font-black text-white uppercase tracking-[0.2em]">Notifications</h3>
                                            <div className="px-2 py-0.5 rounded-full bg-primary/10 border border-primary/20 text-[9px] font-black text-primary">
                                                {notifications.length}
                                            </div>
                                        </div>
                                        <div className="max-h-[350px] overflow-y-auto p-2 no-scrollbar">
                                            {notifications.length === 0 ? (
                                                <div className="p-10 text-center">
                                                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center mx-auto mb-3 border border-white/5">
                                                        <Zap className="w-4 h-4 text-white/10" />
                                                    </div>
                                                    <p className="text-[9px] font-black text-white/20 uppercase tracking-[0.2em]">All Caught Up!</p>
                                                </div>
                                            ) : (
                                                <div className="space-y-1">
                                                    {notifications.map((n) => (
                                                        <motion.div
                                                            key={n.id}
                                                            layout
                                                            className="p-3 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5 group relative"
                                                        >
                                                            <div className="flex gap-3">
                                                                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20 group-hover:scale-110 transition-transform">
                                                                    <Zap className="w-3.5 h-3.5 text-primary" />
                                                                </div>
                                                                <div className="flex-1 min-w-0">
                                                                    <p className="text-[11px] font-bold text-white mb-0.5 uppercase tracking-tight">{n.title}</p>
                                                                    <p className="text-[10px] text-muted-foreground leading-relaxed italic">{n.message}</p>
                                                                </div>
                                                                <button
                                                                    onClick={() => removeNotification(n.id)}
                                                                    className="opacity-0 group-hover:opacity-100 p-1 text-white/20 hover:text-red-400 transition-all"
                                                                >
                                                                    <X className="w-3.5 h-3.5" />
                                                                </button>
                                                            </div>
                                                        </motion.div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        {/* Account Portal */}
                        {user ? (
                            <div className="flex items-center gap-3">
                                <div className="hidden sm:block h-6 w-px bg-white/5 mx-1" />
                                <div className="relative">
                                    <button
                                        onClick={() => { setShowAccountMenu(!showAccountMenu); setShowNotifications(false); }}
                                        className={cn(
                                            "flex items-center gap-2.5 p-1.5 pr-4 rounded-full transition-all active:scale-95 border duration-300",
                                            showAccountMenu
                                                ? "bg-primary text-white border-white/30 shadow-[0_0_25px_rgba(139,92,246,0.4)]"
                                                : "bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20"
                                        )}
                                    >
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 via-primary to-purple-600 flex items-center justify-center text-[10px] font-black text-white border border-white/30 shadow-inner">
                                            {user.email?.[0].toUpperCase()}
                                        </div>
                                        <div className="hidden md:flex flex-col items-start min-w-[60px]">
                                            <span className={cn(
                                                "text-[10px] font-black uppercase tracking-tight leading-none truncate max-w-[80px]",
                                                showAccountMenu ? "text-white" : "text-white"
                                            )}>
                                                {user.email?.split('@')[0]}
                                            </span>
                                            <span className={cn(
                                                "text-[8px] font-black uppercase tracking-widest leading-none mt-1",
                                                showAccountMenu ? "text-white/70" : (tier === 'admin' ? "text-indigo-400" : tier === 'pro' ? "text-emerald-400" : "text-primary")
                                            )}>{tier} Member</span>
                                        </div>
                                        <ChevronDown className={cn("w-3.5 h-3.5 transition-transform duration-500", showAccountMenu ? "rotate-180 text-white" : "text-muted-foreground")} />
                                    </button>

                                    {/* Quick Menu Dropdown */}
                                    <AnimatePresence>
                                        {showAccountMenu && (
                                            <motion.div
                                                initial={{ opacity: 0, y: 10, scale: 0.98 }}
                                                animate={{ opacity: 1, y: 0, scale: 1 }}
                                                exit={{ opacity: 0, y: 10, scale: 0.98 }}
                                                className="fixed inset-x-4 top-[60px] md:absolute md:inset-auto md:right-0 md:top-full md:mt-3 md:w-52 z-[100]"
                                            >
                                                <div className="bg-[#0c0c0c] border border-white/10 rounded-2xl p-1.5 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
                                                    <div className="px-3 py-2 border-b border-white/5 mb-1 bg-white/2">
                                                        <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest leading-none">Your Account</p>
                                                        <p className={cn(
                                                            "text-[10px] font-bold italic mt-1.5 uppercase",
                                                            tier === 'admin' ? "text-indigo-400" : tier === 'pro' ? "text-emerald-400" : "text-primary"
                                                        )}>{tier} Member</p>
                                                        {tier !== 'admin' && (
                                                            <p className="text-[8px] font-black text-muted-foreground/50 uppercase tracking-widest mt-1">
                                                                {tier === 'pro' ? `${50 - dailyRequests} MONTHLY REQS LEFT` : `${10 - dailyRequests} DAILY REQS LEFT`}
                                                            </p>
                                                        )}
                                                    </div>
                                                    <button
                                                        onClick={() => { router.push('/dashboard/settings'); setShowAccountMenu(false); }}
                                                        className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-[10px] font-black text-muted-foreground/50 hover:text-white hover:bg-white/5 transition-all uppercase tracking-tighter"
                                                    >
                                                        <Settings className="w-3.5 h-3.5" /> Account Settings
                                                    </button>
                                                    <button
                                                        onClick={() => { handleSignOut(); setShowAccountMenu(false); }}
                                                        className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-[10px] font-black text-red-500/40 hover:text-red-400 hover:bg-red-500/5 transition-all uppercase tracking-tighter mt-0.5 border-t border-white/5 pt-2"
                                                    >
                                                        <LogOut className="w-3.5 h-3.5" /> Log Out
                                                    </button>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>
                        ) : null}
                    </div>
                </div>
            </header>

            {/* Mobile Nav Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: -100 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -100 }}
                        className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-3xl lg:hidden flex flex-col"
                    >
                        <div className="p-6 flex items-center justify-between border-b border-white/5">
                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-2xl shadow-primary/20">
                                    <Zap className="w-5 h-5 text-white" />
                                </div>
                                <div className="flex flex-col">
                                    <span className="font-black text-lg tracking-tighter text-white uppercase leading-none">BIZ</span>
                                    <ShinyText text="MENTOR" className="text-[10px] font-black tracking-[0.2em] text-primary" />
                                </div>
                            </div>
                            <button
                                onClick={() => setMobileMenuOpen(false)}
                                className="w-9 h-9 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-white/10 transition-all active:scale-95"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-10 no-scrollbar">
                            {SIDEBAR_NAV_ITEMS.map((group, idx) => (
                                <div key={idx} className="space-y-4">
                                    <div className="px-2 text-[9px] font-black text-muted-foreground/30 uppercase tracking-[0.3em] flex items-center gap-2">
                                        <div className="w-1 h-1 rounded-full bg-primary/40" />
                                        {group.group}
                                    </div>
                                    <div className="grid grid-cols-1 gap-2">
                                        {group.items.map(item => (
                                            <Link
                                                key={item.href}
                                                href={item.href}
                                                onClick={() => setMobileMenuOpen(false)}
                                                className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 text-white font-bold hover:bg-primary/20 hover:border-primary/20 transition-all group active:scale-98"
                                            >
                                                <div className="w-10 h-10 rounded-xl bg-black border border-white/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                                                    <item.icon className="w-5 h-5 text-primary" />
                                                </div>
                                                <span className="flex-1 text-[11px] uppercase tracking-widest italic">{item.label}</span>
                                                <ChevronRight className="w-4 h-4 opacity-20 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="p-6 border-t border-white/5 bg-white/2">
                            <button
                                onClick={() => { handleSignOut(); setMobileMenuOpen(false); }}
                                className="w-full p-4 rounded-2xl bg-red-500/10 text-red-500 font-black uppercase tracking-[0.2em] text-[10px] flex items-center justify-center gap-3 hover:bg-red-500/20 transition-all border border-red-500/10 active:scale-95"
                            >
                                <LogOut className="w-4 h-4" /> LOG OUT
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
