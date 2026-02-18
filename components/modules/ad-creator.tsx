'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Target,
    TrendingUp,
    Copy,
    Megaphone,
    Hash,
    Users,
    Zap,
    DollarSign,
    MoveRight,
    Sparkles,
    Activity,
    Gamepad2,
    ShieldAlert
} from 'lucide-react';
import { NeuralArcade } from '@/components/shared/neural-arcade';
import { CustomSelect } from '@/components/ui/select';
import { SpotlightCard } from '@/components/react-bits';
import { motion, AnimatePresence } from 'framer-motion';
import { SessionManager } from '@/lib/session';
import { checkRequestStatus, incrementRequests } from '@/lib/credits';
import { useNotifications } from '@/components/shared/notification-provider';

const channelOptions = [
    { value: 'Meta (FB/IG)', label: 'Meta (FB/IG)' },
    { value: 'Google Search', label: 'Google Search' },
    { value: 'TikTok Ads', label: 'TikTok Ads' },
    { value: 'LinkedIn', label: 'LinkedIn' },
];

const currencyOptions = [
    { value: 'USD', label: 'USD ($)' },
    { value: 'EUR', label: 'EUR (€)' },
    { value: 'GBP', label: 'GBP (£)' },
    { value: 'JPY', label: 'JPY (¥)' },
    { value: 'CNY', label: 'CNY (¥)' },
    { value: 'CAD', label: 'CAD ($)' },
    { value: 'AUD', label: 'AUD ($)' },
    { value: 'PKR', label: 'PKR (₨)' },
    { value: 'INR', label: 'INR (₹)' },
    { value: 'AED', label: 'AED (د.إ)' },
    { value: 'SAR', label: 'SAR (﷼)' },
    { value: 'BRL', label: 'BRL (R$)' },
    { value: 'ZAR', label: 'ZAR (R)' },
    { value: 'TRY', label: 'TRY (₺)' },
    { value: 'RUB', label: 'RUB (₽)' },
];

