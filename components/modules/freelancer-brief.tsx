'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
    PenTool,
    CheckCircle2,
    Share2,
    Rocket,
    Copy,
    FileText,
    Banknote,
    Calendar,
    Users,
    Mail,
    Layers,
    PieChart,
    Zap,
    Target,
    Briefcase,
    Search,
    ShieldCheck,
    ShieldAlert,
    Cpu,
    AlertCircle,
    Info,
    MoveRight,
    Activity,
    TrendingUp,
    Gamepad2
} from 'lucide-react';
import { NeuralArcade } from '@/components/shared/neural-arcade';
import { CustomSelect } from '@/components/ui/select';
import { SpotlightCard } from '@/components/react-bits';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { checkRequestStatus, incrementRequests } from '@/lib/credits';
import { useNotifications } from '@/components/shared/notification-provider';

const experienceOptions = [
    { value: 'Junior (Low Cost)', label: 'Junior (Efficiency)' },
    { value: 'Mid-Senior (Standard)', label: 'Senior (Precision)' },
    { value: 'Expert (Premium)', label: 'Elite (Architect)' },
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

export function FreelancerBrief() {
    const [form, setForm] = useState({ client: '', budget: '', currency: 'USD', tone: 'Professional', brief: '', audience: '', timeline: '', experience: 'Mid-Senior (Standard)', style: '' });
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [activeTab, setActiveTab] = useState<'plan' | 'timeline' | 'budget' | 'social'>('plan');
    const [copied, setCopied] = useState<any>(null);
    const [showGame, setShowGame] = useState(false);
    const { addNotification } = useNotifications();

    useEffect(() => {
        const savedCurrency = localStorage.getItem('currency');
        if (savedCurrency) setForm(prev => ({ ...prev, currency: savedCurrency }));
    }, []);

    const handleGenerate = async () => {
        if (!form.brief) return;

        const { canRequest, message } = checkRequestStatus();
        if (!canRequest) {
            addNotification('Limit Reached', message || 'You have reached your request limit.', 'error');
            return;
        }

        setLoading(true);
        const fullPrompt = `Generate a freelancer asset package for: ${form.brief}. Client: ${form.client}. Budget: ${form.currency} ${form.budget}. Experience: ${form.experience}.`;

        try {
            const res = await fetch('/api/hunt-products', {
                method: 'POST', body: JSON.stringify({ text: fullPrompt, type: 'freelancer' })
            });
            const data = await res.json();
            setResult(data);
            incrementRequests();
            addNotification('Package Complete', 'Freelancer instructions synchronized.', 'success');
        } catch (e) {
            addNotification('Terminal Offline', 'Unable to reach deployment servers.', 'error');
        }
        setLoading(false);
    }

    const copyToClipboard = (text: string, id: any) => {
        navigator.clipboard.writeText(text);
        setCopied(id);
        addNotification('Data Copied', 'Segment stored to memory.', 'success');
        setTimeout(() => setCopied(null), 2000);
    };

    const TabButton = ({ id, label, icon: Icon }: any) => (
        <button
            onClick={() => setActiveTab(id)}
            className={cn(
                "flex-1 flex items-center justify-center gap-3 px-8 py-6 text-[10px] font-black uppercase tracking-[0.4em] transition-all relative overflow-hidden font-plus",
                activeTab === id
                    ? "text-secondary bg-secondary/5"
                    : "text-white/30 hover:text-white hover:bg-white/5"
            )}
        >
            <Icon className={cn("w-4 h-4 transition-colors", activeTab === id ? "text-secondary" : "text-white/20")} />
            <span className="hidden md:inline">{label}</span>
            {activeTab === id && (
                <motion.div layoutId="brief-tabs" className="absolute bottom-0 left-0 right-0 h-1 bg-secondary shadow-[0_0_15px_rgba(14,165,233,0.6)]" />
            )}
        </button>
    );

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-12 pb-24 font-sans text-foreground"
        >
            {/* Header section optimized for responsive scaling */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-white/5 pb-12">
                <div className="space-y-4">
                    <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                        <span className="text-[10px] font-black text-secondary uppercase tracking-[0.2em] font-plus">SYNC_ESTABLISHED</span>
                    </div>
                    <div className="flex items-center gap-5">
                        <div className="w-16 h-16 rounded-[2rem] bg-secondary/10 flex items-center justify-center border border-secondary/20 shadow-[0_0_20px_rgba(14,165,233,0.1)] group">
                            <Briefcase className="w-8 h-8 text-secondary group-hover:-rotate-12 transition-transform" />
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-white uppercase leading-none font-plus">
                            HIRE <span className="text-secondary italic text-glow-blue">TEAM</span>
                        </h1>
                    </div>
                </div>

                <div className="flex items-center gap-6">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setShowGame(true)}
                        className="w-12 h-12 rounded-[1.25rem] bg-secondary/5 border border-secondary/10 hover:bg-secondary hover:text-white transition-all shadow-lg shadow-secondary/5 group/game"
                        title="Open Neural Arcade"
                    >
                        <Gamepad2 className="w-6 h-6 group-hover/game:scale-110 transition-transform" />
                    </Button>
                    <div className="hidden md:block text-right">
                        <p className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] font-plus">PROTOCOL_VERSION</p>
                        <p className="text-sm font-black text-white/40 font-plus">v4.0.2_BRIEF</p>
                    </div>
                </div>
            </div>

            {/* Command Center - Elevated to Top */}
            <SpotlightCard className="relative z-[60] border-white/5 bg-[#0c0c0c] shadow-22xl rounded-[3.5rem] overflow-visible backdrop-blur-3xl" spotlightColor="rgba(14, 165, 233, 0.1)">
                <div className="p-8 md:p-12 space-y-10">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
                        <div className="lg:col-span-5 space-y-4">
                            <label className="text-[10px] font-black text-secondary/40 uppercase tracking-[0.4em] ml-1 font-plus">PROJECT_IDENTITY</label>
                            <div className="relative group">
                                <Target className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-secondary/40 group-focus-within:text-secondary transition-colors" />
                                <Input
                                    placeholder="What is the project name?"
                                    value={form.client}
                                    onChange={e => setForm({ ...form, client: e.target.value })}
                                    className="pl-16 bg-black/40 h-16 md:h-20 rounded-[1.5rem] md:rounded-[2.5rem] border-white/5 font-black text-sm md:text-base tracking-widest shadow-inner focus:ring-1 focus:ring-secondary/20 transition-all placeholder:text-white/10 font-plus"
                                />
                            </div>
                        </div>
                        <div className="lg:col-span-3 space-y-4">
                            <label className="text-[10px] font-black text-secondary/40 uppercase tracking-[0.4em] ml-1 font-plus">FREELANCER_LEVEL</label>
                            <CustomSelect options={experienceOptions} value={form.experience} onChange={val => setForm({ ...form, experience: val })} triggerClassName="bg-black/40 border-white/5 h-16 md:h-20 rounded-[1.5rem] md:rounded-[2.5rem] font-black text-sm md:text-base font-plus" />
                        </div>
                        <div className="lg:col-span-4">
                            <Button
                                onClick={handleGenerate}
                                disabled={loading || !form.brief}
                                className="w-full bg-secondary hover:bg-secondary/90 text-white font-black uppercase tracking-[0.2em] h-16 md:h-20 rounded-[1.5rem] md:rounded-[3rem] shadow-[0_0_30px_rgba(14,165,233,0.3)] group active:scale-95 transition-all text-[11px] md:text-sm relative overflow-hidden font-plus"
                            >
                                <AnimatePresence mode="wait">
                                    {loading ? (
                                        <motion.span key="loading" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-center gap-4 relative z-10">
                                            <div className="w-5 h-5 md:w-6 md:h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            SYNCING_PROTOCOLS...
                                        </motion.span>
                                    ) : (
                                        <motion.span key="idle" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-center gap-3 relative z-10">
                                            ESTABLISH_BRIEF <MoveRight className="w-6 h-6 group-hover:translate-x-3 transition-transform duration-500" />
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

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-10 border-t border-white/5">
                        <div className="lg:col-span-8 space-y-4">
                            <label className="text-[10px] font-black text-secondary/40 uppercase tracking-[0.4em] ml-1 font-plus">PROJECT_SCOPE</label>
                            <Textarea
                                placeholder="Core goals and deliverables..."
                                value={form.brief}
                                onChange={e => setForm({ ...form, brief: e.target.value })}
                                className="min-h-[140px] bg-black/20 border-white/5 rounded-[2rem] font-medium p-8 shadow-inner focus:ring-1 focus:ring-secondary/20 transition-all placeholder:text-white/10 text-base font-outfit leading-relaxed"
                            />
                        </div>
                        <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 gap-6 items-end">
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
                                <label className="text-[10px] font-black text-secondary/40 uppercase tracking-[0.4em] ml-1 font-plus">BUDGET</label>
                                <div className="relative">
                                    <Banknote className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary/40" />
                                    <Input
                                        placeholder="5000"
                                        value={form.budget}
                                        onChange={e => setForm({ ...form, budget: e.target.value })}
                                        className="pl-12 bg-black/20 h-14 rounded-2xl border-white/5 font-black text-[11px] shadow-sm font-plus"
                                    />
                                </div>
                            </div>
                            <div className="sm:col-span-2 space-y-4">
                                <label className="text-[10px] font-black text-secondary/40 uppercase tracking-[0.4em] ml-1 font-plus">ANALYSIS_STATUS</label>
                                <div className="px-5 py-4 bg-emerald-500/5 rounded-2xl border border-emerald-500/10 flex items-center justify-center gap-3">
                                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                    <span className="text-[10px] font-black text-emerald-500 uppercase tracking-[0.2em] font-plus">SYNTHESIS_READY</span>
                                </div>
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
                            {result.error ? (
                                <SpotlightCard className="p-16 rounded-[4rem] bg-red-500/10 border border-red-500/20 shadow-22xl flex flex-col items-center justify-center text-center py-24" spotlightColor="rgba(239, 68, 68, 0.1)">
                                    <div className="w-24 h-24 rounded-full bg-red-500/10 flex items-center justify-center mb-10 shadow-lg shadow-red-500/10">
                                        <ShieldAlert className="w-12 h-12 text-red-500" />
                                    </div>
                                    <h3 className="text-4xl font-black text-white uppercase tracking-tighter mb-4 font-plus text-glow-red">Sync Failed</h3>
                                    <p className="text-xl text-muted-foreground font-medium max-w-lg mx-auto leading-relaxed font-outfit uppercase tracking-tight">{result.details || result.message || "Failed to create brief. Please check your connection and try again."}</p>
                                    <Button
                                        onClick={() => setResult(null)}
                                        className="mt-12 bg-red-500 hover:bg-red-600 text-white font-black h-16 px-12 rounded-[1.5rem] font-plus uppercase tracking-[0.2em] shadow-xl shadow-red-500/20 active:scale-95 transition-all"
                                    >
                                        Restart Sequence
                                    </Button>
                                </SpotlightCard>
                            ) : (
                                <div className="bg-[#0c0c0c] border border-white/5 shadow-22xl rounded-[3.5rem] md:rounded-[4rem] overflow-hidden">
                                    <div className="flex border-b border-white/5 bg-white/[0.01] overflow-x-auto no-scrollbar">
                                        <TabButton id="plan" label="STRATEGY" icon={Rocket} />
                                        <TabButton id="timeline" label="ROADMAP" icon={Calendar} />
                                        <TabButton id="budget" label="FINANCIALS" icon={PieChart} />
                                        <TabButton id="social" label="OUTREACH" icon={Mail} />
                                    </div>

                                    <div className="p-6 md:p-12 space-y-12">
                                        {activeTab === 'plan' && (
                                            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="space-y-12">
                                                {result.neuralVision && (
                                                    <SpotlightCard className="p-8 bg-secondary/5 border border-secondary/20 rounded-[2.5rem] md:rounded-[3rem] relative overflow-hidden group/vision">
                                                        <div className="absolute -right-10 -bottom-10 opacity-5 group-hover/vision:scale-110 transition-transform">
                                                            <Cpu className="w-40 h-40 text-secondary" />
                                                        </div>
                                                        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                                                            <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center shrink-0 border border-secondary/20">
                                                                <Activity className="w-8 h-8 text-secondary animate-pulse" />
                                                            </div>
                                                            <div className="space-y-2 text-center md:text-left">
                                                                <h3 className="text-[10px] font-extrabold text-secondary uppercase tracking-[0.4em] font-plus">ALIGNMENT_PROTOCOL</h3>
                                                                <p className="text-xl md:text-2xl font-extrabold text-white italic leading-tight font-plus">"{result.neuralVision}"</p>
                                                            </div>
                                                        </div>
                                                    </SpotlightCard>
                                                )}

                                                <SpotlightCard className="p-8 md:p-14 bg-secondary shadow-[0_0_40px_rgba(14,165,233,0.2)] rounded-[2.5rem] md:rounded-[3.5rem] text-white relative overflow-hidden group border-none">
                                                    <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:rotate-12 transition-transform duration-1000 hidden md:block">
                                                        <Zap className="w-48 h-48 text-white" />
                                                    </div>
                                                    <div className="relative z-10 space-y-6">
                                                        <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/20 rounded-full border border-white/20 backdrop-blur-md">
                                                            <Zap className="w-4 h-4 text-white animate-pulse" />
                                                            <h4 className="text-[10px] font-extrabold uppercase tracking-widest font-plus">PROPOSAL_HOOK</h4>
                                                        </div>
                                                        <p className="text-2xl md:text-3xl lg:text-4xl font-extrabold leading-tight tracking-tighter italic font-plus">
                                                            "{result.proposalSnippet}"
                                                        </p>
                                                    </div>
                                                </SpotlightCard>

                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                                                    <div className="space-y-8">
                                                        <h4 className="text-[10px] font-extrabold text-white uppercase tracking-[0.4em] flex items-center gap-4 border-l-4 border-secondary/40 px-5 font-plus">
                                                            <Layers className="w-4 h-4 text-secondary" /> EXECUTION_PHASES
                                                        </h4>
                                                        <div className="space-y-4">
                                                            {(result.projectOutline || []).map((step: string, i: number) => (
                                                                <div key={i} className="flex gap-6 p-6 bg-white/[0.02] rounded-3xl border border-white/5 group hover:border-secondary/40 transition-all hover:bg-white/[0.04]">
                                                                    <span className="text-sm font-extrabold text-secondary bg-secondary/10 w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border border-secondary/10">0{i + 1}</span>
                                                                    <p className="text-base md:text-lg font-medium text-white/70 italic leading-relaxed pt-2 font-outfit">{step}</p>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </div>
                                                    <div className="space-y-10">
                                                        <div className="p-8 md:p-10 bg-emerald-500/5 border border-emerald-500/20 rounded-[2.5rem] md:rounded-[3rem] space-y-8">
                                                            <h4 className="text-[10px] font-extrabold text-emerald-500 uppercase tracking-[0.4em] flex items-center gap-4 font-plus">
                                                                <ShieldCheck className="w-5 h-5" /> CHECKLIST_SYNC
                                                            </h4>
                                                            <ul className="space-y-5">
                                                                {(result.onboardingChecklist || []).map((item: string, i: number) => (
                                                                    <li key={i} className="flex gap-4 text-base font-medium text-white/60 items-start italic leading-relaxed font-outfit">
                                                                        <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-500/60" /> {item}
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>
                                                        <div className="p-8 md:p-10 bg-amber-500/5 border border-amber-500/20 rounded-[2.5rem] md:rounded-[3rem] space-y-6">
                                                            <h4 className="text-[10px] font-extrabold text-amber-500 uppercase tracking-[0.4em] flex items-center gap-4 font-plus">
                                                                <ShieldAlert className="w-5 h-5" /> RISK_MITIGATION
                                                            </h4>
                                                            <div className="space-y-4 font-medium text-sm italic">
                                                                <div className="p-5 bg-amber-500/10 rounded-2xl border border-amber-500/10">
                                                                    <p className="text-[9px] font-extrabold uppercase text-amber-500 mb-2 tracking-widest font-plus">THREAT_VECTOR:</p>
                                                                    <p className="text-white/60 font-outfit">"{result.riskAssessment}"</p>
                                                                </div>
                                                                {result.riskMitigation && (
                                                                    <div className="p-5 bg-emerald-500/10 rounded-2xl border border-emerald-500/10">
                                                                        <p className="text-[9px] font-extrabold uppercase text-emerald-500 mb-2 tracking-widest font-plus">DEFENSE_PROTOCOL:</p>
                                                                        <p className="text-white/60 font-outfit">"{result.riskMitigation}"</p>
                                                                    </div>
                                                                )}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}

                                        {activeTab === 'timeline' && (
                                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-12">
                                                <div className="relative pl-14 border-l-2 border-secondary/20 space-y-14 ml-8">
                                                    {(result.timeline || []).map((item: string, i: number) => (
                                                        <div key={i} className="relative group">
                                                            <div className="absolute -left-[71px] top-2 w-14 h-14 rounded-[1.25rem] bg-[#0c0c0c] border border-white/5 shadow-xl flex items-center justify-center transition-all group-hover:scale-110 group-hover:border-secondary/50 group-hover:bg-secondary/10 group-hover:shadow-secondary/5">
                                                                <div className="w-4 h-4 rounded-full bg-secondary animate-pulse" />
                                                            </div>
                                                            <div className="p-10 bg-white/[0.02] rounded-[3rem] border border-white/5 hover:border-secondary/30 transition-all hover:bg-white/[0.04] shadow-inner group">
                                                                <div className="flex items-center gap-4 mb-4">
                                                                    <span className="text-[10px] font-black text-secondary uppercase tracking-[0.4em] font-plus">PHASE_0{i + 1}</span>
                                                                </div>
                                                                <p className="text-2xl md:text-3xl font-black text-white italic tracking-tight font-plus leading-tight">{item}</p>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </motion.div>
                                        )}

                                        {activeTab === 'budget' && (
                                            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="space-y-12">
                                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                    {(result.budgetBreakdown || []).map((item: string, i: number) => {
                                                        const [label, price] = item.includes(':') ? item.split(':') : [item, ''];
                                                        return (
                                                            <div key={i} className="p-10 bg-white/[0.02] rounded-[3rem] border border-white/5 flex items-center justify-between group hover:border-secondary/40 transition-all hover:bg-white/5 shadow-inner">
                                                                <div className="space-y-3">
                                                                    <p className="text-[10px] font-black text-white/30 uppercase tracking-[0.4em] font-plus">RESOURCE_NODE</p>
                                                                    <span className="text-xl font-black text-white italic font-plus uppercase">{label}</span>
                                                                </div>
                                                                <span className="text-2xl font-black text-secondary px-8 py-4 bg-secondary/10 rounded-2xl border border-secondary/20 shadow-lg shadow-secondary/5 font-plus">{price}</span>
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                                <div className="p-10 bg-secondary/5 rounded-[3.5rem] border border-secondary/20 flex gap-10 items-center shadow-inner">
                                                    <div className="w-20 h-20 rounded-[1.5rem] bg-secondary/10 flex items-center justify-center shrink-0 border border-secondary/20 shadow-lg shadow-secondary/5">
                                                        <Info className="w-10 h-10 text-secondary" />
                                                    </div>
                                                    <p className="text-lg md:text-xl font-medium text-white/40 leading-relaxed italic font-outfit">
                                                        "Benchmarks calculated relative to {form.experience} tier standards. Actual deployment costs may fluctuate based on specialized contractor seniority."
                                                    </p>
                                                </div>
                                            </motion.div>
                                        )}

                                        {activeTab === 'social' && (
                                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-16">
                                                <div className="space-y-10">
                                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 px-6 border-l-4 border-secondary/40">
                                                        <h4 className="text-xl md:text-2xl font-black text-white uppercase tracking-widest italic flex items-center gap-4 font-plus">
                                                            <Mail className="w-7 h-7 text-secondary" /> OUTREACH_PROTOCOL
                                                        </h4>
                                                        <Button
                                                            variant="ghost"
                                                            size="sm"
                                                            onClick={() => copyToClipboard(result.emailDraft, 'email')}
                                                            className="text-white/40 hover:text-white font-black uppercase text-[10px] tracking-[0.3em] h-14 px-8 rounded-full border border-white/5 hover:bg-secondary/10 transition-all group font-plus bg-black/20"
                                                        >
                                                            {copied === 'email' ? 'PROTOCOL_STORED' : 'CLONE_DRAFT'} <Copy className="w-4 h-4 ml-3 group-hover:scale-110 transition-transform" />
                                                        </Button>
                                                    </div>
                                                    <SpotlightCard className="p-10 md:p-14 bg-white/[0.02] rounded-[3.5rem] border border-white/5 relative overflow-hidden group shadow-inner" spotlightColor="rgba(14,165,233,0.05)">
                                                        <div className="absolute top-10 right-10 opacity-5 group-hover:scale-110 transition-transform duration-700">
                                                            <Mail className="w-48 h-48 text-secondary" />
                                                        </div>
                                                        <p className="text-lg md:text-xl lg:text-2xl font-medium text-white/70 leading-relaxed whitespace-pre-wrap italic font-outfit relative z-10">
                                                            {result.emailDraft}
                                                        </p>
                                                    </SpotlightCard>
                                                </div>

                                                <div className="space-y-12">
                                                    <h4 className="text-[10px] font-black text-white/30 uppercase tracking-[0.5em] flex items-center gap-5 px-6 font-plus">
                                                        <Share2 className="w-5 h-5 text-secondary" /> DISTRIBUTION_MATRIX
                                                    </h4>
                                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                                                        {(result.socialPosts || []).map((post: any, i: number) => (
                                                            <div key={i} className="p-10 bg-white/[0.02] rounded-[3.5rem] border border-white/5 relative group hover:border-secondary/40 transition-all hover:bg-white/[0.04] shadow-inner">
                                                                <div className="flex justify-between items-center mb-10">
                                                                    <span className="px-6 py-2.5 bg-secondary/10 text-secondary text-[10px] font-black rounded-full border border-secondary/20 uppercase tracking-[0.4em] font-plus shadow-sm shadow-secondary/5">{post.platform}</span>
                                                                    <Button
                                                                        size="sm"
                                                                        variant="ghost"
                                                                        className="h-12 px-6 rounded-full border border-white/5 hover:bg-secondary hover:text-white text-white/40 hover:text-white text-[10px] font-black uppercase tracking-widest gap-3 transition-all font-plus active:scale-95"
                                                                        onClick={() => copyToClipboard(post.content, i)}
                                                                    >
                                                                        <Copy className="w-4 h-4" />
                                                                        {copied === i ? 'CLONED' : 'CLONE'}
                                                                    </Button>
                                                                </div>
                                                                <p className="text-lg md:text-xl font-medium text-white/60 leading-relaxed italic whitespace-pre-wrap font-outfit">"{post.content}"</p>
                                                            </div>
                                                        ))}
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </div>
                                </div>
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
                                    <Briefcase className="w-14 h-14 text-secondary/20 group-hover:text-secondary transition-colors" />
                                </div>
                                <h3 className="text-3xl md:text-4xl font-black text-white uppercase tracking-tighter mb-6 italic leading-none font-plus text-glow-blue">TERMINAL_IDLE</h3>
                                <p className="text-lg md:text-xl text-muted-foreground font-black uppercase tracking-[0.2em] max-w-sm leading-relaxed opacity-60 font-outfit">
                                    "Synchronize your project parameters to establish a neural brief protocol."
                                </p>
                            </motion.div>
                        )
                    )}
                </AnimatePresence>
            </div>
        </motion.div>
    );
}
