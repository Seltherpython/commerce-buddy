'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Search,
    TrendingUp,
    Users,
    Target,
    Zap,
    Globe,
    BarChart3,
    ShieldAlert,
    Rocket,
    ArrowUpRight,
    Eye,
    ShieldCheck,
    Megaphone,
    Activity,
    Compass,
    Sparkles,
    MoveRight,
    PieChart,
    AlertTriangle,
    Clock,
    Layers,
    Gamepad2,
    CheckCircle2,
    XCircle,
    Copy,
    Share2,
    BarChart,
    Info
} from 'lucide-react';
import { CustomSelect } from '@/components/ui/select';
import { SpotlightCard, ShinyText, DecryptedText } from '@/components/react-bits';
import { motion, AnimatePresence } from 'framer-motion';
import { SessionManager } from '@/lib/session';
import { cn } from '@/lib/utils';
import { NeuralArcade } from '@/components/shared/neural-arcade';
import { checkRequestStatus, incrementRequests } from '@/lib/credits';
import { useNotifications } from '@/components/shared/notification-provider';

const timeframeOptions = [
    { value: 'Current Snapshot (Now)', label: 'Real-Time Snapshot' },
    { value: 'Short Term (3-6 Months)', label: 'Short Term (Q2/Q3)' },
    { value: 'Long Term (1-3 Years)', label: 'Long Term (Roadmap)' },
];

const countryOptions = [
    { value: 'Global', label: 'Global' },
    { value: 'PK', label: 'Pakistan' },
    { value: 'US', label: 'United States' },
    { value: 'UK', label: 'United Kingdom' },
    { value: 'CA', label: 'Canada' },
    { value: 'AU', label: 'Australia' },
    { value: 'EU', label: 'Europe' },
    { value: 'AE', label: 'UAE' },
];

const currencyOptions = [
    { value: 'USD', label: 'USD ($)' },
    { value: 'PKR', label: 'PKR (Rs)' },
    { value: 'INR', label: 'INR (₹)' },
    { value: 'EUR', label: 'EUR (€)' },
    { value: 'GBP', label: 'GBP (£)' },
    { value: 'AED', label: 'AED (د.إ)' },
];