export function AdCreator() {
    const [form, setForm] = useState({ product: '', channel: 'Meta (FB/IG)', budget: '500', currency: 'USD', goal: 'Sales/Conversions' });
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [showGame, setShowGame] = useState(false);
    const { addNotification } = useNotifications();

    useEffect(() => {
        const savedCurrency = localStorage.getItem('currency');
        if (savedCurrency) setForm(prev => ({ ...prev, currency: savedCurrency }));

        const context = SessionManager.getContext();
        if (context.lastProduct && !form.product) {
            setForm(prev => ({ ...prev, product: context.lastProduct }));
        }
    }, []);

    const handleGenerate = async () => {
        if (!form.product) return;

        const { canRequest, message } = checkRequestStatus();
        if (!canRequest) {
            addNotification('Limit Reached', message || 'You have reached your request limit.', 'error');
            return;
        }

        setLoading(true);
        const fullPrompt = `Architect a high-converting ad campaign for: ${form.product}. Channel: ${form.channel}. Monthly Budget: ${form.currency} ${form.budget}. Goal: ${form.goal}. 
        CURRENCY RULE: Use ${form.currency} for all ad metrics. 
        Provide: 3 Ad Copy variations (Hook, Body, CTA), Targeting Interests/Keywords, and a Campaign Structure.`;

        try {
            const res = await fetch('/api/hunt-products', {
                method: 'POST', body: JSON.stringify({ text: fullPrompt, type: 'adArchitect' })
            });
            const data = await res.json();
            setResult(data);
            incrementRequests();
            SessionManager.setContext('lastProduct', form.product);
            addNotification('Campaign Ready', 'Ad variants generated successfully.', 'success');
        } catch (e) {
            addNotification('Sync Error', 'Unable to generate ad variations.', 'error');
        }
        setLoading(false);
    }

    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-10 pb-24 font-sans">
            {/* Header section optimized for responsive scaling */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-1">
                <div className="space-y-3">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-[1.5rem] bg-secondary/10 flex items-center justify-center border border-secondary/20 shadow-[0_0_20px_rgba(14,165,233,0.1)] group shrink-0">
                            <Megaphone className="w-7 h-7 text-secondary group-hover:-rotate-12 transition-transform" />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-white uppercase leading-none font-plus text-glow-blue">
                            AD <span className="text-secondary italic">ARCHITECT</span>
                        </h1>
                    </div>
                    <p className="text-sm md:text-base lg:text-lg text-muted-foreground font-medium italic max-w-xl opacity-80 leading-relaxed font-outfit">
                        Establish high-converting ad protocols and isolate high-affinity target segments.
                    </p>
                </div>
                <div className="flex gap-3 shrink-0">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setShowGame(true)}
                        className="w-12 h-12 rounded-[1.25rem] bg-secondary/5 border border-secondary/10 hover:bg-secondary hover:text-white transition-all shadow-lg shadow-secondary/5"
                        title="Open Neural Arcade"
                    >
                        <Gamepad2 className="w-6 h-6" />
                    </Button>
                    <div className="px-5 py-2.5 rounded-full bg-secondary/10 border border-secondary/20 flex items-center gap-3 shadow-lg shadow-secondary/5">
                        <Activity className="w-4 h-4 text-secondary animate-pulse" />
                        <span className="text-[10px] font-black text-secondary uppercase tracking-[0.2em] font-plus">LINK_ESTABLISHED</span>
                    </div>
                </div>
            </div>

            {/* Command Center - Elevated to Top */}
            <SpotlightCard className="relative z-[60] border-white/5 bg-[#0c0c0c] shadow-22xl rounded-[3.5rem] overflow-visible backdrop-blur-3xl" spotlightColor="rgba(14, 165, 233, 0.1)">
                <div className="p-8 md:p-12 space-y-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                        <div className="lg:col-span-5 space-y-4">
                            <label className="text-[10px] font-black text-secondary/40 uppercase tracking-[0.4em] ml-1 font-plus">PRODUCT_OR_SERVICE</label>
                            <div className="relative group">
                                <Target className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary/40 group-focus-within:text-secondary transition-colors" />
                                <Input
                                    placeholder="What are you promoting?"
                                    value={form.product}
                                    onChange={e => setForm({ ...form, product: e.target.value })}
                                    className="pl-16 bg-black/40 h-16 md:h-20 rounded-[1.5rem] md:rounded-[2.5rem] border-white/5 font-black text-sm md:text-base tracking-widest shadow-inner focus:ring-1 focus:ring-secondary/20 transition-all placeholder:text-white/10 font-plus"
                                />
                            </div>
                        </div>
                        <div className="lg:col-span-3 space-y-4">
                            <label className="text-[10px] font-black text-secondary/40 uppercase tracking-[0.4em] ml-1 font-plus">AD_CHANNEL_SELECTOR</label>
                            <CustomSelect options={channelOptions} value={form.channel} onChange={val => setForm({ ...form, channel: val })} triggerClassName="bg-black/40 border-white/5 h-16 md:h-20 rounded-[1.5rem] md:rounded-[2.5rem] font-black text-sm md:text-base font-plus" />
                        </div>
                        <div className="lg:col-span-4">
                            <Button
                                onClick={handleGenerate}
                                disabled={loading || !form.product}
                                className="w-full bg-secondary hover:bg-secondary/90 text-white font-black uppercase tracking-[0.2em] h-16 md:h-20 rounded-[1.5rem] md:rounded-[3rem] shadow-[0_0_30px_rgba(14,165,233,0.3)] group active:scale-95 transition-all text-[11px] md:text-sm relative overflow-hidden font-plus"
                            >
                                <AnimatePresence mode="wait">
                                    {loading ? (
                                        <motion.span key="loading" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-center gap-4 relative z-10">
                                            <div className="w-5 h-5 md:w-6 md:h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            SYNCING_CHANNELS...
                                        </motion.span>
                                    ) : (
                                        <motion.span key="idle" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-center gap-3 relative z-10">
                                            EXECUTE_RESEARCH <MoveRight className="w-6 h-6 group-hover:translate-x-3 transition-transform duration-500" />
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                                {loading && (
                                    <motion.div
                                        className="absolute bottom-0 left-0 h-1 bg-white/20"
                                        initial={{ width: "0%" }}
                                        animate={{ width: "100%" }}
                                        transition={{ duration: 15, ease: "linear" }}
                                    />
                                )}
                            </Button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-10 border-t border-white/5">
                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-secondary/40 uppercase tracking-[0.4em] ml-1 font-plus">CURRENCY</label>
                            <CustomSelect
                                options={currencyOptions}
                                value={form.currency}
                                onChange={val => setForm({ ...form, currency: val })}
                                triggerClassName="bg-black/20 border-white/5 h-14 rounded-2xl font-black text-[11px] font-plus"
                            />
                        </div>
                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-secondary/40 uppercase tracking-[0.4em] ml-1 font-plus">MONTHLY_BUDGET</label>
                            <div className="relative">
                                <DollarSign className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary/40 font-plus" />
                                <Input
                                    placeholder="500"
                                    value={form.budget}
                                    onChange={e => setForm({ ...form, budget: e.target.value })}
                                    className="pl-12 bg-black/20 h-14 rounded-2xl border-white/5 font-black text-[11px] shadow-sm font-plus"
                                />
                            </div>
                        </div>
                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-secondary/40 uppercase tracking-[0.4em] ml-1 font-plus">CAMPAIGN_GOAL</label>
                            <div className="px-5 py-4 bg-secondary/5 rounded-2xl border border-secondary/10 flex items-center justify-center">
                                <span className="text-[10px] font-black text-secondary uppercase tracking-[0.2em] font-plus">{form.goal}</span>
                            </div>
                        </div>
                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-secondary/40 uppercase tracking-[0.4em] ml-1 font-plus">NODE_STATUS</label>
                            <div className="px-5 py-4 bg-emerald-500/5 rounded-2xl border border-emerald-500/10 flex items-center justify-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                <span className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.2em] font-plus">SYSTEM_READY</span>
                            </div>
                        </div>
                    </div>
                </div>
            </SpotlightCard>

            {/* Results Section - Now below Command Center */}
            <div className="relative min-h-[500px]">
                <AnimatePresence mode="wait">
                    {showGame && (
                        <NeuralArcade onExit={() => setShowGame(false)} className="rounded-[4.5rem]" />
                    )}

                    {result && !showGame ? (
                        <motion.div
                            key="results"
                            initial={{ opacity: 0, scale: 0.98, y: 30 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="space-y-14"
                        >
                            {/* ... result content remains the same but within this vertical flow ... */}
                            {result.error ? (
                                <SpotlightCard className="p-16 rounded-[4rem] bg-red-500/10 border border-red-500/20 shadow-22xl flex flex-col items-center justify-center text-center py-24" spotlightColor="rgba(239, 68, 68, 0.1)">
                                    <div className="w-24 h-24 rounded-full bg-red-500/10 flex items-center justify-center mb-10 shadow-lg shadow-red-500/10">
                                        <ShieldAlert className="w-12 h-12 text-red-500" />
                                    </div>
                                    <h3 className="text-4xl font-black text-white uppercase tracking-tighter mb-4 font-plus text-glow-red">Sync Failed</h3>
                                    <p className="text-xl text-muted-foreground font-medium max-w-lg mx-auto leading-relaxed font-outfit uppercase tracking-tight">{result.details || result.message || "Failed to create ads. Please check your connection and try again."}</p>
                                    <Button
                                        onClick={() => setResult(null)}
                                        className="mt-12 bg-red-500 hover:bg-red-600 text-white font-black h-16 px-12 rounded-[1.5rem] font-plus uppercase tracking-[0.2em] shadow-xl shadow-red-500/20 active:scale-95 transition-all"
                                    >
                                        Restart Sequence
                                    </Button>
                                </SpotlightCard>
                            ) : (
                                <>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                        <SpotlightCard className="p-10 bg-[#0c0c0c] border border-white/5 shadow-22xl rounded-[3rem] flex flex-col items-center justify-center text-center group" spotlightColor="rgba(14, 165, 233, 0.1)">
                                            <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.4em] mb-4 font-plus">CTR_FORECAST</p>
                                            <p className="text-5xl font-black text-secondary tracking-tighter italic group-hover:scale-110 transition-transform font-plus text-glow-blue">{result.estimatedClicks || "4.1%"}</p>
                                        </SpotlightCard>
                                        <SpotlightCard className="p-10 bg-[#0c0c0c] border border-white/5 shadow-22xl rounded-[3rem] flex flex-col items-center justify-center text-center group" spotlightColor="rgba(14, 165, 233, 0.1)">
                                            <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.4em] mb-4 font-plus">ESTIMATED_RESULT</p>
                                            <p className="text-5xl font-black text-white tracking-tighter italic group-hover:scale-110 transition-transform font-plus">{result.conversionRate || "3.2%"}</p>
                                        </SpotlightCard>
                                        <SpotlightCard className="p-10 bg-secondary border-none shadow-[0_0_50px_rgba(14,165,233,0.3)] rounded-[3rem] flex flex-col items-center justify-center text-center text-white group relative overflow-hidden">
                                            <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                            <p className="text-[10px] font-black text-white/80 uppercase tracking-[0.4em] mb-4 relative z-10 font-plus">PROJECTED_ROAS</p>
                                            <p className="text-5xl font-black tracking-tighter italic relative z-10 group-hover:scale-110 transition-transform font-plus">{result.targetROAS || "4.2x"}</p>
                                        </SpotlightCard>
                                    </div>

                                    {result.strategyOverview && (
                                        <SpotlightCard className="p-10 md:p-12 bg-secondary/5 border border-secondary/20 shadow-22xl rounded-[3.5rem] relative overflow-hidden group/vision" spotlightColor="rgba(14,165,233,0.1)">
                                            <div className="absolute -right-10 -top-10 opacity-5 group-hover/vision:scale-110 transition-transform duration-1000">
                                                <Target className="w-64 h-64 text-secondary" />
                                            </div>
                                            <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
                                                <div className="w-20 h-20 rounded-[1.5rem] bg-secondary/10 flex items-center justify-center shrink-0 border border-secondary/20 shadow-lg shadow-secondary/5">
                                                    <Sparkles className="w-10 h-10 text-secondary animate-pulse" />
                                                </div>
                                                <div className="space-y-3 text-center md:text-left">
                                                    <h3 className="text-[12px] font-black text-secondary uppercase tracking-[0.4em] font-plus">STRATEGIC_VISION</h3>
                                                    <p className="text-2xl md:text-3xl font-black text-white italic leading-tight font-plus text-glow-blue">"{result.strategyOverview}"</p>
                                                    {result.competitiveMoat && (
                                                        <div className="inline-flex px-5 py-2 bg-secondary/10 rounded-full text-[10px] font-black text-secondary uppercase tracking-widest mt-4 border border-secondary/20 font-plus shadow-sm shadow-secondary/5">
                                                            UNFAIR_ADVANTAGE: {result.competitiveMoat}
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </SpotlightCard>
                                    )}

                                    <div className="space-y-12">
                                        <div className="flex items-center justify-between px-6 border-l-4 border-secondary/40">
                                            <h3 className="text-2xl font-black text-white uppercase tracking-widest italic font-plus">CREATIVE_VARIATIONS</h3>
                                        </div>
                                        <div className="grid grid-cols-1 gap-12">
                                            {(result.adCopies || []).map((ad: any, i: number) => (
                                                <SpotlightCard key={i} className="border-white/5 bg-[#0c0c0c] shadow-22xl rounded-[4rem] overflow-hidden" spotlightColor="rgba(14, 165, 233, 0.03)">
                                                    <div className="p-10 md:p-14">
                                                        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12 pb-12 border-b border-white/5">
                                                            <div className="inline-flex px-6 py-2.5 bg-secondary/10 rounded-full border border-secondary/20 text-[10px] font-black text-secondary uppercase tracking-[0.4em] font-plus shadow-sm shadow-secondary/5">
                                                                SEQUENCE_0{i + 1}
                                                            </div>
                                                            <div className="flex items-center gap-4">
                                                                <Button
                                                                    variant="ghost"
                                                                    size="sm"
                                                                    onClick={() => {
                                                                        navigator.clipboard.writeText(`${ad.hook}\n\n${ad.body}\n\n${ad.cta}`);
                                                                        addNotification('Sequence Copied', 'Ad variation stored to clipboard.', 'success');
                                                                    }}
                                                                    className="text-white/40 hover:text-white font-black uppercase tracking-widest text-[10px] h-14 rounded-full border border-white/5 px-8 font-plus group bg-black/20 hover:bg-secondary/10 transition-all"
                                                                >
                                                                    <Copy className="w-4 h-4 mr-3 group-hover:scale-110 transition-transform" /> CLONE_PROTOCOL
                                                                </Button>
                                                            </div>
                                                        </div>
                                                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                                                            <div className="lg:col-span-8 space-y-12">
                                                                <div className="p-10 bg-secondary/5 rounded-[2.5rem] border border-secondary/20 relative group/hook shadow-inner">
                                                                    <div className="absolute top-0 right-0 p-10 opacity-5 group-hover/hook:rotate-12 transition-transform duration-700">
                                                                        <Zap className="w-20 h-20 text-secondary" />
                                                                    </div>
                                                                    <p className="text-[10px] font-black text-secondary uppercase tracking-[0.4em] mb-6 flex items-center gap-3 font-plus">
                                                                        <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" /> HOOK_VECTOR
                                                                    </p>
                                                                    <p className="text-3xl md:text-4xl font-black text-white tracking-tight leading-tight italic font-plus">"{ad.hook}"</p>
                                                                </div>
                                                                <div className="space-y-6 px-4">
                                                                    <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.5em] font-plus">BODY_NARRATIVE</p>
                                                                    <p className="text-xl md:text-2xl font-medium text-white/60 leading-relaxed italic whitespace-pre-wrap font-outfit">"{ad.body}"</p>
                                                                </div>
                                                            </div>
                                                            <div className="lg:col-span-4 flex flex-col justify-center">
                                                                <div className="p-10 bg-white/[0.02] border border-white/5 rounded-[3rem] text-center space-y-10 shadow-inner">
                                                                    <div className="space-y-4">
                                                                        <p className="text-[10px] font-black text-secondary/40 uppercase tracking-[0.4em] font-plus">CONVERSION_TRIGGER</p>
                                                                        <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
                                                                            <motion.div
                                                                                initial={{ width: 0 }}
                                                                                animate={{ width: "85%" }}
                                                                                transition={{ duration: 1.5, delay: 0.5 }}
                                                                                className="h-full bg-secondary shadow-[0_0_10px_rgba(14,165,233,0.5)]"
                                                                            />
                                                                        </div>
                                                                        <p className="text-2xl font-black text-white uppercase tracking-tight italic font-plus leading-none">"{ad.cta}"</p>
                                                                    </div>
                                                                    <Button
                                                                        onClick={() => {
                                                                            navigator.clipboard.writeText(`${ad.hook}\n\n${ad.body}\n\n${ad.cta}`);
                                                                            addNotification('Sequence Copied', 'Ad variation stored to clipboard.', 'success');
                                                                        }}
                                                                        className="w-full bg-secondary hover:bg-secondary/90 text-white font-black uppercase text-[11px] tracking-[0.2em] h-16 rounded-[1.5rem] shadow-xl shadow-secondary/20 font-plus active:scale-95 transition-all"
                                                                    >
                                                                        DEPLOY_ASSETS
                                                                    </Button>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </SpotlightCard>
                                            ))}
                                        </div>
                                    </div>

                                    <SpotlightCard className="border-white/5 bg-[#0c0c0c] shadow-22xl rounded-[3.5rem] overflow-hidden" spotlightColor="rgba(14, 165, 233, 0.05)">
                                        <div className="p-10 md:p-14 space-y-12">
                                            <div className="flex items-center gap-5 border-l-4 border-secondary/40 px-6">
                                                <Target className="w-7 h-7 text-secondary" />
                                                <h4 className="text-2xl font-black text-white uppercase tracking-widest italic font-plus">TARGETING_MATRIX</h4>
                                            </div>
                                            <div className="grid grid-cols-1 md:grid-cols-3 gap-14 font-plus">
                                                <div className="space-y-8">
                                                    <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.5em] flex items-center gap-4 font-plus">
                                                        <Users className="w-5 h-5 text-secondary/40" /> INTEREST_NODES
                                                    </p>
                                                    <div className="flex flex-wrap gap-3">
                                                        {(result.targeting?.interests || []).map((tag: string, i: number) => (
                                                            <span key={i} className="px-5 py-2.5 bg-secondary/10 text-secondary text-[10px] font-black rounded-xl border border-secondary/20 uppercase tracking-tight font-plus shadow-sm shadow-secondary/5">
                                                                {tag}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                                <div className="space-y-8">
                                                    <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.5em] flex items-center gap-4 font-plus">
                                                        <Hash className="w-5 h-5 text-secondary/40" /> KEYWORD_PULSE
                                                    </p>
                                                    <div className="flex flex-wrap gap-3">
                                                        {(result.targeting?.keywords || []).map((tag: string, i: number) => (
                                                            <span key={i} className="px-5 py-2.5 bg-white/5 text-white/40 text-[10px] font-black rounded-xl border border-white/10 uppercase tracking-tight font-plus">
                                                                {tag}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                                <div className="space-y-8">
                                                    <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.5em] flex items-center gap-4 font-plus">
                                                        <Zap className="w-5 h-5 text-secondary/40" /> PSYCHOGRAPHICS
                                                    </p>
                                                    <div className="flex flex-wrap gap-3">
                                                        {(result.targeting?.psychographics || []).map((tag: string, i: number) => (
                                                            <span key={i} className="px-5 py-2.5 bg-secondary/10 text-secondary text-[10px] font-black rounded-xl border border-secondary/20 uppercase tracking-tight italic font-plus shadow-sm shadow-secondary/5">
                                                                {tag}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </SpotlightCard>
                                </>
                            )}
                        </motion.div>
                    ) : (
                        !showGame && !loading && (
                            <motion.div
                                key="empty"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="min-h-[500px] py-12 flex flex-col items-center justify-center text-center p-8 sm:p-12 bg-black/40 border border-white/10 rounded-[3rem] relative overflow-hidden group shadow-2xl"
                            >
                                <div className="absolute inset-0 cyber-grid opacity-10" />
                                <div className="w-32 h-32 rounded-[2.5rem] bg-secondary/5 flex items-center justify-center mb-10 shadow-inner border border-secondary/20 group-hover:border-secondary transition-all duration-700">
                                    <Megaphone className="w-14 h-14 text-secondary/20 group-hover:text-secondary transition-colors" />
                                </div>
                                <h3 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter mb-6 italic leading-none font-plus text-glow-blue">TERMINAL_IDLE</h3>
                                <p className="text-lg md:text-xl text-muted-foreground font-black uppercase tracking-[0.2em] max-w-sm leading-relaxed opacity-60 font-outfit">
                                    "Establish high-converting ad protocols by synchronizing your campaign parameters."
                                </p>
                            </motion.div>
                        )
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
}
