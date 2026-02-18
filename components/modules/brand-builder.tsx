'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
    Zap,
    Palette,
    Type,
    Compass,
    Sparkles,
    Copy,
    CheckCircle2,
    Brush,
    Globe,
    Share2,
    Briefcase,
    Fingerprint,
    MoveRight,
    Search,
    PenTool,
    Feather,
    Layers,
    Activity,
    Target,
    AlertTriangle,
    ShieldAlert,
    Gamepad2
} from 'lucide-react';
import { NeuralArcade } from '@/components/shared/neural-arcade';
import { CustomSelect } from '@/components/ui/select';
import { ActionButton } from '@/components/ui/action-button';
import { SpotlightCard, DecryptedText, MagneticButton, StaggerContainer, StaggerItem, ShinyText, GradientText, PulseBadge } from '@/components/react-bits';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { checkRequestStatus, incrementRequests } from '@/lib/credits';
import { useNotifications } from '@/components/shared/notification-provider';

const industryOptions = [
    { value: 'Outdoor & Adventure', label: 'Outdoor & Adventure' },
    { value: 'E-commerce', label: 'E-commerce' },
    { value: 'SaaS / Tech', label: 'SaaS / Tech' },
    { value: 'Sports & Fitness', label: 'Sports & Fitness' },
    { value: 'Education', label: 'Education' },
    { value: 'Personal Brand', label: 'Personal Brand' },
    { value: 'Local Business', label: 'Local Business' },
    { value: 'Fintech', label: 'Fintech' },
    { value: 'Health & Wellness', label: 'Health & Wellness' },
    { value: 'Travel & Tourism', label: 'Travel & Tourism' },
];