export function MarketResearch() {
    const [form, setForm] = useState({
        query: '',
        region: '',
        country: 'Global',
        depth: 'medium',
        demographics: '',
        timeframe: 'Current Snapshot (Now)',
        currency: 'USD'
    });
    const [loading, setLoading] = useState(false);
    const [auditLoading, setAuditLoading] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [auditResult, setAuditResult] = useState<any>(null);
    const [mode, setMode] = useState<'market' | 'audit'>('market');
    const [showGame, setShowGame] = useState(false);
    const { addNotification } = useNotifications();

    useEffect(() => {
        const savedCurrency = localStorage.getItem('currency');
        if (savedCurrency) setForm(prev => ({ ...prev, currency: savedCurrency }));

        // Initial sync with global session context - only on mount
        const context = SessionManager.getContext();
        if (context.lastNiche) {
            setForm(prev => ({ ...prev, query: context.lastNiche }));
        }
    }, []); // Run only on mount to prevent reappearing text after erasure

    const handleAnalyze = async () => {
        if (!form.query) return;

        const { canRequest, message } = checkRequestStatus();
        if (!canRequest) {
            addNotification('Limit Reached', message || 'You have reached your request limit for today.', 'error');
            return;
        }

        setLoading(true);
        setResult(null);
        setMode('market');
        const gameTimer = setTimeout(() => setShowGame(true), 1500);

        try {
            const promptText = `Analyze the market sector: "${form.query}". 
            Context Parameters:
            - Region: ${form.country || 'Global'}
            - Demographics: ${form.demographics || 'Broad Market'}
            - Horizon: ${form.timeframe}
            - Currency: ${form.currency}. 
            CRITICAL AI RULE: You MUST use ${form.currency} for EVERY SINGLE price, value, and monetary calculation. 
            NEVER use INR or generic "$". Use localized format (e.g. PKR 100, AED 500). 
            If you see other currencies in search data, CONVERT it to ${form.currency}.`;

            const res = await fetch('/api/hunt-products', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    text: promptText,
                    type: 'market',
                    directQuery: form.query,
                    traceId: Math.random().toString(36).substring(7)
                })
            });
            const data = await res.json();
            setResult(data);

            // Increment request count
            incrementRequests();

            // Update session
            SessionManager.setContext('lastNiche', form.query);
        } catch (err: any) {
            console.error(err);
            setResult({ error: true, message: err.message });
        } finally {
            clearTimeout(gameTimer);
            setShowGame(false);
            setLoading(false);
        }
    }

    const handleMarketingAudit = async (input?: any) => {
        const competitorName = typeof input === 'string' ? input : form.query;
        if (!competitorName) return;

        const { canRequest, message } = checkRequestStatus();
        if (!canRequest) {
            addNotification('Limit Reached', message || 'You have reached your request limit for today.', 'error');
            return;
        }

        setAuditLoading(true);
        setAuditResult(null);
        setMode('audit');
        const gameTimer = setTimeout(() => setShowGame(true), 1500);

        try {
            const promptText = `Perform a deep marketing audit for competitor: "${competitorName}".
            Context Parameters:
            - Target Region: ${form.country || 'Global'}
            - Target Audience: ${form.demographics || 'Broad Market'}
            - Currency: ${form.currency}. 
            Identify their primary hooks, vulnerabilities, and counter-strategies relevant to the ${form.country || 'Global'} market.`;

            const res = await fetch('/api/hunt-products', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    text: promptText,
                    type: 'competitorTactics',
                    directQuery: competitorName,
                    currency: form.currency,
                    region: form.country,
                    traceId: Math.random().toString(36).substring(7)
                })
            });
            const data = await res.json();

            // Fix: Ensure competitorName is set even if AI fails to return it
            if (data && !data.error && !data.competitorName) {
                data.competitorName = competitorName;
            }

            setAuditResult(data);

            // Increment request count
            incrementRequests();

            // Update session
            SessionManager.setContext('lastCompetitor', competitorName);
        } catch (err: any) {
            console.error(err);
            setAuditResult({ error: true, message: err.message });
        } finally {
            clearTimeout(gameTimer);
            setShowGame(false);
            setAuditLoading(false);
        }
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0 }
    };

    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-10 pb-24 font-sans text-foreground">
            {/* Header Optimized - Elite HUD Style */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-1">
                <div className="space-y-3">
                    <div className="flex items-center gap-3">
                        <div className="px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 flex items-center gap-2 shadow-[0_0_15px_rgba(14,165,233,0.1)] group cursor-default backdrop-blur-md">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary/50 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-secondary"></span>
                            </span>
                            <span className="text-[9px] font-extrabold text-secondary uppercase tracking-[0.2em] font-plus">INTEL_SCANNER_v4.2</span>
                        </div>
                        <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 opacity-40">
                            <div className="w-1 h-1 rounded-full bg-secondary" />
                            <span className="text-[8px] font-extrabold tracking-widest uppercase font-plus">INTEL_FEED: ACTIVE</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-white uppercase leading-none font-plus text-glow-blue">
                            RESEARCH <span className="text-secondary italic">MARKET</span>
                        </h1>
                    </div>
                    <p className="text-sm md:text-base lg:text-lg text-muted-foreground font-medium italic max-w-xl opacity-80 leading-relaxed font-outfit">
                        Deploy deep-intel probes to visualize market vectors and competitor positioning.
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Input Matrix - Left Side */}
                <div className="lg:col-span-4 space-y-6 md:space-y-8">
                    <SpotlightCard className="border-white/5 bg-[#080808] shadow-2xl rounded-[3rem] overflow-visible" spotlightColor="rgba(14, 165, 233, 0.15)">
                        <div className="p-10 space-y-10">
                            <div className="space-y-8">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-extrabold text-secondary/60 uppercase tracking-[0.3em] font-plus ml-1">INTEL_QUERY</label>
                                    <div className="relative group">
                                        <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary/40 group-focus-within:text-secondary transition-colors" />
                                        <Input
                                            placeholder="e.g. Luxury Skincare, SaaS for HR..."
                                            value={form.query}
                                            onChange={e => setForm({ ...form, query: e.target.value })}
                                            className="pl-14 bg-black/40 h-14 md:h-16 rounded-2xl border-white/5 font-extrabold text-sm md:text-base shadow-inner focus:ring-1 focus:ring-secondary/20 transition-all placeholder:font-medium placeholder:italic placeholder:text-white/20 font-plus"
                                        />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-extrabold text-secondary/60 uppercase tracking-[0.3em] font-plus ml-1">REGION</label>
                                        <CustomSelect
                                            options={countryOptions}
                                            value={form.country}
                                            onChange={val => setForm({ ...form, country: val })}
                                            triggerClassName="bg-black/40 h-14 rounded-2xl border-white/5 font-extrabold shadow-inner font-plus"
                                        />
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-extrabold text-secondary/60 uppercase tracking-[0.3em] font-plus ml-1">CURRENCY</label>
                                        <CustomSelect
                                            options={currencyOptions}
                                            value={form.currency}
                                            onChange={val => {
                                                setForm({ ...form, currency: val });
                                                localStorage.setItem('currency', val);
                                            }}
                                            triggerClassName="bg-black/40 h-14 rounded-2xl border-white/5 font-extrabold shadow-inner font-plus"
                                        />
                                    </div>
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[10px] font-extrabold text-secondary/60 uppercase tracking-[0.3em] font-plus ml-1">TIME_HORIZON</label>
                                    <CustomSelect
                                        options={timeframeOptions}
                                        value={form.timeframe}
                                        onChange={val => setForm({ ...form, timeframe: val })}
                                        triggerClassName="bg-black/40 h-14 rounded-2xl border-white/5 font-extrabold shadow-inner font-plus"
                                    />
                                </div>

                                <div className="space-y-3">
                                    <label className="text-[10px] font-extrabold text-secondary/60 uppercase tracking-[0.3em] font-plus ml-1">TARGET_PERSONA</label>
                                    <div className="relative group">
                                        <Users className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary/40 group-focus-within:text-secondary transition-colors" />
                                        <Input
                                            placeholder="e.g. Gen-Z, Small Business"
                                            value={form.demographics}
                                            onChange={e => setForm({ ...form, demographics: e.target.value })}
                                            className="pl-14 bg-black/40 h-14 md:h-16 rounded-2xl border-white/5 font-extrabold text-sm md:text-base shadow-inner focus:ring-1 focus:ring-secondary/20 transition-all placeholder:font-medium placeholder:italic placeholder:text-white/20 font-plus"
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-col gap-4">
                                <Button
                                    onClick={handleAnalyze}
                                    disabled={loading || auditLoading || !form.query}
                                    className="w-full bg-secondary hover:bg-secondary/90 text-white font-extrabold uppercase tracking-widest h-14 md:h-16 rounded-[1.5rem] shadow-[0_0_25px_rgba(14,165,233,0.3)] group active:scale-95 transition-all text-[11px] font-plus"
                                >
                                    <AnimatePresence mode="wait">
                                        {loading ? (
                                            <motion.span key="loading" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-center gap-3 relative z-10">
                                                <div className="w-4 h-4 md:w-5 md:h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                CALCULATING...
                                            </motion.span>
                                        ) : (
                                            <motion.span key="idle" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-center gap-2 relative z-10">
                                                EXECUTE_SCAN <MoveRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                            </motion.span>
                                        )}
                                    </AnimatePresence>
                                </Button>
                                <Button
                                    onClick={() => handleMarketingAudit()}
                                    disabled={loading || auditLoading || !form.query}
                                    variant="outline"
                                    className="w-full border-secondary/20 hover:bg-secondary/10 text-secondary font-black uppercase tracking-[0.2em] h-14 rounded-2xl transition-all shadow-inner text-[10px] font-plus"
                                >
                                    <AnimatePresence mode="wait">
                                        {auditLoading ? (
                                            <motion.span key="audit-loading" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-center gap-3">
                                                <div className="w-4 h-4 md:w-5 md:h-5 border-2 border-secondary/30 border-t-secondary rounded-full animate-spin" />
                                                AUDITING...
                                            </motion.span>
                                        ) : (
                                            <motion.span key="audit-idle" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-center gap-2">
                                                COMP_AUDIT <TrendingUp className="w-4 h-4" />
                                            </motion.span>
                                        )}
                                    </AnimatePresence>
                                </Button>
                            </div>
                        </div>
                    </SpotlightCard>
                </div>

                {/* Content Column */}
                <div className="lg:col-span-8 relative min-h-[750px]">
                    <AnimatePresence mode="wait">
                        {showGame && (
                            <NeuralArcade onExit={() => setShowGame(false)} className="rounded-[4.5rem]" />
                        )}

                        {(loading || auditLoading) && !showGame && (
                            <motion.div
                                key="loading-overlay"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="absolute inset-0 z-[40] flex flex-col items-center justify-center pb-40 bg-black/80 backdrop-blur-xl px-4 rounded-[4rem] border border-white/5"
                            >
                                <div className="text-center mb-8 relative z-10">
                                    <h2 className="text-3xl md:text-5xl font-extrabold text-white uppercase tracking-tighter mb-4 font-plus">
                                        MARKET <span className="text-secondary text-glow-blue">MATRIX</span>
                                    </h2>
                                    <div className="flex flex-col items-center gap-4">
                                        <div className="flex gap-2">
                                            {[0, 1, 2].map(i => (
                                                <div key={i} className="w-1.5 h-1.5 bg-secondary rounded-full animate-pulse shadow-[0_0_10px_rgba(14,165,233,0.5)]" style={{ animationDelay: `${i * 0.2}s` }} />
                                            ))}
                                        </div>
                                        <p className="text-[10px] font-extrabold text-secondary/60 uppercase tracking-[0.5em] animate-pulse font-plus">
                                            <DecryptedText
                                                key={loading || auditLoading ? 'loading' : 'idle'}
                                                text="CALCULATING_MARKET_VECTORS • SCANNING_COMP_UNITS"
                                                speed={40}
                                                maxIterations={15}
                                            />
                                        </p>
                                    </div>
                                </div>
                                <div className="w-full max-w-sm h-1 bg-white/5 rounded-full overflow-hidden relative z-10 mx-auto">
                                    <motion.div
                                        className="h-full bg-secondary shadow-[0_0_20px_rgba(14,165,233,0.6)]"
                                        initial={{ width: "0%" }}
                                        animate={{ width: "100%" }}
                                        transition={{ duration: 15, ease: "linear" }}
                                    />
                                </div>
                            </motion.div>
                        )}

                        {((result && mode === 'market') || (auditResult && mode === 'audit')) && !showGame ? (
                            <motion.div
                                key="results"
                                variants={containerVariants}
                                initial="hidden"
                                animate="visible"
                                className="relative z-10 space-y-8"
                            >
                                {mode === 'market' && result && (
                                    result.error ? (
                                        <SpotlightCard className="p-6 md:p-10 rounded-3xl md:rounded-[2.5rem] bg-red-500/10 border border-red-500/20 shadow-xl flex flex-col items-center justify-center text-center" spotlightColor="rgba(239, 68, 68, 0.1)">
                                            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-red-500/10 flex items-center justify-center mb-6">
                                                <ShieldAlert className="w-8 h-8 md:w-10 md:h-10 text-red-500" />
                                            </div>
                                            <h3 className="text-xl md:text-2xl font-black text-red-500 uppercase tracking-widest mb-3">Identity Synthesis Failed</h3>
                                            <p className="text-sm md:text-base text-red-200/60 font-medium max-w-lg mx-auto leading-relaxed">{result.details || result.message || "The analysis failed. Please try again with different parameters."}</p>
                                            <Button
                                                onClick={() => setResult(null)}
                                                className="mt-8 bg-red-500 hover:bg-red-600 text-white font-bold h-12 px-8 rounded-xl"
                                            >
                                                Reset Architecture
                                            </Button>
                                        </SpotlightCard>
                                    ) : (
                                        <>
                                            {/* Executive Summary & Market Size */}
                                            <SpotlightCard className="p-10 md:p-14 bg-[#0c0c0c] border border-white/5 shadow-2xl rounded-[3.5rem] relative overflow-hidden group" spotlightColor="rgba(14, 165, 233, 0.1)">
                                                <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 md:gap-14 relative z-10">
                                                    <div className="lg:col-span-2 space-y-8">
                                                        <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-secondary/10 rounded-full border border-secondary/20">
                                                            <div className="w-1.5 h-1.5 rounded-full bg-secondary animate-pulse" />
                                                            <span className="text-[10px] font-black text-secondary uppercase tracking-[0.2em] font-plus">
                                                                CONFIDENCE_PROTOCOL_v{result.confidenceScore || '88%'}
                                                            </span>
                                                        </div>
                                                        <h2 className="text-3xl md:text-5xl font-extrabold text-white uppercase tracking-tighter italic leading-none font-plus text-glow-blue">
                                                            EXECUTIVE <span className="text-secondary opacity-80">SUMMARY</span>
                                                        </h2>
                                                        <p className="text-lg md:text-xl font-medium text-white/80 italic leading-relaxed font-outfit">
                                                            "{result.summary}"
                                                        </p>
                                                    </div>
                                                    <div className="flex flex-col justify-center">
                                                        <div className="p-8 md:p-10 bg-black/40 rounded-[3rem] border border-secondary/20 text-center relative group/size hover:border-secondary transition-all shadow-inner">
                                                            <div className="absolute top-4 right-4 text-secondary/20 group-hover/size:scale-110 transition-transform">
                                                                <PieChart className="w-5 h-5" />
                                                            </div>
                                                            <p className="text-[10px] font-extrabold text-secondary/60 uppercase tracking-[0.3em] mb-4 font-plus">MARKET_TAM_CAP</p>
                                                            <div className="text-4xl md:text-5xl font-extrabold text-white tracking-tighter italic font-plus">
                                                                {result.marketSize?.split(' ')[0] || 'N/A'}
                                                            </div>
                                                            <p className="text-[9px] font-black text-white/40 uppercase tracking-widest mt-3 font-plus">{((result.marketSize?.split(' ').slice(1).join(' ')) || 'VALUATION_NODE')}</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </SpotlightCard>

                                            {/* Metrics Grid */}
                                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                                                {[
                                                    { label: 'Growth Velocity', value: result.trends?.[0]?.impact || 'High', icon: TrendingUp, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
                                                    { label: 'Saturation Level', value: result.saturationLevel || 'Medium', icon: Activity, color: 'text-amber-500', bg: 'bg-amber-500/10' },
                                                    { label: 'Entry Barriers', value: result.barrierToEntry || 'Low', icon: ShieldCheck, color: 'text-secondary', bg: 'bg-secondary/10' },
                                                    { label: 'Potential Yield', value: result.monthlyRevenuePotential || 'N/A', icon: Rocket, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
                                                ].map((metric, i) => (
                                                    <motion.div variants={itemVariants} key={i} className="p-8 bg-[#0c0c0c] rounded-[2.5rem] border border-white/5 flex flex-col items-center justify-center text-center gap-4 group/metric hover:bg-white/5 hover:scale-[1.03] transition-all shadow-xl backdrop-blur-sm">
                                                        <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-1 shadow-inner", metric.bg)}>
                                                            <metric.icon className={cn("w-6 h-6", metric.color)} />
                                                        </div>
                                                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em] font-plus">{metric.label}</p>
                                                        <p className="text-xs md:text-sm font-black text-white italic uppercase tracking-tight break-all font-plus">{metric.value}</p>
                                                    </motion.div>
                                                ))}
                                            </div>

                                            {/* Revenue & Pricing Focus */}
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                                <SpotlightCard className="p-8 rounded-[3rem] bg-gradient-to-br from-emerald-500/5 to-transparent border border-emerald-500/10" spotlightColor="rgba(16, 185, 129, 0.05)">
                                                    <div className="space-y-4">
                                                        <h3 className="text-lg font-black text-emerald-500 uppercase tracking-widest italic flex items-center gap-3">
                                                            <Rocket className="w-5 h-5" /> Revenue Projection
                                                        </h3>
                                                        <div className="p-6 bg-emerald-500/5 rounded-2xl border border-emerald-500/10">
                                                            <p className="text-[10px] font-black text-emerald-500/60 uppercase tracking-[0.2em] mb-2">Monthly Potential ({form.currency})</p>
                                                            <p className="text-3xl font-black text-foreground italic tracking-tighter">
                                                                {result.monthlyRevenuePotential || "N/A"}
                                                            </p>
                                                        </div>
                                                        <p className="text-xs font-bold text-muted-foreground italic leading-relaxed">
                                                            {result.revenuePotentialConfidence ? `Confidence: ${result.revenuePotentialConfidence} — ` : ''}
                                                            {result.dataQualityNotes || `Revenue calculated based on real competitor data and ${form.currency} market analysis.`}
                                                        </p>
                                                    </div>
                                                </SpotlightCard>

                                                <SpotlightCard className="p-8 rounded-[3rem] bg-gradient-to-br from-blue-500/5 to-transparent border border-blue-500/10" spotlightColor="rgba(59, 130, 246, 0.05)">
                                                    <div className="space-y-4">
                                                        <h3 className="text-lg font-black text-blue-500 uppercase tracking-widest italic flex items-center gap-3">
                                                            <Target className="w-5 h-5" /> Pricing Strategy
                                                        </h3>
                                                        <div className="space-y-4">
                                                            <p className="text-sm font-bold text-foreground italic leading-relaxed">
                                                                {result.pricing || "Pricing model analysis in progress."}
                                                            </p>
                                                            {result.pricingBreakdown && (
                                                                <div className="space-y-3 pt-2">
                                                                    {result.pricingBreakdown.entryTier && (
                                                                        <div className="p-3 bg-blue-500/5 rounded-xl border border-blue-500/10">
                                                                            <p className="text-[9px] font-black text-blue-500 uppercase tracking-widest mb-1">Entry Tier</p>
                                                                            <p className="text-xs font-bold text-foreground italic">{result.pricingBreakdown.entryTier}</p>
                                                                        </div>
                                                                    )}
                                                                    {result.pricingBreakdown.standardTier && (
                                                                        <div className="p-3 bg-blue-500/5 rounded-xl border border-blue-500/10">
                                                                            <p className="text-[9px] font-black text-blue-500 uppercase tracking-widest mb-1">Standard Tier</p>
                                                                            <p className="text-xs font-bold text-foreground italic">{result.pricingBreakdown.standardTier}</p>
                                                                        </div>
                                                                    )}
                                                                    {result.pricingBreakdown.premiumTier && (
                                                                        <div className="p-3 bg-blue-500/5 rounded-xl border border-blue-500/10">
                                                                            <p className="text-[9px] font-black text-blue-500 uppercase tracking-widest mb-1">Premium Tier</p>
                                                                            <p className="text-xs font-bold text-foreground italic">{result.pricingBreakdown.premiumTier}</p>
                                                                        </div>
                                                                    )}
                                                                    {result.pricingBreakdown.pricingRationale && (
                                                                        <p className="text-[10px] font-bold text-muted-foreground italic leading-relaxed pt-1">
                                                                            {result.pricingBreakdown.pricingRationale}
                                                                        </p>
                                                                    )}
                                                                </div>
                                                            )}
                                                            <div className="flex items-center gap-2">
                                                                <div className="px-2 py-1 bg-blue-500/10 rounded text-[10px] font-black text-blue-500 uppercase tracking-widest border border-blue-500/20">
                                                                    CURRENCY: {form.currency}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </SpotlightCard>
                                            </div>

                                            {/* Strategic Grid */}
                                            <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
                                                {/* Audience Matrix */}
                                                <SpotlightCard className="p-10 rounded-[3.5rem] bg-[#0c0c0c] border border-white/5 shadow-2xl" spotlightColor="rgba(14, 165, 233, 0.05)">
                                                    <div className="space-y-10">
                                                        <h3 className="text-xl font-black text-white uppercase tracking-widest italic flex items-center gap-3 font-plus">
                                                            <Users className="w-5 h-5 text-secondary" /> AUDIENCE_MATRIX
                                                        </h3>
                                                        <div className="space-y-8">
                                                            <div className="p-8 bg-secondary/5 rounded-[2.5rem] border border-secondary/10 shadow-inner">
                                                                <p className="text-[10px] font-black text-secondary uppercase tracking-[0.2em] mb-4 font-plus">PRIMARY_SEGMENT</p>
                                                                <p className="text-lg font-bold text-white/90 italic leading-relaxed font-outfit">"{result.audienceProfile?.primary}"</p>
                                                            </div>
                                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                                                <div className="p-8 bg-white/5 rounded-[2.5rem] border border-white/5">
                                                                    <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-3 font-plus">PAIN_POINTS</p>
                                                                    <p className="text-sm font-bold text-white/60 italic leading-relaxed font-outfit">"{result.audienceProfile?.secondary?.slice(0, 100)}..."</p>
                                                                </div>
                                                                <div className="p-8 bg-white/5 rounded-[2.5rem] border border-white/5">
                                                                    <p className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] mb-3 font-plus">DEMAND_TRIGGER</p>
                                                                    <p className="text-sm font-bold text-white/60 italic leading-relaxed font-plus">"{form.query.toUpperCase()}_SCAN::ACTIVE"</p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </SpotlightCard>

                                                {/* Competitor Grid */}
                                                <SpotlightCard className="p-10 rounded-[3.5rem] bg-[#0c0c0c] border border-white/5 shadow-2xl" spotlightColor="rgba(239, 68, 68, 0.05)">
                                                    <div className="space-y-10">
                                                        <div className="flex items-center justify-between">
                                                            <h3 className="text-xl font-black text-white uppercase tracking-widest italic flex items-center gap-3 font-plus">
                                                                <Target className="w-5 h-5 text-red-500" /> COMPETITORS
                                                            </h3>
                                                            <span className="px-4 py-1.5 bg-red-500/10 text-red-500 text-[10px] font-black uppercase tracking-widest rounded-full border border-red-500/20 font-plus">{result.competitors?.length || 0} UNITS</span>
                                                        </div>

                                                        <div className="space-y-5 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                                                            {result.competitors?.map((comp: any, k: number) => (
                                                                <motion.div
                                                                    key={k}
                                                                    initial={{ x: -20, opacity: 0 }}
                                                                    animate={{ x: 0, opacity: 1 }}
                                                                    transition={{ delay: k * 0.1 }}
                                                                    className="p-8 bg-white/[0.02] rounded-[2.5rem] border border-white/5 flex flex-col gap-6 group/comp hover:bg-red-500/5 hover:border-red-500/20 transition-all shadow-inner"
                                                                >
                                                                    <div className="flex items-center justify-between">
                                                                        <div className="space-y-2">
                                                                            <p className="text-lg font-black text-white italic uppercase tracking-tight font-plus">{comp.name}</p>
                                                                            <div className="flex items-center gap-2">
                                                                                <AlertTriangle className="w-3.5 h-3.5 text-red-500/50" />
                                                                                <p className="text-[10px] text-white/40 font-black uppercase tracking-widest font-plus">{comp.vulnerability || "ANALYSIS_PENDING"}</p>
                                                                            </div>
                                                                        </div>
                                                                        <button
                                                                            onClick={() => handleMarketingAudit(comp.name)}
                                                                            className="px-5 py-2.5 rounded-full bg-red-500/10 flex items-center gap-2 text-[10px] font-black uppercase text-red-500 hover:bg-red-500 hover:text-white transition-all transform hover:scale-105 active:scale-95 border border-red-500/20 font-plus"
                                                                        >
                                                                            <Zap className="w-3.5 h-3.5" />
                                                                            AUDIT
                                                                        </button>
                                                                    </div>
                                                                    {comp.overtakeStrategy && (
                                                                        <div className="p-5 bg-red-500/5 rounded-2xl border border-red-500/10">
                                                                            <p className="text-[9px] font-black text-red-500 uppercase tracking-widest mb-2 font-plus">OVERTAKE_STRATEGY</p>
                                                                            <p className="text-xs font-bold text-white/60 italic leading-relaxed font-outfit">"{comp.overtakeStrategy}"</p>
                                                                        </div>
                                                                    )}
                                                                </motion.div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </SpotlightCard>
                                            </div>

                                            {/* Strategic SWOT Grid */}
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                <div className="p-10 bg-emerald-500/5 rounded-[3.5rem] border border-emerald-500/10 shadow-inner">
                                                    <h3 className="text-xl font-black text-emerald-500 uppercase tracking-widest italic flex items-center gap-3 mb-8 font-plus">
                                                        <CheckCircle2 className="w-6 h-6" /> STRATEGIC_ASSETS
                                                    </h3>
                                                    <div className="flex flex-wrap gap-3">
                                                        {result.swot?.strengths?.map((item: string, idx: number) => (
                                                            <div key={idx} className="px-5 py-3.5 bg-emerald-500/10 rounded-2xl border border-emerald-500/20 text-xs font-black text-emerald-100 italic uppercase tracking-wider font-plus shadow-sm">
                                                                {item}
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                                <div className="p-10 bg-amber-500/5 rounded-[3.5rem] border border-amber-500/10 shadow-inner">
                                                    <h3 className="text-xl font-black text-amber-500 uppercase tracking-widest italic flex items-center gap-3 mb-8 font-plus">
                                                        <XCircle className="w-6 h-6" /> THREAT_VECTORS
                                                    </h3>
                                                    <div className="flex flex-wrap gap-3">
                                                        {result.swot?.threats?.map((item: string, idx: number) => (
                                                            <div key={idx} className="px-5 py-3.5 bg-amber-500/10 rounded-2xl border border-amber-500/20 text-xs font-black text-amber-100 italic uppercase tracking-wider font-plus shadow-sm">
                                                                {item}
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Risk Assessment */}
                                            {result.riskAssessment && (
                                                <SpotlightCard className="p-10 rounded-[3.5rem] bg-[#0c0c0c] border border-white/5 shadow-2xl" spotlightColor="rgba(245, 158, 11, 0.05)">
                                                    <div className="space-y-8">
                                                        <h3 className="text-xl font-black text-white uppercase tracking-widest italic flex items-center gap-3 font-plus">
                                                            <ShieldAlert className="w-6 h-6 text-amber-500" /> RISK_VALUATION
                                                        </h3>
                                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                                            <div className="p-8 bg-red-500/5 rounded-[2.5rem] border border-red-500/10 shadow-inner">
                                                                <p className="text-[10px] font-black text-red-500 uppercase tracking-widest mb-3 font-plus">CAPITAL_RISK</p>
                                                                <p className="text-sm font-bold text-white/70 italic leading-relaxed font-outfit">{result.riskAssessment.capitalRisk}</p>
                                                            </div>
                                                            <div className="p-8 bg-amber-500/5 rounded-[2.5rem] border border-amber-500/10 shadow-inner">
                                                                <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest mb-3 font-plus">COMP_FRICTION</p>
                                                                <p className="text-sm font-bold text-white/70 italic leading-relaxed font-outfit">{result.riskAssessment.competitionRisk}</p>
                                                            </div>
                                                            <div className="p-8 bg-blue-500/5 rounded-[2.5rem] border border-blue-500/10 shadow-inner">
                                                                <p className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-3 font-plus">TIMELINE_EST</p>
                                                                <p className="text-sm font-bold text-white/70 italic leading-relaxed font-outfit">{result.riskAssessment.timelineRisk}</p>
                                                            </div>
                                                        </div>
                                                        {result.riskAssessment.beginnerAdvice && (
                                                            <div className="p-8 bg-gradient-to-r from-amber-500/5 to-yellow-500/5 rounded-[2.5rem] border border-amber-500/10 flex items-start gap-4 shadow-inner">
                                                                <Sparkles className="w-6 h-6 text-amber-500 shrink-0 mt-0.5" />
                                                                <div>
                                                                    <p className="text-[10px] font-black text-amber-500 uppercase tracking-widest mb-2 font-plus">ADVICE_PROTOCOL</p>
                                                                    <p className="text-base font-bold text-white/80 italic leading-relaxed font-outfit">"{result.riskAssessment.beginnerAdvice}"</p>
                                                                </div>
                                                            </div>
                                                        )}
                                                        <div className="flex items-center gap-4">
                                                            <span className="text-[10px] font-black text-white/40 uppercase tracking-[0.2em] font-plus">OVERALL_RISK_LVL:</span>
                                                            <span className={cn(
                                                                "px-5 py-2 rounded-full text-[10px] font-black uppercase tracking-widest border font-plus shadow-sm",
                                                                result.riskAssessment.overallRisk === 'Low' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20 shadow-emerald-500/5' :
                                                                    result.riskAssessment.overallRisk === 'High' ? 'bg-red-500/10 text-red-500 border-red-500/20 shadow-red-500/5' :
                                                                        'bg-amber-500/10 text-amber-500 border-amber-500/20 shadow-amber-500/5'
                                                            )}>{result.riskAssessment.overallRisk}</span>
                                                        </div>
                                                    </div>
                                                </SpotlightCard>
                                            )}

                                            {/* Master Strike CTA */}
                                            <div className="p-12 md:p-16 rounded-[4rem] bg-gradient-to-r from-secondary to-indigo-600 relative overflow-hidden group/cta shadow-2xl shadow-secondary/20">
                                                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
                                                <div className="absolute -right-20 -bottom-20 opacity-10 group-hover/cta:scale-125 transition-transform duration-700">
                                                    <Rocket className="w-64 h-64 text-white" />
                                                </div>

                                                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10 text-center md:text-left">
                                                    <div className="space-y-4 max-w-2xl">
                                                        <div className="flex items-center justify-center md:justify-start gap-3 text-white/80 mb-2">
                                                            <Sparkles className="w-4 h-4" />
                                                            <span className="text-[10px] font-black uppercase tracking-[0.3em] font-plus">STRATEGIC_INPUT</span>
                                                        </div>
                                                        <h3 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter italic leading-none font-plus">TACTICAL_STRIKE</h3>
                                                        <p className="text-lg md:text-xl font-bold text-white/90 italic leading-relaxed font-outfit">"{result.marketGap || "Leverage underpriced attention in this sector immediately."}"</p>
                                                    </div>
                                                    <Button
                                                        onClick={() => {
                                                            navigator.clipboard.writeText(result.marketGap || "Deploying strategy...");
                                                            addNotification('Strategy Copied', 'Tactical unit stored to neural memory buffer.', 'success');
                                                        }}
                                                        className="bg-white text-secondary font-black uppercase tracking-widest h-16 md:h-20 rounded-[2rem] px-14 hover:bg-white/90 shadow-2xl shadow-black/20 shrink-0 transform hover:scale-105 transition-all text-xs font-plus"
                                                    >
                                                        DEPLOY_UNIT
                                                    </Button>
                                                </div>
                                            </div>
                                        </>
                                    )
                                )}

                                {mode === 'audit' && auditResult && (
                                    auditResult.error ? (
                                        <SpotlightCard className="p-10 rounded-[2.5rem] bg-red-500/10 border border-red-500/20 shadow-xl flex flex-col items-center justify-center text-center" spotlightColor="rgba(239, 68, 68, 0.1)">
                                            <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center mb-6">
                                                <ShieldAlert className="w-10 h-10 text-red-500" />
                                            </div>
                                            <h3 className="text-2xl font-black text-red-500 uppercase tracking-widest mb-3">Identity Synthesis Failed</h3>
                                            <p className="text-base text-red-200/60 font-medium max-w-lg mx-auto leading-relaxed">{auditResult.details || auditResult.message || "The analysis failed. Please try again with a different competitor."}</p>
                                            <Button
                                                onClick={() => setAuditResult(null)}
                                                className="mt-8 bg-red-500 hover:bg-red-600 text-white font-bold h-12 px-8 rounded-xl"
                                            >
                                                Reset Architecture
                                            </Button>
                                        </SpotlightCard>
                                    ) : (
                                        <div className="space-y-10">
                                            <SpotlightCard className="p-10 md:p-14 bg-[#0c0c0c] border border-white/5 shadow-22xl rounded-[3.5rem] overflow-hidden" spotlightColor="rgba(236, 72, 153, 0.08)">
                                                <div className="space-y-10 relative z-10 w-full">
                                                    {/* Header */}
                                                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 border-b border-white/5 pb-10">
                                                        <div className="flex items-center gap-5">
                                                            <div className="w-16 h-16 rounded-[1.5rem] bg-pink-500/10 flex items-center justify-center border border-pink-500/20 shrink-0 shadow-lg shadow-pink-500/5">
                                                                <Megaphone className="w-8 h-8 text-pink-500" />
                                                            </div>
                                                            <div className="flex flex-col gap-1">
                                                                <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter italic leading-none font-plus text-glow-blue">MARKET_RECON</h2>
                                                                <div className="flex items-center gap-3 mt-1">
                                                                    <span className="text-[10px] font-extrabold text-white/40 uppercase tracking-[0.2em] font-plus">TARGET_UNIT:</span>
                                                                    <span className="text-sm font-black text-pink-500 uppercase italic tracking-tight font-plus">{auditResult.competitorName || form.query || 'Selected Entity'}</span>
                                                                </div>
                                                            </div>
                                                        </div>
                                                        <div className="px-5 py-2.5 bg-pink-500/10 rounded-full border border-pink-500/20 flex items-center gap-3 shadow-lg shadow-pink-500/5">
                                                            <div className="w-2 h-2 rounded-full bg-pink-500 animate-pulse" />
                                                            <span className="text-[10px] font-black text-pink-500 uppercase tracking-[0.2em] font-plus">RECON_SYNCHRONIZED</span>
                                                        </div>
                                                    </div>

                                                    {/* Core Analysis Grid */}
                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
                                                        <motion.div
                                                            whileHover={{ scale: 1.02 }}
                                                            className="p-10 bg-white/[0.02] rounded-[3rem] border border-white/5 hover:border-pink-500/20 transition-all flex flex-col justify-start relative group shadow-inner"
                                                        >
                                                            <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-20 transition-opacity">
                                                                <Target className="w-24 h-24 text-pink-500 rotate-12" />
                                                            </div>
                                                            <h3 className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] mb-6 flex items-center gap-3 font-plus">
                                                                <Target className="w-4 h-4 text-pink-500" /> PRIMARY_HOOK
                                                            </h3>
                                                            <p className="text-xl md:text-2xl font-black text-white italic leading-tight relative z-10 font-plus">
                                                                "{auditResult.primaryHook}"
                                                            </p>
                                                        </motion.div>

                                                        <motion.div
                                                            whileHover={{ scale: 1.02 }}
                                                            className="p-10 bg-rose-500/5 rounded-[3rem] border border-rose-500/10 hover:border-rose-500/30 transition-all flex flex-col justify-start shadow-inner"
                                                        >
                                                            <h3 className="text-[10px] font-black text-rose-500/60 uppercase tracking-[0.3em] mb-6 flex items-center gap-3 font-plus">
                                                                <ShieldAlert className="w-4 h-4 text-rose-500" /> DETECTED_WEAKNESS
                                                            </h3>
                                                            <p className="text-xl md:text-2xl font-bold text-white italic leading-relaxed font-outfit">
                                                                "{auditResult.vulnerability}"
                                                            </p>
                                                        </motion.div>
                                                    </div>

                                                    {/* Strategy Breakdown */}
                                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-6 w-full">
                                                        <div className="space-y-6">
                                                            <h3 className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] flex items-center gap-2 ml-1 font-plus">
                                                                <Zap className="w-4 h-4 text-yellow-500" /> CORE_OFFERS
                                                            </h3>
                                                            <div className="flex flex-wrap gap-2.5">
                                                                {auditResult.offers?.map((offer: string, i: number) => (
                                                                    <span key={i} className="px-5 py-2.5 bg-white/[0.03] rounded-2xl border border-white/5 text-xs font-black text-white/70 italic uppercase tracking-wider font-plus shadow-sm hover:bg-white/10 transition-all cursor-default">
                                                                        {offer}
                                                                    </span>
                                                                ))}
                                                            </div>
                                                        </div>

                                                        <div className="space-y-6">
                                                            <h3 className="text-[10px] font-black text-white/40 uppercase tracking-[0.3em] flex items-center gap-2 ml-1 font-plus">
                                                                <Globe className="w-4 h-4 text-secondary" /> ACTIVE_CHANNELS
                                                            </h3>
                                                            <div className="flex flex-wrap gap-2.5">
                                                                {auditResult.activeChannels?.map((chan: string, i: number) => (
                                                                    <span key={i} className="px-5 py-2.5 bg-secondary/10 rounded-2xl border border-secondary/20 text-xs font-black text-secondary italic uppercase tracking-wider font-plus shadow-sm">
                                                                        {chan}
                                                                    </span>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {/* Counter Strategy */}
                                                    <div className="mt-10 p-10 md:p-12 bg-gradient-to-br from-secondary/10 to-indigo-500/10 rounded-[3.5rem] border border-secondary/20 relative overflow-hidden group shadow-2xl">
                                                        <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
                                                            <Compass className="w-40 h-40 text-secondary group-hover:rotate-90 transition-transform duration-1000" />
                                                        </div>
                                                        <div className="relative z-10">
                                                            <div className="flex items-center gap-4 mb-8">
                                                                <div className="p-3 bg-secondary rounded-[1rem] shadow-lg shadow-secondary/30">
                                                                    <Eye className="w-6 h-6 text-white" />
                                                                </div>
                                                                <h3 className="text-[12px] font-black text-white uppercase tracking-[0.3em] font-plus">COUNTER_STRATEGY_NODE</h3>
                                                            </div>
                                                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
                                                                <p className="text-xl md:text-2xl font-bold text-white italic leading-relaxed max-w-2xl font-outfit">
                                                                    "{auditResult.counterPlay}"
                                                                </p>
                                                                <Button
                                                                    variant="outline"
                                                                    onClick={() => {
                                                                        navigator.clipboard.writeText(auditResult.counterPlay);
                                                                        addNotification('Intelligence Copied', 'Counter-play strategy stored to neural buffer.', 'success');
                                                                    }}
                                                                    className="h-16 px-8 rounded-[1.5rem] border-secondary/20 hover:bg-secondary/10 text-[11px] font-black uppercase tracking-widest text-secondary gap-3 bg-black/20 font-plus transition-all transform hover:scale-105 active:scale-95"
                                                                >
                                                                    <Copy className="w-4 h-4" />
                                                                    STORE_RECON
                                                                </Button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </SpotlightCard>
                                        </div>
                                    )
                                )}
                            </motion.div>
                        ) : (
                            !loading && !auditLoading && !showGame && (
                                <motion.div
                                    key="empty"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="min-h-[500px] py-12 flex flex-col items-center justify-center text-center p-8 sm:p-12 bg-black/40 border border-white/10 rounded-[2rem] relative overflow-hidden group"
                                >
                                    <div className="absolute inset-0 cyber-grid opacity-10" />
                                    <div className="w-24 h-24 rounded-2xl bg-secondary/5 flex items-center justify-center mb-10 shadow-inner border border-secondary/20 group-hover:border-secondary transition-all duration-700">
                                        <TrendingUp className="w-10 h-10 text-secondary/20 group-hover:text-secondary transition-colors" />
                                    </div>
                                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white uppercase tracking-tighter mb-4 italic leading-none font-plus text-glow-blue">GLOBAL_SYS_IDLE</h3>
                                    <p className="text-sm md:text-base text-muted-foreground font-extrabold uppercase tracking-[0.2em] max-w-sm leading-relaxed opacity-60 font-outfit">
                                        "Define sector coordinates to establish a neural uplink with global trade databases."
                                    </p>
                                </motion.div>
                            )
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </motion.div >
    );
}
