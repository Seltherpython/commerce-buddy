'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
    ShoppingBag,
    TrendingUp,
    Search,
    Copy,
    Calculator,
    Sparkles,
    Banknote,
    ArrowRight,
    Info,
    AlertTriangle,
    CheckCircle2,
    Activity,
    Radar,
    Target,
    Zap,
    MoveRight,
    ShieldCheck,
    Clock,
    Users,
    Gamepad2
} from 'lucide-react';
import { NeuralArcade } from '@/components/shared/neural-arcade';
import { CustomSelect } from '@/components/ui/select';
import { SpotlightCard, GradientText, AnimatedCounter, ShinyText, DecryptedText } from '@/components/react-bits';
import { SessionManager } from '@/lib/session';
import { cn } from '@/lib/utils';
import { motion, AnimatePresence } from 'framer-motion';
import { checkRequestStatus, incrementRequests } from '@/lib/credits';
import { useNotifications } from '@/components/shared/notification-provider';

function ProfitAnalysis({ sellingPrice, cost, margin, roi, priceSource, startupCost, riskLevel, riskExplanation }: { sellingPrice: string; cost: string; margin: string; roi: string; priceSource?: string; startupCost?: string; riskLevel?: string; riskExplanation?: string }) {
    const riskColor = riskLevel === 'Low' ? 'emerald' : riskLevel === 'High' ? 'red' : 'amber';
    return (
        <div className="mt-4 p-8 sm:p-10 bg-[#0c0c0c] rounded-[3.5rem] border border-white/5 text-foreground space-y-8 shadow-22xl relative overflow-hidden group/profit">
            <div className="absolute inset-0 bg-secondary/5 opacity-0 group-hover/profit:opacity-100 transition-opacity duration-1000" />
            <div className="flex justify-between items-center relative z-10">
                <h4 className="text-[11px] font-black text-secondary uppercase tracking-[0.4em] flex items-center gap-4 font-plus">
                    <Calculator className="w-5 h-5" /> PROFIT_BREAKDOWN
                </h4>
                <div className="px-4 py-1.5 bg-secondary/10 text-secondary text-[10px] font-black rounded-full border border-secondary/20 uppercase tracking-widest italic font-plus">VERIFIED</div>
            </div>
            <div className="grid grid-cols-2 gap-5 relative z-10">
                <div className="p-6 bg-white/5 rounded-3xl border border-white/5 group hover:border-secondary/30 transition-all font-plus shadow-inner">
                    <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mb-2">SELLING_PRICE</p>
                    <p className="text-xl font-black text-white italic break-words">{sellingPrice}</p>
                </div>
                <div className="p-6 bg-white/5 rounded-3xl border border-white/5 group hover:border-secondary/30 transition-all font-plus shadow-inner">
                    <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.2em] mb-2">YOUR_COST</p>
                    <p className="text-xl font-black text-white italic break-words">{cost}</p>
                </div>
            </div>
            {priceSource && (
                <div className="px-5 py-3 bg-secondary/5 rounded-2xl border border-secondary/10 flex items-center gap-3 relative z-10">
                    <Info className="w-4 h-4 text-secondary shrink-0" />
                    <p className="text-[11px] font-black text-secondary/60 italic font-plus uppercase tracking-wider">Price Source: {priceSource}</p>
                </div>
            )}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-8 pt-8 border-t border-white/5 font-plus font-black relative z-10">
                <div className="text-center sm:text-left w-full sm:w-auto">
                    <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] mb-2">PROFIT_PER_SALE</p>
                    <p className="text-4xl font-black text-emerald-500 tracking-tighter italic text-glow-emerald">{margin}</p>
                </div>
                <div className="text-center sm:text-right w-full sm:w-auto">
                    <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.3em] mb-2">ROI_ESTIMATE</p>
                    <p className="text-4xl font-black text-secondary tracking-tighter italic text-glow-blue">{roi}</p>
                </div>
            </div>
            {(startupCost || riskLevel) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-6 border-t border-white/5 relative z-10">
                    {startupCost && (
                        <div className="p-5 bg-purple-500/5 rounded-2xl border border-purple-500/10 font-plus shadow-inner">
                            <p className="text-[10px] font-black text-purple-500 uppercase tracking-widest mb-2">STARTUP_CAPITAL</p>
                            <p className="text-base font-black text-white italic">{startupCost}</p>
                        </div>
                    )}
                    {riskLevel && (
                        <div className={`p-5 bg-${riskColor}-500/5 rounded-2xl border border-${riskColor}-500/10 font-plus shadow-inner`}>
                            <p className={`text-[10px] font-black text-${riskColor}-500 uppercase tracking-widest mb-2`}>RISK_LEVEL: {riskLevel}</p>
                            <p className="text-[11px] font-bold text-white/40 italic leading-relaxed font-outfit uppercase tracking-tight">{riskExplanation || 'Risk assessment based on market data.'}</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

const platformOptions = [
    { value: 'TikTok Shop', label: 'TikTok Shop' },
    { value: 'Amazon FBA', label: 'Amazon FBA' },
    { value: 'Shopify Dropshipping', label: 'Shopify Dropshipping' },
    { value: 'Etsy Handmade', label: 'Etsy Handmade' },
    { value: 'Daraz', label: 'Daraz' },
];

const countryMapping: Record<string, { value: string; label: string }[]> = {
    'TikTok Shop': [
        { value: 'USA', label: 'United States' },
        { value: 'UK', label: 'United Kingdom' },
        { value: 'Indonesia', label: 'Indonesia' },
        { value: 'Vietnam', label: 'Vietnam' },
        { value: 'Thailand', label: 'Thailand' },
    ],
    'Amazon FBA': [
        { value: 'USA', label: 'United States' },
        { value: 'UK', label: 'United Kingdom' },
        { value: 'Germany', label: 'Germany' },
        { value: 'Japan', label: 'Japan' },
        { value: 'UAE', label: 'UAE' },
    ],
    'Shopify Dropshipping': [
        { value: 'Global', label: 'Global' },
        { value: 'USA', label: 'United States' },
        { value: 'UK', label: 'United Kingdom' },
        { value: 'Canada', label: 'Canada' },
        { value: 'Australia', label: 'Australia' },
    ],
    'Etsy Handmade': [
        { value: 'USA', label: 'United States' },
        { value: 'UK', label: 'United Kingdom' },
        { value: 'Canada', label: 'Canada' },
        { value: 'Australia', label: 'Australia' },
    ],
    'Daraz': [
        { value: 'Pakistan', label: 'Pakistan' },
        { value: 'Bangladesh', label: 'Bangladesh' },
        { value: 'Sri Lanka', label: 'Sri Lanka' },
        { value: 'Nepal', label: 'Nepal' },
        { value: 'Myanmar', label: 'Myanmar' },
    ],
};

const currencyOptions = [
    { value: 'USD', label: '$ USD' },
    { value: 'EUR', label: '€ EUR' },
    { value: 'GBP', label: '£ GBP' },
    { value: 'JPY', label: '¥ JPY' },
    { value: 'CNY', label: '¥ CNY' },
    { value: 'CAD', label: '$ CAD' },
    { value: 'AUD', label: '$ AUD' },
    { value: 'PKR', label: '₨ PKR' },
    { value: 'INR', label: '₹ INR' },
    { value: 'AED', label: 'د.إ AED' },
    { value: 'SAR', label: '﷼ SAR' },
    { value: 'BRL', label: 'R$ BRL' },
    { value: 'ZAR', label: 'R ZAR' },
    { value: 'TRY', label: '₺ TRY' },
    { value: 'RUB', label: '₽ RUB' }
];

const countOptions = [
    { value: '3', label: '3 Products' },
    { value: '5', label: '5 Products' },
    { value: '10', label: '10 Products' },
    { value: '20', label: '20 Products' },
];

export function ProductHunter() {
    const [form, setForm] = useState({
        niche: '',
        budget: '',
        currency: 'PKR',
        platform: 'Daraz',
        country: 'Pakistan',
        count: '5',
        timeRange: '1 month'
    });
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [showGame, setShowGame] = useState(false);
    const { addNotification } = useNotifications();

    useEffect(() => {
        const savedCurrency = localStorage.getItem('currency');
        if (savedCurrency) setForm(prev => ({ ...prev, currency: savedCurrency }));

        // Sync with global session context
        const context = SessionManager.getContext();
        if (context.lastNiche && !form.niche) {
            setForm(prev => ({ ...prev, niche: context.lastNiche }));
        }
    }, []);

    const handlePlatformChange = (val: string) => {
        const firstCountry = countryMapping[val]?.[0]?.value || '';
        setForm({ ...form, platform: val, country: firstCountry });
    };

    const handleHunt = async () => {
        if (!form.niche) return;

        const { canRequest, message } = checkRequestStatus();
        if (!canRequest) {
            addNotification('Limit Reached', message || 'You have reached your request limit for today.', 'error');
            return;
        }

        setLoading(true);
        setResult(null);
        const gameTimer = setTimeout(() => setShowGame(true), 100);

        const fullPrompt = `Hunt for ${form.count} products in the "${form.niche}" niche. 
        Context:
        - Platform: ${form.platform}
        - Country: ${form.country}
        - Budget limit: ${form.budget || 'Open'} ${form.currency}
        - Currency: ${form.currency}.
        
        CRITICAL BUDGET CONSTRAINT: 
        You MUST ONLY suggest products where the 'startupCost' (10 units + shipping + PKR 2000 ads) is LESS than or equal to ${form.budget || '50,000'} ${form.currency}.
        If the 'startupCost' exceeds the budget, the product is INVALID.
        
        CRITICAL: Every monetary value (Selling Price, Cost, Profit) MUST be in ${form.currency}. Use correct localized symbols (e.g., PKR, AED).`;

        try {
            const res = await fetch('/api/hunt-products', {
                method: 'POST', body: JSON.stringify({
                    text: fullPrompt,
                    type: 'productHunter',
                    directQuery: form.niche
                })
            });
            const data = await res.json();
            setResult(data);

            // Increment request count
            incrementRequests();

            // Update session context for other tools
            SessionManager.setContext('lastNiche', form.niche);
            if (data.products && data.products.length > 0) {
                SessionManager.setContext('lastProduct', data.products[0].name);
            }
        } catch (e) {
            console.error(e);
        } finally {
            clearTimeout(gameTimer);
            setShowGame(false);
            setLoading(false);
        }
    }

    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-10 pb-24 h-full font-sans text-foreground relative">
            {/* Header Optimized - Elite HUD Style */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-1">
                <div className="space-y-3">
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-[1.5rem] bg-secondary/10 flex items-center justify-center border border-secondary/20 shadow-[0_0_20px_rgba(14,165,233,0.1)] group shrink-0">
                            <Radar className="w-7 h-7 text-secondary group-hover:rotate-90 transition-transform duration-700" />
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-white uppercase leading-none font-plus">
                            TREND <span className="text-secondary italic text-glow-blue">FINDER</span>
                        </h1>
                    </div>
                    <p className="text-sm md:text-base lg:text-lg text-muted-foreground font-medium italic opacity-80 max-w-xl leading-relaxed font-outfit">
                        Identify high-velocity consumer shifts and isolate winning retail opportunities across global trade lanes.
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
                        <span className="text-[10px] font-black text-secondary uppercase tracking-[0.2em] font-plus">LINK_SYNCHRONIZED</span>
                    </div>
                </div>
            </div>

            {/* Horizontal Command Center */}
            <SpotlightCard className="relative z-[60] border-white/5 bg-[#0c0c0c] shadow-22xl rounded-[3.5rem] overflow-visible backdrop-blur-3xl" spotlightColor="rgba(14, 165, 233, 0.1)">
                <div className="p-8 md:p-12 space-y-10">
                    {/* Primary Search Hub */}
                    <div className="flex flex-col lg:flex-row items-center gap-8 md:gap-10">
                        <div className="flex-1 w-full relative group">
                            <Search className="absolute left-7 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary/40 group-focus-within:text-secondary transition-colors" />
                            <Input
                                placeholder="INPUT SECTOR COORDINATES..."
                                value={form.niche}
                                onChange={e => setForm({ ...form, niche: e.target.value })}
                                className="pl-16 md:pl-20 bg-black/40 h-16 md:h-20 rounded-[1.5rem] md:rounded-[2.5rem] border-white/5 font-black text-sm md:text-base tracking-[0.2em] shadow-inner focus:ring-1 focus:ring-secondary/20 transition-all placeholder:text-white/10 uppercase font-plus"
                            />
                        </div>

                        <div className="w-full lg:w-auto">
                            <Button
                                onClick={handleHunt}
                                disabled={loading || !form.niche}
                                className="w-full lg:w-72 bg-secondary hover:bg-secondary/90 text-white font-plus font-black uppercase tracking-[0.2em] h-16 md:h-20 rounded-[1.5rem] md:rounded-[3rem] shadow-[0_0_30px_rgba(14,165,233,0.3)] group active:scale-95 transition-all text-[11px] md:text-sm relative overflow-hidden"
                            >
                                <AnimatePresence mode="wait">
                                    {loading ? (
                                        <motion.span key="loading" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-center gap-4">
                                            <div className="w-5 h-5 md:w-6 md:h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            SCANNING_NODES...
                                        </motion.span>
                                    ) : (
                                        <motion.span key="idle" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-center gap-3">
                                            DECODE_TRENDS <MoveRight className="w-6 h-6 group-hover:translate-x-3 transition-transform duration-500" />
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

                    {/* Multi-Vector Filters */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-8 pt-10 border-t border-white/5">
                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-secondary/40 uppercase tracking-[0.4em] ml-1 font-plus">PLATFORM</label>
                            <CustomSelect options={platformOptions} value={form.platform} onChange={handlePlatformChange} triggerClassName="bg-black/20 border-white/5 h-14 rounded-2xl font-black text-[11px] font-plus" />
                        </div>
                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-secondary/40 uppercase tracking-[0.4em] ml-1 font-plus">REGION</label>
                            <CustomSelect options={countryMapping[form.platform] || []} value={form.country} onChange={(val) => setForm({ ...form, country: val })} triggerClassName="bg-black/20 border-white/5 h-14 rounded-2xl font-black text-[11px] font-plus" />
                        </div>
                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-secondary/40 uppercase tracking-[0.4em] ml-1 font-plus">CURVAL</label>
                            <CustomSelect
                                options={currencyOptions}
                                value={form.currency}
                                onChange={(val) => {
                                    setForm({ ...form, currency: val });
                                    localStorage.setItem('currency', val);
                                }}
                                triggerClassName="bg-black/20 border-white/5 h-14 rounded-2xl font-black text-[11px] font-plus"
                            />
                        </div>
                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-secondary/40 uppercase tracking-[0.4em] ml-1 font-plus">HORIZON</label>
                            <CustomSelect
                                options={countOptions}
                                value={form.count}
                                onChange={(val) => setForm({ ...form, count: val })}
                                triggerClassName="bg-black/20 border-white/5 h-14 rounded-2xl font-black text-[11px] font-plus"
                            />
                        </div>
                        <div className="space-y-4">
                            <label className="text-[10px] font-black text-secondary/40 uppercase tracking-[0.4em] ml-1 font-plus">BUDGET_CAP</label>
                            <div className="relative group/input">
                                <Banknote className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-white/10 group-focus-within/input:text-secondary transition-colors" />
                                <Input
                                    placeholder="LIMIT..."
                                    value={form.budget}
                                    onChange={e => setForm({ ...form, budget: e.target.value })}
                                    className="pl-12 bg-black/20 h-14 rounded-2xl border-white/5 font-black text-[11px] shadow-sm placeholder:text-white/10 px-4 uppercase font-plus"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3 pt-6">
                        <span className="text-[10px] font-black text-white/20 uppercase tracking-[0.3em] italic mr-4 font-plus">TREND_MATRIX:</span>
                        {['Hiking Gear', 'Trail Running', 'Camping Essentials', 'Outdoor Tech'].map(tag => (
                            <button
                                key={tag}
                                onClick={() => setForm({ ...form, niche: tag })}
                                className="px-5 py-2 rounded-full bg-secondary/5 border border-secondary/10 text-[10px] font-black text-white/40 hover:text-white hover:bg-secondary/20 hover:border-secondary/50 transition-all uppercase font-plus tracking-wider"
                            >
                                {tag}
                            </button>
                        ))}
                    </div>
                </div>
            </SpotlightCard>

            <div className="relative min-h-[750px]">
                <AnimatePresence mode="wait">
                    {showGame && (
                        <NeuralArcade onExit={() => setShowGame(false)} className="rounded-[4.5rem]" />
                    )}

                    {(loading) && !showGame && (
                        <motion.div
                            key="loading-overlay"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="absolute inset-0 z-[40] flex flex-col items-center justify-center pb-40 bg-black/80 backdrop-blur-xl px-4 rounded-[2.5rem] border border-white/5"
                        >
                            <div className="text-center mb-8 relative z-10">
                                <h2 className="text-3xl md:text-5xl font-extrabold text-white uppercase tracking-tighter mb-4 font-plus">
                                    NEURAL <span className="text-secondary text-glow-blue">SYNC</span>
                                </h2>
                                <div className="flex flex-col items-center gap-4">
                                    <div className="flex gap-2">
                                        {[0, 1, 2].map(i => (
                                            <div key={i} className="w-1.5 h-1.5 bg-secondary rounded-full animate-pulse shadow-[0_0_10px_rgba(14,165,233,0.5)]" style={{ animationDelay: `${i * 0.2}s` }} />
                                        ))}
                                    </div>
                                    <p className="text-[8px] font-extrabold text-secondary/60 uppercase tracking-[0.5em] animate-pulse font-plus">
                                        <DecryptedText text="SCANNING_RETAIL_NODES • SYNCING_LIVE_DATAFEED" speed={40} maxIterations={15} />
                                    </p>
                                </div>
                            </div>

                            <div className="w-full max-w-sm h-[2px] bg-white/5 rounded-full overflow-hidden relative z-10">
                                <motion.div
                                    className="h-full bg-secondary shadow-[0_0_15px_rgba(14,165,233,0.5)]"
                                    initial={{ width: "0%" }}
                                    animate={{ width: "100%" }}
                                    transition={{ duration: 15, ease: "linear" }}
                                />
                            </div>
                        </motion.div>
                    )}

                    {result ? (
                        <motion.div
                            key="results"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="space-y-12"
                        >
                            {result.error ? (
                                <SpotlightCard className="p-8 rounded-[2.5rem] bg-red-500/10 border border-red-500/20 shadow-2xl flex flex-col items-center justify-center text-center" spotlightColor="rgba(239, 68, 68, 0.1)">
                                    <div className="w-16 h-16 rounded-full bg-red-500/10 flex items-center justify-center mb-6">
                                        <AlertTriangle className="w-8 h-8 text-red-500" />
                                    </div>
                                    <h3 className="text-xl font-black text-red-500 uppercase tracking-widest mb-2">Analysis Interrupted</h3>
                                    <p className="text-sm text-red-200 font-medium max-w-md mx-auto">{result.details || result.message || "The neural network encountered an anomaly. Please retry the scan."}</p>
                                    <Button
                                        onClick={() => setResult(null)}
                                        className="mt-6 bg-red-500 hover:bg-red-600 text-white font-bold"
                                    >
                                        Reset Terminal
                                    </Button>
                                </SpotlightCard>
                            ) : (
                                <>
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                                        <SpotlightCard className="p-10 rounded-[3.5rem] bg-[#0c0c0c] border border-white/5 shadow-22xl flex flex-col items-center justify-center text-center group" spotlightColor="rgba(14, 165, 233, 0.1)">
                                            <p className="text-[11px] font-black text-secondary uppercase tracking-[0.4em] mb-6 font-plus">MARKET_VELOCITY</p>
                                            <div className="text-7xl font-black text-white tracking-tighter italic font-plus group-hover:scale-110 transition-transform text-glow-blue">
                                                <AnimatedCounter value={result.trendScore || 0} />
                                            </div>
                                            <div className="flex items-center gap-3 mt-6 text-[10px] font-black text-emerald-500 uppercase tracking-widest bg-emerald-500/10 px-6 py-2 rounded-full border border-emerald-500/20 font-plus shadow-lg shadow-emerald-500/10">
                                                <TrendingUp className="w-4 h-4" /> HIGH_SIGNAL_LOCKED
                                            </div>
                                        </SpotlightCard>
                                        <SpotlightCard className="p-10 rounded-[3.5rem] bg-[#0c0c0c] border border-white/5 shadow-22xl flex flex-col items-center justify-center text-center group" spotlightColor="rgba(255, 215, 0, 0.1)">
                                            <p className="text-[11px] font-black text-secondary uppercase tracking-[0.4em] mb-6 font-plus">RISK_PROFILE</p>
                                            <div className={cn(
                                                "flex items-center gap-4 text-2xl font-black px-8 py-3 rounded-2xl border italic transition-all font-plus shadow-lg",
                                                result.saturationAlert === 'Low'
                                                    ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20 shadow-emerald-500/10"
                                                    : result.saturationAlert === 'High'
                                                        ? "bg-red-500/10 text-red-400 border-red-500/20 shadow-red-500/10"
                                                        : "bg-amber-500/10 text-amber-400 border-amber-500/20 shadow-amber-500/10"
                                            )}>
                                                {result.saturationAlert === 'Low' ? <CheckCircle2 className="w-6 h-6" /> : <AlertTriangle className="w-6 h-6" />}
                                                {result.saturationAlert || 'ANALYZING'}
                                            </div>
                                            <p className="text-[11px] font-black text-white/40 mt-6 italic leading-relaxed max-w-[240px] uppercase tracking-[0.1em] font-plus">
                                                {result.saturationExplanation || 'SYTEM_EVAL_PENDING'}
                                            </p>
                                        </SpotlightCard>
                                        <SpotlightCard className="p-10 rounded-[3.5rem] bg-secondary border-none shadow-[0_0_50px_rgba(14,165,233,0.3)] flex flex-col justify-center relative overflow-hidden group/hook">
                                            <div className="absolute -right-6 -top-6 opacity-20 group-hover/hook:scale-125 transition-transform duration-1000">
                                                <Sparkles className="w-48 h-48 text-white" />
                                            </div>
                                            <div className="relative z-10 space-y-6">
                                                <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-white/20 rounded-full border border-white/30 backdrop-blur-md">
                                                    <Zap className="w-4 h-4 text-white fill-white" />
                                                    <span className="text-[10px] font-black uppercase tracking-widest text-white font-plus">STRATEGIC_HOOK</span>
                                                </div>
                                                <p className="text-2xl md:text-3xl font-black text-white leading-tight italic font-plus uppercase">"{result.marketingHook || 'SIGNAL_LOST'}"</p>
                                            </div>
                                        </SpotlightCard>
                                    </div>

                                    <div className="space-y-10">
                                        <div className="flex items-center justify-between px-6 border-l-4 border-secondary py-1">
                                            <h3 className="text-xl md:text-2xl font-extrabold text-foreground uppercase tracking-widest italic flex items-center gap-3 font-plus">
                                                TRENDING PRODUCTS <span className="text-muted-foreground/30 font-black not-italic text-sm ml-2 hidden sm:inline">[{result.products?.length || 0}]</span>
                                            </h3>
                                        </div>

                                        <div className="grid grid-cols-1 gap-8 md:gap-12">
                                            {result.products?.map((prod: any, i: number) => (
                                                <SpotlightCard key={i} className="border-white/10 bg-black/40 shadow-2xl rounded-[2rem] overflow-hidden group" spotlightColor="rgba(255, 215, 0, 0.05)">
                                                    <div className="p-6 md:p-12">
                                                        <div className="flex flex-col xl:flex-row justify-between items-start gap-8 md:gap-10 mb-8 md:mb-10 pb-8 md:pb-10 border-b border-white/5">
                                                            <div className="space-y-4 md:space-y-6 flex-1 w-full max-w-2xl">
                                                                <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-secondary/5 rounded-full border border-secondary/20 font-plus">
                                                                    <PulseBadge pulseColor="bg-secondary">
                                                                        <span className="text-[10px] font-extrabold text-secondary uppercase tracking-[0.3em]">UNIT_{i + 1}_ACTIVE</span>
                                                                    </PulseBadge>
                                                                </div>
                                                                <h3 className="text-2xl md:text-4xl font-extrabold text-white tracking-tighter uppercase italic leading-none break-words font-plus text-glow-blue">{prod.name}</h3>
                                                                <div className="flex flex-wrap items-center gap-3 md:gap-4 font-plus">
                                                                    <div className="flex items-center gap-2 px-4 py-2 bg-secondary/5 rounded-xl border border-secondary/20">
                                                                        <Users className="w-3.5 h-3.5 text-secondary" />
                                                                        <span className="text-[10px] font-extrabold text-white/70 uppercase tracking-tight">{prod.targetAudience}</span>
                                                                    </div>
                                                                    <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl border border-white/10">
                                                                        <Clock className="w-3.5 h-3.5 text-white/40" />
                                                                        <span className="text-[10px] font-extrabold text-white/40 uppercase tracking-tight">DEMAND_SPIKE</span>
                                                                    </div>
                                                                </div>
                                                            </div>
                                                            <div className="bg-black/40 p-6 md:p-8 rounded-[2.5rem] border border-secondary/20 text-center xl:text-right w-full xl:min-w-[180px] xl:w-auto group-hover:border-secondary transition-all shadow-inner font-plus">
                                                                <p className="text-[9px] font-extrabold text-secondary/60 uppercase tracking-[0.4em] mb-2 leading-none">YIELD_INDEX</p>
                                                                <div className="text-4xl md:text-6xl font-extrabold text-white tracking-tighter italic group-hover:scale-110 transition-transform">{prod.trendScore}</div>
                                                            </div>
                                                        </div>

                                                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 lg:gap-12">
                                                            <div className="lg:col-span-7 space-y-8 md:space-y-10">
                                                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
                                                                    <div className="p-6 md:p-8 bg-[#0c0c0c] rounded-[1.5rem] border border-white/5 hover:border-secondary/20 transition-all group/box shadow-inner">
                                                                        <h4 className="text-[9px] font-extrabold text-secondary/60 uppercase tracking-[0.4em] mb-4 flex items-center gap-2 font-plus">
                                                                            <Target className="w-3.5 h-3.5" /> MARKET_TRIGGER
                                                                        </h4>
                                                                        <p className="text-sm text-white/70 font-extrabold italic leading-relaxed group-hover/box:text-white transition-colors break-words font-outfit">"{prod.whyItSells}"</p>
                                                                    </div>
                                                                    <div className="p-6 md:p-8 bg-[#0c0c0c] rounded-[1.5rem] border border-white/5 hover:border-secondary/20 transition-all group/box shadow-inner">
                                                                        <h4 className="text-[9px] font-extrabold text-secondary/60 uppercase tracking-[0.4em] mb-4 flex items-center gap-2 font-plus">
                                                                            <Zap className="w-3.5 h-3.5" /> WIN_STRATEGY
                                                                        </h4>
                                                                        <p className="text-[10px] text-white/70 font-extrabold italic leading-tight uppercase tracking-widest group-hover/box:text-white transition-transform break-words font-plus">
                                                                            {prod.winningStrategy}
                                                                        </p>
                                                                    </div>
                                                                </div>
                                                                <div className="p-5 md:p-6 bg-white/5 rounded-[1.5rem] border border-white/10 flex items-center gap-4">
                                                                    <div className="w-10 h-10 rounded-xl bg-secondary/5 flex items-center justify-center shrink-0 border border-secondary/20">
                                                                        <ShieldCheck className="w-5 h-5 text-secondary" />
                                                                    </div>
                                                                    <p className="text-[10px] font-extrabold text-white/40 italic leading-relaxed uppercase tracking-widest font-plus">
                                                                        {prod.whyItSellsSimple || '"SECTOR_VALIDATION_STABLE: LOW_SATURATION_VECTOR_DETECTED"'}
                                                                    </p>
                                                                </div>
                                                            </div>
                                                            <div className="lg:col-span-5">
                                                                <ProfitAnalysis sellingPrice={prod.avgSellingPrice} cost={prod.sourcingCost} margin={prod.netProfit || prod.profitMargin} roi={prod.roi || "340%"} priceSource={prod.priceSource} startupCost={prod.startupCost} riskLevel={prod.riskLevel} riskExplanation={prod.riskExplanation} />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </SpotlightCard>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Beginner Tip */}
                                    {result.beginnerTip && (
                                        <SpotlightCard className="p-6 md:p-8 rounded-[2.5rem] bg-gradient-to-r from-amber-500/10 to-yellow-500/10 border border-amber-500/20 shadow-xl" spotlightColor="rgba(234, 179, 8, 0.08)">
                                            <div className="flex items-start gap-4">
                                                <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center shrink-0 border border-amber-500/30">
                                                    <Sparkles className="w-5 h-5 text-amber-500" />
                                                </div>
                                                <div>
                                                    <p className="text-[10px] font-black text-amber-500 uppercase tracking-[0.3em] mb-2">Beginner's Golden Tip</p>
                                                    <p className="text-sm md:text-base font-bold text-foreground italic leading-relaxed">"{result.beginnerTip}"</p>
                                                </div>
                                            </div>
                                        </SpotlightCard>
                                    )}
                                </>
                            )}
                        </motion.div>
                    ) : (
                        !loading && !showGame && (
                            <motion.div
                                key="empty"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="h-[500px] md:h-[750px] flex flex-col items-center justify-center text-center p-6 md:p-12 bg-black/40 border border-white/5 rounded-3xl md:rounded-[4.5rem] relative overflow-hidden group shadow-2xl"
                            >
                                <div className="absolute inset-0 cyber-grid opacity-10" />
                                <div className="w-24 h-24 rounded-2xl bg-secondary/5 flex items-center justify-center mb-10 shadow-inner border border-secondary/20 group-hover:border-secondary transition-all duration-700">
                                    <Radar className="w-10 h-10 text-secondary/20 group-hover:text-secondary transition-colors" />
                                </div>
                                <h3 className="text-2xl sm:text-3xl font-extrabold text-white uppercase tracking-tighter mb-4 italic leading-none font-plus text-glow-blue">SYS_RADAR_IDLE</h3>
                                <p className="text-sm md:text-base text-muted-foreground font-extrabold uppercase tracking-[0.2em] max-w-sm leading-relaxed opacity-60 font-outfit">
                                    "Define market coordinates in the command hub to begin sectoral synchronization."
                                </p>
                            </motion.div>
                        )
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
}

// Added PulseBadge for consistency
function PulseBadge({ children, pulseColor = "bg-green-500" }: { children: React.ReactNode; pulseColor?: string }) {
    return (
        <span className="inline-flex items-center gap-2">
            <span className="relative flex h-2 w-2">
                <span className={cn("animate-ping absolute inline-flex h-full w-full rounded-full opacity-75", pulseColor)} />
                <span className={cn("relative inline-flex rounded-full h-2 w-2", pulseColor)} />
            </span>
            {children}
        </span>
    );
}