export function BrandBuilder() {
    const [form, setForm] = useState({ name: '', niche: '', industry: 'Outdoor & Adventure', vibe: 'Modern & Minimal' });
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [showGame, setShowGame] = useState(false);
    const { addNotification } = useNotifications();

    const [loadingMessage, setLoadingMessage] = useState("COMPUTING IDENTITY...");

    const handleGenerate = async () => {
        if (!form.niche) return;

        const { canRequest, message } = checkRequestStatus();
        if (!canRequest) {
            addNotification('Limit Reached', message || 'You have reached your request limit.', 'error');
            return;
        }

        setLoading(true);
        setResult(null);

        const messages = ["SEARCHING...", "DESIGNING...", "ANALYZING...", "CREATING..."];
        let msgIndex = 0;
        const msgInterval = setInterval(() => {
            setLoadingMessage(messages[msgIndex]);
            msgIndex = (msgIndex + 1) % messages.length;
        }, 1500);

        const fullPrompt = `Architect a complete, production-ready brand identity for: ${form.niche}. 
        Current Name idea: ${form.name}. 
        Industry: ${form.industry}. 
        Vibe: ${form.vibe}. 
        Ensure the color palette is high-contrast and professional. 
        Brand story should be cinematic and inspiring.`;

        try {
            const res = await fetch('/api/hunt-products', {
                method: 'POST', body: JSON.stringify({ text: fullPrompt, type: 'brandArchitect' })
            });
            const data = await res.json();
            setResult(data);
            incrementRequests();
            addNotification('Identity Created', 'Brand protocols successfully archived.', 'success');
        } catch (e) {
            addNotification('Sync Error', 'Unable to establish brand uplink.', 'error');
        }
        clearInterval(msgInterval);
        setLoading(false);
    }

    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-10 pb-24 font-sans">
            {/* Header section optimized for responsive scaling */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-1">
                <div className="space-y-3">
                    <div className="flex items-center gap-3">
                        <div className="px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 flex items-center gap-2 shadow-[0_0_15px_rgba(14,165,233,0.1)] group cursor-default backdrop-blur-md">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary/50 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-secondary"></span>
                            </span>
                            <span className="text-[9px] font-extrabold text-secondary uppercase tracking-[0.2em] font-plus">IDENTITY_CORE_v3.1</span>
                        </div>
                        <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 opacity-40">
                            <div className="w-1 h-1 rounded-full bg-secondary" />
                            <span className="text-[8px] font-extrabold tracking-widest uppercase font-plus">AESTHETIC_SYNC: ACTIVE</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-white uppercase leading-none font-plus text-glow-blue">
                            BRAND <span className="text-secondary italic">ARCHITECT</span>
                        </h1>
                    </div>
                    <p className="text-sm md:text-base lg:text-lg text-muted-foreground font-medium italic max-w-xl opacity-80 leading-relaxed font-outfit">
                        Establish production-ready brand identities and cinematic narratives for your venture.
                    </p>
                </div>
                <div className="flex gap-3 shrink-0">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setShowGame(true)}
                        className="w-10 h-10 rounded-xl bg-accent/10 border border-white/10 hover:bg-primary hover:text-black transition-all"
                        title="Open Neural Arcade"
                    >
                        <Gamepad2 className="w-5 h-5" />
                    </Button>
                    <div className="px-5 py-2.5 rounded-full bg-secondary/10 border border-secondary/20 flex items-center gap-3 shadow-lg shadow-secondary/5">
                        <Activity className="w-4 h-4 text-secondary animate-pulse" />
                        <span className="text-[10px] font-black text-secondary uppercase tracking-[0.2em] font-plus">UPLINK_STABLE</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-4 space-y-6 md:space-y-8">
                    <SpotlightCard className="border-white/5 bg-[#080808] shadow-2xl rounded-[3rem] overflow-visible" spotlightColor="rgba(14, 165, 233, 0.15)">
                        <div className="p-10 space-y-10">
                            <div className="space-y-8">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-extrabold text-secondary/60 uppercase tracking-[0.3em] font-plus ml-1">BUSINESS_MODEL</label>
                                    <div className="relative group">
                                        <Textarea
                                            placeholder="Example: Eco-friendly skincare for sensitive skin..."
                                            value={form.niche}
                                            onChange={e => setForm({ ...form, niche: e.target.value })}
                                            className="min-h-[140px] md:min-h-[160px] bg-black/40 border-white/5 rounded-[2rem] font-medium p-6 shadow-inner focus:ring-1 focus:ring-secondary/20 transition-all placeholder:font-medium placeholder:italic placeholder:text-white/20 text-sm font-outfit"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-extrabold text-secondary/60 uppercase tracking-[0.3em] font-plus ml-1">INDUSTRY_SECTOR</label>
                                    <CustomSelect options={industryOptions} value={form.industry} onChange={val => setForm({ ...form, industry: val })} triggerClassName="bg-black/40 h-14 rounded-2xl border-white/5 font-extrabold shadow-inner font-plus" />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-extrabold text-secondary/60 uppercase tracking-[0.3em] font-plus ml-1">AESTHETIC_DIRECTION</label>
                                    <div className="relative group">
                                        <Layers className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary/40 group-focus-within:text-secondary transition-colors" />
                                        <Input
                                            placeholder="e.g. Cyberpunk, Minimalist, Luxury"
                                            value={form.vibe}
                                            onChange={e => setForm({ ...form, vibe: e.target.value })}
                                            className="pl-12 bg-black/40 h-14 md:h-16 rounded-2xl border-white/5 font-extrabold text-sm md:text-base shadow-inner focus:ring-1 focus:ring-secondary/20 transition-all placeholder:font-medium placeholder:italic placeholder:text-white/20 font-plus"
                                        />
                                    </div>
                                </div>
                            </div>
                            <Button
                                onClick={handleGenerate}
                                disabled={loading || !form.niche}
                                className="w-full bg-secondary hover:bg-secondary/90 text-white font-extrabold uppercase tracking-widest h-14 md:h-16 rounded-2xl shadow-[0_0_25px_rgba(14,165,233,0.3)] group active:scale-95 transition-all text-[11px] font-plus"
                            >
                                <AnimatePresence mode="wait">
                                    {loading ? (
                                        <motion.span key="loading" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-center gap-3 relative z-10">
                                            <div className="w-4 h-4 md:w-5 md:h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            {loadingMessage.toUpperCase()}
                                        </motion.span>
                                    ) : (
                                        <motion.span key="idle" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-center gap-2 relative z-10">
                                            BUILD_IDENTITY <MoveRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </Button>
                        </div>
                    </SpotlightCard>

                    <Card className="p-8 rounded-[2.5rem] bg-secondary/5 border border-secondary/10 shadow-xl group">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-secondary/10 border border-secondary/20 flex items-center justify-center shrink-0 shadow-inner group-hover:scale-110 transition-transform">
                                <Feather className="w-6 h-6 text-secondary" />
                            </div>
                            <div>
                                <h4 className="text-[11px] font-extrabold text-white uppercase tracking-[0.3em] mb-2 font-plus">Narrative Engine</h4>
                                <p className="text-xs text-muted-foreground leading-relaxed font-medium italic opacity-70 font-outfit">
                                    Establishing a unique brand personality and cinematic origin story for your venture.
                                </p>
                            </div>
                        </div>
                    </Card>
                </div>

                {/* Content Column */}
                <div className="lg:col-span-8 relative min-h-[750px]">
                    <AnimatePresence mode="wait">
                        {showGame && (
                            <NeuralArcade onExit={() => setShowGame(false)} className="rounded-[4.5rem]" />
                        )}

                        {result && !showGame ? (
                            <motion.div
                                key="results"
                                initial={{ opacity: 0, scale: 0.98, y: 20 }}
                                animate={{ opacity: 1, scale: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className="space-y-10"
                            >
                                {result.error ? (
                                    <SpotlightCard className="p-10 rounded-[3rem] bg-red-500/10 border border-red-500/20 shadow-xl flex flex-col items-center justify-center text-center" spotlightColor="rgba(239, 68, 68, 0.1)">
                                        <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center mb-6">
                                            <ShieldAlert className="w-10 h-10 text-red-500" />
                                        </div>
                                        <h3 className="text-2xl font-black text-red-500 uppercase tracking-widest mb-3 font-plus">Sync Failed</h3>
                                        <p className="text-base text-red-200/60 font-medium max-w-lg mx-auto leading-relaxed font-outfit">{result.details || result.message || "The brand flow engine desynchronized. Reboot the sequence and try again."}</p>
                                        <Button
                                            onClick={() => setResult(null)}
                                            className="mt-8 bg-red-500 hover:bg-red-600 text-white font-bold h-12 px-8 rounded-xl font-plus"
                                        >
                                            Reset Terminal
                                        </Button>
                                    </SpotlightCard>
                                ) : (
                                    <StaggerContainer className="space-y-12" staggerDelay={0.3}>
                                        <StaggerItem className="duration-700">
                                            <SpotlightCard className="p-10 md:p-16 rounded-[4rem] bg-[#0c0c0c] border border-white/5 shadow-2xl relative overflow-hidden group" spotlightColor="rgba(14, 165, 233, 0.1)">
                                                <div className="absolute top-0 right-0 p-16 opacity-5 group-hover:scale-110 group-hover:rotate-12 transition-all duration-1000 hidden md:block">
                                                    <Sparkles className="w-64 h-64 text-secondary" />
                                                </div>
                                                <div className="relative z-10 space-y-8">
                                                    <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-secondary/10 border border-secondary/20 text-[10px] font-extrabold text-secondary uppercase tracking-[0.4em] font-plus shadow-inner">
                                                        <PulseBadge pulseColor="bg-secondary">IDENTITY_ESTABLISHED</PulseBadge>
                                                    </div>
                                                    <div className="space-y-6">
                                                        <h3 className="text-3xl md:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1] uppercase italic break-words overflow-hidden font-plus">
                                                            <ShinyText text={result.brandName} />
                                                        </h3>
                                                        <p className="text-lg md:text-xl lg:text-2xl text-white/70 font-medium italic leading-relaxed max-w-3xl break-words font-outfit">
                                                            "{result.tagline}"
                                                        </p>
                                                    </div>
                                                    {result.alternativeNames && result.alternativeNames.length > 0 && (
                                                        <div className="space-y-4 pt-8 border-t border-white/5">
                                                            <h4 className="text-[10px] font-extrabold text-secondary/40 uppercase tracking-[0.5em] font-plus">SYSTEM_VARIATIONS</h4>
                                                            <div className="flex flex-wrap gap-3">
                                                                {result.alternativeNames.map((n: string, i: number) => (
                                                                    <span key={i} className="text-[10px] font-extrabold text-muted-foreground bg-white/[0.03] px-4 py-2 rounded-xl border border-white/5 uppercase tracking-widest italic font-plus hover:text-secondary hover:border-secondary/20 transition-all cursor-default shadow-inner">{n}</span>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    )}
                                                </div>
                                            </SpotlightCard>
                                        </StaggerItem>

                                        <StaggerItem>
                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                                <Card className="border-white/5 bg-[#0c0c0c] shadow-2xl rounded-[3rem] overflow-hidden group">
                                                    <CardHeader className="bg-white/[0.02] border-b border-white/5 py-8 px-10 flex flex-row items-center justify-between">
                                                        <CardTitle className="text-[10px] font-extrabold text-muted-foreground uppercase tracking-[0.4em] flex items-center gap-3 font-plus">
                                                            <Palette className="w-4 h-4 text-secondary" /> COLOR_PALETTE
                                                        </CardTitle>
                                                        <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                                                    </CardHeader>
                                                    <CardContent className="p-10">
                                                        <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-4">
                                                            {(result.colors || []).map((c: string, i: number) => (
                                                                <div key={i} className="space-y-3 group/color">
                                                                    <div
                                                                        className="h-14 md:h-16 rounded-2xl shadow-xl border border-white/10 group-hover/color:scale-110 transition-all duration-500 cursor-copy active:scale-95 flex items-center justify-center opacity-90 group-hover/color:opacity-100 shadow-inner"
                                                                        style={{ backgroundColor: c }}
                                                                        title="Click to Copy Hex"
                                                                        onClick={() => {
                                                                            navigator.clipboard.writeText(c);
                                                                            addNotification('Copied', `Hex ${c} archived.`, 'success');
                                                                        }}
                                                                    >
                                                                        <Copy className="w-3 h-3 text-white/40 group-hover/color:text-white transition-colors" />
                                                                    </div>
                                                                    <p className="text-[9px] md:text-[10px] font-black text-muted-foreground text-center tracking-tighter uppercase font-mono">{c}</p>
                                                                </div>
                                                            ))}
                                                        </div>
                                                    </CardContent>
                                                </Card>

                                                <Card className="border-white/5 bg-[#0c0c0c] shadow-2xl rounded-[3rem] overflow-hidden">
                                                    <CardHeader className="bg-white/[0.02] border-b border-white/5 py-8 px-10 flex flex-row items-center justify-between">
                                                        <CardTitle className="text-[10px] font-extrabold text-muted-foreground uppercase tracking-[0.4em] flex items-center gap-3 font-plus">
                                                            <Fingerprint className="w-4 h-4 text-secondary" /> IDENTITY_MATRIX
                                                        </CardTitle>
                                                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                                    </CardHeader>
                                                    <CardContent className="p-10 flex flex-wrap gap-2.5">
                                                        {(result.personality || []).map((p: string, i: number) => (
                                                            <span key={i} className="px-5 py-2.5 bg-secondary/10 rounded-2xl text-[10px] font-extrabold text-secondary border border-secondary/20 uppercase tracking-widest hover:bg-secondary hover:text-white transition-all cursor-default italic font-plus shadow-inner">
                                                                {p}
                                                            </span>
                                                        ))}
                                                        {result.targetArchetype && (
                                                            <span className="w-full mt-6 pt-6 border-t border-white/5 text-[10px] font-extrabold text-muted-foreground uppercase tracking-[0.4em] flex items-center gap-3 font-plus">
                                                                <Target className="w-4 h-4 text-secondary" /> Archetype: <span className="text-secondary italic">{result.targetArchetype}</span>
                                                            </span>
                                                        )}
                                                    </CardContent>
                                                </Card>
                                            </div>
                                        </StaggerItem>

                                        <StaggerItem className="duration-700">
                                            <Card className="border-white/5 bg-[#0c0c0c] shadow-2xl rounded-[3.5rem] overflow-hidden group">
                                                <div className="p-10 md:p-14 space-y-12">
                                                    <div className="flex items-center justify-between px-2">
                                                        <h4 className="text-[10px] font-extrabold text-muted-foreground uppercase tracking-[0.5em] flex items-center gap-3 font-plus">
                                                            <Globe className="w-5 h-5 text-secondary" /> CINEMATIC_NARRATIVE
                                                        </h4>
                                                        <div className="text-[10px] font-black text-secondary uppercase tracking-[0.3em] hidden md:block italic animate-pulse font-plus">
                                                            IDENTITY_LOCKED
                                                        </div>
                                                    </div>
                                                    <div className="p-10 md:p-14 bg-white/[0.02] rounded-[3rem] border border-white/5 relative group/story shadow-inner">
                                                        <div className="absolute -left-2 top-8 bottom-8 w-1.5 bg-secondary rounded-full opacity-30 group-hover/story:opacity-100 transition-opacity duration-700" />
                                                        <p className="text-lg md:text-xl lg:text-2xl text-white/90 font-medium leading-relaxed italic break-words whitespace-pre-wrap font-outfit">
                                                            "{result.brandStory}"
                                                        </p>
                                                    </div>
                                                    {result.visualVibe && (
                                                        <div className="text-sm md:text-base text-muted-foreground bg-secondary/5 p-8 rounded-[2rem] border border-secondary/10 italic font-medium leading-relaxed font-outfit shadow-inner">
                                                            <span className="text-secondary font-extrabold uppercase text-[10px] tracking-[0.4em] block mb-3 font-plus">System Aesthetic Protocol:</span>
                                                            {result.visualVibe}
                                                        </div>
                                                    )}
                                                    <div className="pt-10 flex flex-col md:flex-row items-center justify-between gap-10 border-t border-white/5">
                                                        <div className="flex gap-6 md:gap-10 overflow-x-auto pb-4 md:pb-0 w-full md:w-auto">
                                                            {[
                                                                { icon: Globe, label: 'Omni-Sync' },
                                                                { icon: Share2, label: 'Broadcast' },
                                                                { icon: Target, label: 'Precision' }
                                                            ].map((feat, i) => (
                                                                <span key={i} className="flex items-center gap-3 text-[10px] font-extrabold text-muted-foreground uppercase tracking-[0.3em] opacity-40 shrink-0 font-plus hover:opacity-100 transition-opacity">
                                                                    <feat.icon className="w-4 h-4 text-secondary" /> {feat.label}
                                                                </span>
                                                            ))}
                                                        </div>
                                                        <Button
                                                            onClick={() => {
                                                                navigator.clipboard.writeText(JSON.stringify(result, null, 2));
                                                                addNotification('Brand Copied', 'Full identity package stored to clipboard.', 'success');
                                                            }}
                                                            className="w-full md:w-auto bg-secondary hover:bg-secondary/90 text-white font-extrabold uppercase tracking-widest h-16 px-12 rounded-[2rem] shadow-2xl shadow-secondary/20 shrink-0 group-hover:scale-[1.03] transition-transform truncate font-plus"
                                                        >
                                                            DOWNLOAD_PACKAGE <Copy className="w-4 h-4 ml-4" />
                                                        </Button>
                                                    </div>
                                                </div>
                                            </Card>
                                        </StaggerItem>
                                    </StaggerContainer>
                                )}
                            </motion.div>
                        ) : (
                            !showGame && (
                                <motion.div
                                    key="empty"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="h-[750px] flex flex-col items-center justify-center text-center p-12 bg-white/[0.02] border-2 border-dashed border-white/5 rounded-[4rem] relative overflow-hidden group shadow-inner"
                                >
                                    <div className="absolute inset-0 bg-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                                    <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-white/5 flex items-center justify-center mb-10 shadow-2xl border border-white/5 group-hover:scale-110 transition-transform duration-700">
                                        <Compass className="w-10 h-10 md:w-14 md:h-14 text-muted-foreground/30 group-hover:text-secondary transition-colors" />
                                    </div>
                                    <h3 className="text-3xl md:text-4xl font-extrabold text-white uppercase tracking-tighter mb-4 italic font-plus">Identity Locked</h3>
                                    <p className="text-lg md:text-xl text-muted-foreground font-medium italic max-w-sm leading-relaxed opacity-60 font-outfit">
                                        Synchronize your brand parameters to establish a cinematic identity protocol.
                                    </p>
                                    <div className="mt-10 flex gap-4">
                                        {[0, 1, 2].map(i => (
                                            <div key={i} className="w-1.5 h-1.5 bg-white/10 rounded-full animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
                                        ))}
                                    </div>
                                </motion.div>
                            )
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </motion.div>
    );
}
