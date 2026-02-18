'use client';

import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import {
    LayoutDashboard,
    TrendingUp,
    ShoppingBag,
    PenTool,
    GraduationCap,
    Lightbulb,
    Settings,
    User,
    Target,
    Zap,
    HelpCircle,
    Menu,
    ChevronLeft,
    CreditCard,
    BarChart3,
    Users,
    Megaphone,
    Brush,
    LogOut,
    Video,
    Mail,
    Calendar,
    ChevronRight,
    Search,
    Notebook
} from 'lucide-react';
import { SIDEBAR_NAV_ITEMS } from '@/lib/navigation';
import { cn } from '@/lib/utils';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { supabase } from '@/lib/supabase';
import { useRouter } from 'next/navigation';
import { ShinyText, PulseBadge } from '@/components/react-bits';

export function Sidebar() {
    const [collapsed, setCollapsed] = useState(false);
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const router = useRouter();
    const activeTab = searchParams.get('tab');

    const handleLogout = async () => {
        await supabase.auth.signOut();
        router.push('/');
    };

    return (
        <motion.div
            initial={false}
            animate={{
                width: collapsed ? 80 : 280,
                x: 0
            }}
            transition={{ type: "spring", stiffness: 350, damping: 35 }}
            className={cn(
                "hidden lg:flex flex-col h-full bg-[#080808]/80 backdrop-blur-xl border-r border-white/5 z-[100] relative overflow-hidden font-outfit"
            )}
        >
            {/* Ambient Background Glows */}
            <div className="absolute top-0 left-0 w-full h-1/4 bg-primary/5 blur-[100px] pointer-events-none" />

            {/* Sidebar Header */}
            <div className="relative p-6 flex items-center justify-between border-b border-white/5">
                <AnimatePresence mode="wait">
                    {!collapsed && (
                        <motion.div
                            key="header-logo"
                            initial={{ opacity: 0, filter: 'blur(10px)' }}
                            animate={{ opacity: 1, filter: 'blur(0px)' }}
                            exit={{ opacity: 0, filter: 'blur(10px)' }}
                            className="flex-1"
                        >
                            <Link href="/dashboard" className="flex items-center gap-3 group">
                                <div className="w-8 h-8 rounded-xl bg-secondary/10 border border-secondary/30 flex items-center justify-center shadow-[0_0_15px_rgba(14,165,233,0.1)] group-hover:border-secondary/60 transition-all duration-500 relative">
                                    <Zap className="w-4 h-4 text-secondary" />
                                </div>
                                <div className="flex flex-col ml-1">
                                    <span className="font-extrabold text-white text-[10px] tracking-[0.2em] leading-none uppercase font-plus">B_MENTOR</span>
                                    <ShinyText text="v7.4_STABLE" className="text-[7px] font-extrabold tracking-[0.1em] text-secondary/40 font-plus" />
                                </div>
                            </Link>
                        </motion.div>
                    )}
                </AnimatePresence>
                <button
                    onClick={() => setCollapsed(!collapsed)}
                    className={cn(
                        "p-2.5 rounded-xl bg-white/5 border border-white/10 text-muted-foreground/50 hover:text-secondary transition-all active:scale-90 shrink-0",
                        collapsed && "mx-auto"
                    )}
                >
                    {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                </button>
            </div>

            {/* Navigation Items */}
            <div className="flex-1 overflow-y-auto py-8 px-3 space-y-8 no-scrollbar scroll-smooth">
                {SIDEBAR_NAV_ITEMS.map((group, idx) => (
                    <div key={idx} className="space-y-1.5">
                        <AnimatePresence mode="wait">
                            {!collapsed && (
                                <motion.h4
                                    key={`group-${idx}`}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="px-4 mb-2 text-[9px] font-extrabold text-secondary/40 uppercase tracking-[0.3em] flex items-center gap-2 font-plus"
                                >
                                    <div className="w-1 h-1 rounded-full bg-secondary/30 shadow-[0_0_5px_rgba(14,165,233,0.4)]" />
                                    {group.group}
                                </motion.h4>
                            )}
                        </AnimatePresence>

                        <div className="space-y-1">
                            {group.items.map((item) => {
                                const itemTab = item.href.includes('?tab=') ? item.href.split('=')[1] : null;
                                const isActive = itemTab
                                    ? activeTab === itemTab
                                    : (pathname === item.href && !activeTab);

                                return (
                                    <Link
                                        key={item.id}
                                        href={item.href}
                                        className={cn(
                                            "flex items-center gap-3 px-4 py-3 rounded-xl transition-all group relative overflow-hidden",
                                            isActive
                                                ? "bg-primary/15 text-white shadow-[0_0_20px_rgba(139,92,246,0.15)] ring-1 ring-primary/20"
                                                : "text-foreground/60 hover:text-white hover:bg-white/10 hover:ring-1 hover:ring-primary/20",
                                            collapsed && "justify-center px-0 h-12"
                                        )}
                                    >
                                        {isActive && (
                                            <motion.div
                                                layoutId="active-indicator"
                                                className="absolute left-0 w-[2px] h-6 bg-secondary shadow-[0_0_15px_rgba(14,165,233,0.8)]"
                                                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                                            />
                                        )}

                                        <item.icon className={cn(
                                            "w-4.5 h-4.5 shrink-0 transition-transform duration-300 drop-shadow-[0_0_8px_rgba(14,165,233,0.3)]",
                                            isActive ? "text-secondary scale-110" : "group-hover:scale-110 group-hover:text-secondary transition-colors"
                                        )} />

                                        <AnimatePresence mode="wait">
                                            {!collapsed && (
                                                <motion.div
                                                    initial={{ opacity: 0, x: -5 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    className="flex-1 flex items-center justify-between min-w-0"
                                                >
                                                    <span className="text-[10px] font-extrabold tracking-wider uppercase truncate opacity-70 group-hover:opacity-100 transition-opacity font-plus">{item.label}</span>
                                                    {item.phase && (
                                                        <span className="text-[7px] font-extrabold text-secondary bg-secondary/5 border border-secondary/20 px-1.5 py-0.5 rounded-full shadow-[0_0_5px_rgba(14,165,233,0.05)] font-plus">
                                                            P::{item.phase}
                                                        </span>
                                                    )}
                                                </motion.div>
                                            )}
                                        </AnimatePresence>

                                        {/* Status Glow for Active */}
                                        {isActive && (
                                            <div className="absolute inset-0 bg-secondary/5 blur-xl -z-10" />
                                        )}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>

            {/* Sidebar Footer */}
            <div className="p-4 space-y-1 border-t border-white/5 bg-black/20">
                <Link
                    href="/dashboard/settings"
                    className={cn(
                        "w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-[11px] font-bold text-muted-foreground/50 hover:text-white hover:bg-white/5 transition-all group",
                        collapsed && "justify-center px-0 h-12"
                    )}
                >
                    <Settings className="w-4 h-4 shrink-0 group-hover:rotate-45 transition-transform" />
                    {!collapsed && <span>ACCOUNT SETTINGS</span>}
                </Link>
                <button
                    onClick={handleLogout}
                    className={cn(
                        "w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-[11px] font-bold text-red-500/40 hover:text-red-400 hover:bg-red-500/5 transition-all",
                        collapsed && "justify-center px-0 h-12"
                    )}
                >
                    <LogOut className="w-4 h-4 shrink-0" />
                    {!collapsed && <span>LOG OUT</span>}
                </button>
            </div>
        </motion.div>
    );
}
