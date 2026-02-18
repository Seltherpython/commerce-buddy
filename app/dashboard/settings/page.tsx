'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CustomSelect } from '@/components/ui/select';
import {
    Settings,
    Bell,
    Globe,
    Zap,
    ChevronRight,
    User,
    Shield,
    CreditCard,
    BarChart3,
    Check,
    Crown,
    Lock,
    Eye,
    EyeOff,
    ShoppingBag
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { SpotlightCard, ShinyText } from '@/components/react-bits';
import { useNotifications } from '@/components/shared/notification-provider';
import { motion, AnimatePresence } from 'framer-motion';
import { getAccountStatus, UserCredits, UserTier } from '@/lib/credits';

type SettingsTab = 'profile' | 'usage' | 'subscription' | 'security';

export default function SettingsPage() {
    const { addNotification } = useNotifications();
    const [activeTab, setActiveTab] = useState<SettingsTab>('profile');
    const [status, setStatus] = useState<UserCredits | null>(null);
    const [notificationsPref, setNotificationsPref] = useState('enabled');
    const [currency, setCurrency] = useState('USD');
    const [isSaving, setIsSaving] = useState(false);

    const [profile, setProfile] = useState({
        name: 'Operative Alpha',
        email: 'alpha@bizmentor.ai',
        role: 'Market Strategist'
    });

    // Initial load from localStorage
    useEffect(() => {
        const savedCurrency = localStorage.getItem('currency');
        const savedNotifs = localStorage.getItem('notifications');
        const currentStatus = getAccountStatus();

        if (savedCurrency) setCurrency(savedCurrency);
        if (savedNotifs) setNotificationsPref(savedNotifs);
        setStatus(currentStatus);

        const handleUpdate = () => {
            setStatus(getAccountStatus());
        };
        window.addEventListener('accountStatusUpdated', handleUpdate);

        return () => {
            window.removeEventListener('accountStatusUpdated', handleUpdate);
        };
    }, []);

    const handleSave = () => {
        setIsSaving(true);
        localStorage.setItem('currency', currency);
        localStorage.setItem('notifications', notificationsPref);

        setTimeout(() => {
            addNotification('Terminal Updated', 'Your identity and preferences have been synchronized.', 'success');
            setIsSaving(false);
        }, 800);
    };

    const tabs = [
        { id: 'profile', label: 'Identity', icon: User },
        { id: 'usage', label: 'Intelligence', icon: BarChart3 },
        { id: 'subscription', label: 'Protocols', icon: Crown },
        { id: 'security', label: 'Security', icon: Shield },
    ];

    return (
        <div className="relative max-w-6xl mx-auto space-y-10 py-10 pb-32 px-4 md:px-0">
            {/* Header Area */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-white/5 pb-10">
                <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-2xl bg-secondary/10 border border-secondary/20 flex items-center justify-center shadow-[0_0_20px_rgba(14,165,233,0.1)] group">
                            <Settings className="w-8 h-8 text-secondary group-hover:rotate-90 transition-transform duration-500" />
                        </div>
                        <div>
                            <h1 className="text-4xl font-extrabold tracking-tighter text-white uppercase italic leading-none font-plus">
                                SYSTEM <span className="text-secondary italic">SETTINGS</span>
                            </h1>
                            <p className="text-[10px] font-extrabold text-secondary/40 uppercase tracking-[0.4em] mt-2 font-plus">CONFIGURATION_SYS: ACTIVE</p>
                        </div>
                    </div>
                </div>
                <div className="flex gap-4">
                    <Button
                        onClick={handleSave}
                        disabled={isSaving}
                        className="bg-secondary hover:bg-secondary/90 text-white font-extrabold uppercase tracking-widest h-14 px-10 rounded-2xl shadow-[0_0_20px_rgba(14,165,233,0.2)] group active:scale-95 transition-all text-xs font-plus"
                    >
                        {isSaving ? "SYNCING..." : "SAVE CHANGES"}
                    </Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Navigation Sidebar */}
                <div className="lg:col-span-3 space-y-2">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id as SettingsTab)}
                            className={cn(
                                "w-full flex items-center gap-4 p-4 rounded-2xl transition-all group relative overflow-hidden font-plus",
                                activeTab === tab.id
                                    ? "bg-secondary text-white shadow-[0_0_20px_rgba(14,165,233,0.2)]"
                                    : "text-muted-foreground hover:bg-white/5 hover:text-white"
                            )}
                        >
                            <tab.icon className={cn("w-5 h-5", activeTab === tab.id ? "animate-pulse" : "opacity-40 group-hover:opacity-100")} />
                            <span className="text-[10px] font-extrabold uppercase tracking-widest">{tab.label}</span>
                            {activeTab === tab.id && (
                                <motion.div
                                    layoutId="tab-active"
                                    className="absolute right-4 w-1.5 h-1.5 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]"
                                />
                            )}
                        </button>
                    ))}
                </div>

                {/* Content Panel */}
                <div className="lg:col-span-9 min-h-[600px]">
                    <AnimatePresence mode="wait">
                        {activeTab === 'profile' && (
                            <motion.div
                                key="profile"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-8"
                            >
                                <SpotlightCard className="p-8 rounded-[2.5rem] bg-[#0c0c0c] border border-white/5 shadow-2xl space-y-8" spotlightColor="rgba(59, 130, 246, 0.1)">
                                    <div className="flex flex-col md:flex-row gap-8 items-center border-b border-white/5 pb-8">
                                        <div className="relative group">
                                            <div className="w-24 h-24 rounded-[2rem] bg-gradient-to-br from-indigo-500 via-secondary to-purple-600 flex items-center justify-center text-3xl font-extrabold text-white shadow-2xl border-4 border-white/10 group-hover:scale-105 transition-transform font-plus">
                                                {profile.name[0]}
                                            </div>
                                            <div className="absolute -bottom-2 -right-2 w-10 h-10 rounded-xl bg-[#1e1e1e] border border-white/10 flex items-center justify-center text-secondary shadow-xl">
                                                <User className="w-4 h-4" />
                                            </div>
                                        </div>
                                        <div className="text-center md:text-left space-y-1">
                                            <h3 className="text-2xl font-extrabold text-white uppercase italic tracking-tighter font-plus">{profile.name}</h3>
                                            <p className="text-[10px] font-bold text-secondary uppercase tracking-[0.3em] font-plus">{profile.role}</p>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-plus">
                                        <div className="space-y-3">
                                            <label className="text-[9px] font-extrabold text-secondary/60 uppercase tracking-[0.3em] ml-1">OPERATIVE_NAME</label>
                                            <Input
                                                value={profile.name}
                                                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                                                className="h-14 bg-white/5 border-white/10 rounded-2xl font-extrabold uppercase tracking-tight focus:ring-1 focus:ring-secondary/20"
                                            />
                                        </div>
                                        <div className="space-y-3">
                                            <label className="text-[9px] font-extrabold text-secondary/60 uppercase tracking-[0.3em] ml-1">UPLINK_EMAIL</label>
                                            <Input
                                                value={profile.email}
                                                disabled
                                                className="h-14 bg-white/[0.02] border-white/5 rounded-2xl font-extrabold text-white/20 cursor-not-allowed italic"
                                            />
                                        </div>
                                    </div>

                                    <div className="pt-4 grid grid-cols-1 md:grid-cols-2 gap-8 font-plus">
                                        <div className="space-y-4">
                                            <div className="flex items-center gap-3 text-secondary/60">
                                                <Globe className="w-4 h-4" />
                                                <span className="text-[9px] font-extrabold uppercase tracking-widest">REGIONAL_SECTOR</span>
                                            </div>
                                            <CustomSelect
                                                options={[
                                                    { value: 'USD', label: '$ UNITED STATES (USD)' },
                                                    { value: 'EUR', label: '€ EUROPE (EUR)' },
                                                    { value: 'GBP', label: '£ UNITED KINGDOM (GBP)' },
                                                    { value: 'PKR', label: '₨ PAKISTAN (PKR)' },
                                                ]}
                                                value={currency}
                                                onChange={setCurrency}
                                                triggerClassName="h-14 bg-white/5 border-white/10 rounded-2xl font-extrabold text-[10px]"
                                            />
                                        </div>
                                        <div className="space-y-4">
                                            <div className="flex items-center gap-3 text-secondary/60">
                                                <Bell className="w-4 h-4" />
                                                <span className="text-[9px] font-extrabold uppercase tracking-widest">COMMUNICATIONS</span>
                                            </div>
                                            <CustomSelect
                                                options={[
                                                    { value: 'enabled', label: 'LIVE ALERTS: ENABLED' },
                                                    { value: 'critical', label: 'SYNC: CRITICAL ONLY' },
                                                    { value: 'disabled', label: 'UPLINK: SILENT' },
                                                ]}
                                                value={notificationsPref}
                                                onChange={setNotificationsPref}
                                                triggerClassName="h-14 bg-white/5 border-white/10 rounded-2xl font-extrabold text-[10px]"
                                            />
                                        </div>
                                    </div>
                                </SpotlightCard>
                            </motion.div>
                        )}

                        {activeTab === 'usage' && (
                            <motion.div
                                key="usage"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-8"
                            >
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <SpotlightCard className="p-8 rounded-[2.5rem] bg-[#0c0c0c] border border-white/5 shadow-2xl flex flex-col items-center justify-center text-center space-y-4" spotlightColor="rgba(14, 165, 233, 0.1)">
                                        <p className="text-[10px] font-extrabold text-secondary/60 uppercase tracking-[0.4em] font-plus">DAILY_REQUEST_LOAD</p>
                                        <div className="relative w-32 h-32 flex items-center justify-center">
                                            <svg className="w-full h-full transform -rotate-90">
                                                <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-white/5" />
                                                <motion.circle
                                                    initial={{ strokeDashoffset: 364 }}
                                                    animate={{ strokeDashoffset: 364 * (1 - (status?.tier === 'admin' ? 0 : (status?.dailyRequests || 0) / (status?.tier === 'pro' ? 50 : 10))) }}
                                                    transition={{ duration: 1.5, delay: 0.2 }}
                                                    cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray={364} className="text-secondary"
                                                />
                                            </svg>
                                            <span className="absolute text-2xl font-extrabold text-white italic font-plus">
                                                {status?.tier === 'admin' ? '∞' : status?.dailyRequests}
                                            </span>
                                        </div>
                                        <p className="text-[9px] font-extrabold text-secondary italic uppercase tracking-widest font-plus bg-secondary/10 px-4 py-1.5 rounded-full border border-secondary/20">
                                            {status?.tier === 'admin' ? 'UNLIMITED_ADMIN_ACCESS' : `${status?.dailyRequests} / ${status?.tier === 'pro' ? '50_TOTAL' : '10_DAILY'} USED`}
                                        </p>
                                    </SpotlightCard>

                                    <SpotlightCard className="p-8 rounded-[2.5rem] bg-[#0c0c0c] border border-white/5 shadow-2xl flex flex-col items-center justify-center text-center space-y-4" spotlightColor="rgba(16, 185, 129, 0.1)">
                                        <p className="text-[10px] font-extrabold text-secondary/60 uppercase tracking-[0.4em] font-plus">GLOBAL_TOTAL_USAGE</p>
                                        <div className="relative w-32 h-32 flex items-center justify-center">
                                            <svg className="w-full h-full transform -rotate-90">
                                                <circle cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-white/5" />
                                                <motion.circle
                                                    initial={{ strokeDashoffset: 364 }}
                                                    animate={{ strokeDashoffset: 0 }}
                                                    transition={{ duration: 1.5, delay: 0.4 }}
                                                    cx="64" cy="64" r="58" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray={364} className="text-emerald-500"
                                                />
                                            </svg>
                                            <span className="absolute text-2xl font-extrabold text-white italic font-plus">{status?.totalRequests || 0}</span>
                                        </div>
                                        <p className="text-[9px] font-extrabold text-emerald-500 italic uppercase tracking-widest bg-emerald-500/5 px-4 py-1.5 rounded-full border border-emerald-500/20 font-plus">TOTAL_SYNTHETIC_INQUIRIES</p>
                                    </SpotlightCard>
                                </div>

                                <SpotlightCard className="p-8 rounded-[2.5rem] bg-[#0c0c0c] border border-white/5 shadow-2xl space-y-6" spotlightColor="rgba(99, 102, 241, 0.1)">
                                    <h4 className="text-[10px] font-extrabold text-white uppercase tracking-widest mb-4 flex items-center gap-3 font-plus">
                                        <Zap className="w-4 h-4 text-secondary" /> RECENT_INTELLIGENCE_LOADS
                                    </h4>
                                    <div className="space-y-4">
                                        {[
                                            { action: 'Market Deep Scan', target: 'Urdu EdTech', cost: '12 Units', status: 'Success' },
                                            { action: 'Brand Core DNA', target: 'Eco Hydration', cost: '5 Units', status: 'Success' },
                                            { action: 'Ad Vector Launch', target: 'Bamboo Bottles', cost: '8 Units', status: 'Success' },
                                        ].map((log, i) => (
                                            <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-2xl border border-white/5 group hover:bg-white/10 transition-all cursor-default font-plus">
                                                <div className="min-w-0">
                                                    <p className="text-[10px] font-extrabold text-white uppercase">{log.action}</p>
                                                    <p className="text-[8px] text-secondary/40 font-extrabold italic mt-0.5 uppercase tracking-wider">Target: {log.target}</p>
                                                </div>
                                                <div className="text-right shrink-0">
                                                    <p className="text-[10px] font-extrabold text-secondary">{log.cost}</p>
                                                    <p className="text-[8px] text-emerald-500 font-extrabold uppercase tracking-widest mt-0.5">{log.status}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </SpotlightCard>
                            </motion.div>
                        )}

                        {activeTab === 'subscription' && (
                            <motion.div
                                key="subscription"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-8"
                            >
                                <SpotlightCard className="p-10 rounded-[2.5rem] bg-card border-2 border-primary/20 shadow-2xl shadow-primary/10 relative overflow-hidden group" spotlightColor="rgba(59, 130, 246, 0.05)">
                                    <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:scale-110 transition-transform duration-1000">
                                        <Crown className="w-48 h-48 text-primary" />
                                    </div>
                                    <div className="relative z-10 space-y-6">
                                        <div className="flex items-center justify-between flex-wrap gap-6">
                                            <div className="space-y-2">
                                                <div className="px-4 py-1.5 bg-secondary/10 rounded-full border border-secondary/20 inline-flex items-center gap-2">
                                                    <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                                                    <span className="text-[10px] font-extrabold text-secondary uppercase tracking-[0.2em] font-plus">CURRENT_PROTOCOL</span>
                                                </div>
                                                <h3 className="text-4xl font-extrabold text-white uppercase italic tracking-tighter font-plus">{status?.tier.toUpperCase()} TIER</h3>
                                            </div>
                                            <div className="md:text-right font-plus">
                                                <p className="text-4xl font-extrabold text-white italic tracking-tighter">
                                                    {status?.tier === 'admin' ? 'ROOT' : status?.tier === 'pro' ? '$49.00' : '$0.00'}
                                                </p>
                                                <p className="text-[9px] text-secondary/40 font-extrabold uppercase tracking-widest mt-1">
                                                    {status?.tier === 'admin' ? 'LIFETIME_BYPASS' : 'PER_MONTH (EXCL_TAX)'}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="p-6 rounded-[2rem] bg-black/40 border border-white/5 space-y-4">
                                            <div className="flex items-center justify-between">
                                                <h4 className="text-[9px] font-extrabold text-secondary/40 uppercase tracking-widest italic font-plus">GENERATED_ACTIVATION_CODES</h4>
                                                <Lock className="w-3 h-3 text-secondary/20" />
                                            </div>
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-plus">
                                                <div className="p-4 bg-indigo-500/5 rounded-2xl border border-indigo-500/10 flex items-center justify-between group/code cursor-help" title="Copy for Admin Level Access">
                                                    <div className="space-y-1">
                                                        <p className="text-[8px] font-extrabold text-indigo-400 uppercase tracking-widest">ADMIN_TIER_BYPASS</p>
                                                        <p className="text-sm font-extrabold text-white italic tracking-widest">BIZ-ADMIN-ACCESS</p>
                                                    </div>
                                                    <Button variant="ghost" size="icon" className="w-8 h-8 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => navigator.clipboard.writeText('BIZ-ADMIN-ACCESS')}>
                                                        <Check className="w-3.5 h-3.5" />
                                                    </Button>
                                                </div>
                                                <div className="p-4 bg-emerald-500/5 rounded-2xl border border-emerald-500/10 flex items-center justify-between group/code cursor-help" title="Copy for Pro Level Access">
                                                    <div className="space-y-1">
                                                        <p className="text-[8px] font-extrabold text-emerald-400 uppercase tracking-widest">PRO_TIER_BYPASS</p>
                                                        <p className="text-sm font-extrabold text-white italic tracking-widest">BIZ-PRO-2026</p>
                                                    </div>
                                                    <Button variant="ghost" size="icon" className="w-8 h-8 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => navigator.clipboard.writeText('BIZ-PRO-2026')}>
                                                        <Check className="w-3.5 h-3.5" />
                                                    </Button>
                                                </div>
                                            </div>
                                            <p className="text-[9px] font-extrabold text-white/20 italic text-center uppercase font-plus tracking-wider">Codes generated for evaluation and testing purposes.</p>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-white/10 font-plus">
                                            <div className="space-y-4">
                                                <p className="text-[9px] font-extrabold text-secondary/40 uppercase tracking-widest">BILLED_TO</p>
                                                <div className="flex items-center gap-4">
                                                    <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-secondary">
                                                        <CreditCard className="w-6 h-6" />
                                                    </div>
                                                    <div>
                                                        <p className="text-sm font-extrabold text-white uppercase italic tracking-tighter">VISA •••• 4242</p>
                                                        <p className="text-[9px] text-secondary/40 font-extrabold italic uppercase mt-1">NEXT_CHARGE: NEXT_MONTH</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center md:justify-end gap-3 flex-wrap">
                                                <Button variant="outline" className="h-14 px-8 rounded-2xl border-white/10 font-extrabold uppercase tracking-widest text-[10px] bg-white/5 hover:bg-white/10 transition-all">MANAGE_BILLING</Button>
                                                <Button className="h-14 px-10 rounded-2xl bg-secondary text-white hover:bg-secondary/90 font-extrabold uppercase tracking-widest text-[10px] transition-all shadow-[0_0_20px_rgba(14,165,233,0.1)]">MODIFY_PLAN</Button>
                                            </div>
                                        </div>
                                    </div>
                                </SpotlightCard>

                                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-plus">
                                    {[
                                        { title: 'AI LOGIC CORE', value: 'UNLIMITED', icon: Zap },
                                        { title: 'GLOBAL DATABASES', icon: Globe, value: 'ALL SECTORS' },
                                        { title: 'EXPORT CONTROL', icon: BarChart3, value: 'RAW_DATA_SYNC' },
                                    ].map((feat, i) => (
                                        <div key={i} className="p-6 rounded-[2rem] bg-[#0c0c0c] border border-white/5 space-y-4 group hover:border-secondary/20 transition-all">
                                            <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center text-secondary border border-secondary/20">
                                                <feat.icon className="w-5 h-5" />
                                            </div>
                                            <div>
                                                <p className="text-[9px] font-extrabold text-secondary/40 uppercase tracking-widest">{feat.title}</p>
                                                <p className="text-lg font-extrabold text-white italic tracking-tighter">{feat.value}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {activeTab === 'security' && (
                            <motion.div
                                key="security"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="space-y-8"
                            >
                                <SpotlightCard className="p-8 rounded-[2.5rem] bg-[#0c0c0c] border border-white/5 shadow-2xl space-y-8" spotlightColor="rgba(244, 63, 94, 0.1)">
                                    <div className="flex items-center gap-4 border-b border-white/5 pb-8">
                                        <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-500">
                                            <Shield className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-extrabold text-white uppercase italic tracking-tighter font-plus">Security Protocols</h3>
                                            <p className="text-[9px] font-extrabold text-red-500/40 tracking-widest uppercase font-plus">Encryption: Shield v4 Active</p>
                                        </div>
                                    </div>

                                    <div className="space-y-8 max-w-xl font-plus">
                                        <div className="space-y-4">
                                            <label className="text-[9px] font-extrabold text-secondary/60 uppercase tracking-[0.3em] ml-1">CURRENT_PASSWORD</label>
                                            <div className="relative group/input">
                                                <Input type="password" value="••••••••" disabled className="h-14 bg-black/40 border-white/5 rounded-2xl font-extrabold tracking-[0.5em] italic text-white/5 px-6 cursor-not-allowed" />
                                                <Lock className="absolute right-6 top-1/2 -translate-y-1/2 w-4 h-4 text-white/5" />
                                            </div>
                                        </div>

                                        <div className="space-y-4 flex flex-col sm:flex-row gap-4">
                                            <Button variant="outline" className="flex-1 h-14 rounded-2xl border-white/10 bg-white/5 hover:bg-white/10 font-extrabold uppercase tracking-widest text-[10px] transition-all">UPDATE_CREDENTIALS</Button>
                                            <Button variant="ghost" className="flex-1 h-14 rounded-2xl text-red-500/40 hover:text-red-500 hover:bg-red-500/5 font-extrabold uppercase tracking-widest text-[10px] transition-all">REQUEST_PURGE</Button>
                                        </div>
                                    </div>
                                </SpotlightCard>

                                <div className="p-8 rounded-[2.5rem] bg-indigo-500/5 border border-indigo-500/10 flex items-center gap-6 font-plus">
                                    <div className="w-14 h-14 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400 shrink-0 border border-indigo-500/20 shadow-2xl shadow-indigo-500/10">
                                        <Check className="w-6 h-6" />
                                    </div>
                                    <div className="space-y-1">
                                        <h4 className="text-sm font-extrabold text-white uppercase italic tracking-tighter">Two-Factor Encryption Active</h4>
                                        <p className="text-[11px] text-white/40 font-extrabold italic leading-relaxed uppercase tracking-wider font-outfit">Your account is currently protected by biometric and multi-factor authentication systems.</p>
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
