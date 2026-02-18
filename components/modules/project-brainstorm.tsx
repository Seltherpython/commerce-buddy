'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
    GraduationCap,
    Code2,
    Lightbulb,
    Star,
    Copy,
    Search,
    ArrowRight,
    Zap,
    Trophy,
    BrainCircuit,
    Activity,
    Cpu,
    Target,
    ZapOff,
    MoveRight,
    Map,
    Layers,
    Clock,
    Sparkles,
    Gamepad2,
    ShieldAlert
} from 'lucide-react';
import { NeuralArcade } from '@/components/shared/neural-arcade';
import { CustomSelect } from '@/components/ui/select';
import { SpotlightCard, ShinyText, DecryptedText } from '@/components/react-bits';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { checkRequestStatus, incrementRequests } from '@/lib/credits';
import { useNotifications } from '@/components/shared/notification-provider';

const difficultyOptions = [
    { value: 'Beginner', label: 'Beginner' },
    { value: 'Intermediate', label: 'Intermediate' },
    { value: 'Advanced', label: 'Advanced' },
];

export function ProjectBrainstorm() {
    const [form, setForm] = useState({ skills: '', interests: '', difficulty: 'Intermediate' });
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [showGame, setShowGame] = useState(false);
    const { addNotification } = useNotifications();

    const handleGenerate = async () => {
        if (!form.skills) return;

        const { canRequest, message } = checkRequestStatus();
        if (!canRequest) {
            addNotification('Limit Reached', message || 'You have reached your request limit.', 'error');
            return;
        }

        setLoading(true);
        const fullPrompt = `Suggest coding projects. Skills: ${form.skills}. Interests: ${form.interests}. Difficulty: ${form.difficulty}.`;

        try {
            const res = await fetch('/api/hunt-products', {
                method: 'POST', body: JSON.stringify({ text: fullPrompt, type: 'projectIdeas' })
            });
            const data = await res.json();
            setResult(data);
            incrementRequests();
            addNotification('Strategies Generated', 'Project nodes calculated successfully.', 'success');
        } catch (e) {
            addNotification('Logic Error', 'Unable to reach roadmap servers.', 'error');
        }
        setLoading(false);
    }

    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-10 pb-24 font-sans text-foreground">
            {/* Header section optimized for all screens */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-1">
                <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-secondary/10 flex items-center justify-center border border-secondary/20 shadow-[0_0_20px_rgba(14,165,233,0.1)] group shrink-0">
                            <Map className="w-6 h-6 md:w-7 md:h-7 text-secondary group-hover:scale-110 transition-transform" />
                        </div>
                        <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tighter text-white uppercase leading-none font-plus">
                            STRATEGY <span className="text-secondary italic">ARCHITECT</span>
                        </h1>
                    </div>
                    <p className="text-muted-foreground font-medium italic max-w-xl text-sm md:text-base lg:text-lg opacity-80 leading-relaxed font-outfit">
                        Establish high-velocity project roadmaps and synchronize target market penetration strategies.
                    </p>
                </div>
                <div className="flex gap-3 shrink-0">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setShowGame(true)}
                        className="w-10 h-10 rounded-xl bg-accent/20 border border-border hover:bg-primary hover:text-white transition-all"
                        title="Open Neural Arcade"
                    >
                        <Gamepad2 className="w-5 h-5" />
                    </Button>
                    <div className="px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 flex items-center gap-2">
                        <Activity className="w-4 h-4 text-secondary animate-pulse" />
                        <span className="text-[9px] font-black text-secondary uppercase tracking-[0.2em] hidden sm:inline font-plus">LINK_ACTIVE</span>
                        <span className="text-[9px] font-black text-secondary uppercase tracking-[0.2em] sm:hidden font-plus">ACTIVE</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                {/* Input Column - Sticky on large screens */}
                <div className="lg:col-span-4 space-y-8">
                    <SpotlightCard className="border-border bg-card shadow-2xl rounded-[2.5rem] overflow-visible" spotlightColor="rgba(59, 130, 246, 0.15)">
                        <div className="p-6 sm:p-8 space-y-8">
                            <div className="space-y-6">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em] ml-1">Your Skills</label>
                                    <div className="relative group">
                                        <Cpu className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary/40 group-focus-within:text-secondary transition-colors" />
                                        <Input
                                            placeholder="e.g. Next.js, Python, AI Labs"
                                            value={form.skills}
                                            onChange={e => setForm({ ...form, skills: e.target.value })}
                                            className="pl-12 bg-black/40 h-14 md:h-16 rounded-2xl border-white/5 font-extrabold text-sm md:text-base shadow-inner focus:ring-1 focus:ring-secondary/20 transition-all placeholder:font-medium placeholder:italic font-plus"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em] ml-1">Industry or Interest</label>
                                    <div className="relative group">
                                        <Target className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary/40 group-focus-within:text-secondary transition-colors" />
                                        <Input
                                            placeholder="e.g. Fintech, De-Com, AgTech"
                                            value={form.interests}
                                            onChange={e => setForm({ ...form, interests: e.target.value })}
                                            className="pl-12 bg-black/40 h-14 md:h-16 rounded-2xl border-white/5 font-extrabold text-sm md:text-base shadow-inner focus:ring-1 focus:ring-secondary/20 transition-all placeholder:font-medium placeholder:italic font-plus"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em] ml-1">Complexity</label>
                                    <CustomSelect options={difficultyOptions} value={form.difficulty} onChange={val => setForm({ ...form, difficulty: val })} triggerClassName="bg-accent/30 h-14 rounded-2xl border-border font-bold shadow-inner" />
                                </div>
                            </div>
                            <Button
                                onClick={handleGenerate}
                                disabled={loading || !form.skills}
                                className="w-full bg-secondary hover:bg-secondary/90 text-white font-extrabold uppercase tracking-widest h-14 md:h-16 rounded-2xl shadow-[0_0_20px_rgba(14,165,233,0.2)] group active:scale-95 transition-all text-[10px] md:text-xs font-plus"
                            >
                                {loading ? (
                                    <span className="flex items-center justify-center gap-3">
                                        <div className="w-4 h-4 md:w-5 md:h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        LOGIC_RESOLVING...
                                    </span>
                                ) : (
                                    <span className="flex items-center justify-center gap-2">
                                        EXECUTE_BRAINSTORM <MoveRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </span>
                                )}
                            </Button>
                        </div>
                    </SpotlightCard>

                    <Card className="p-8 rounded-[2.5rem] bg-accent/10 border border-border/50 hidden lg:block">
                        <div className="flex items-start gap-4">
                            <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                                <BrainCircuit className="w-5 h-5 text-secondary" />
                            </div>
                            <div className="space-y-2">
                                <h4 className="text-[10px] font-extrabold text-white uppercase tracking-[0.3em] font-plus">ROI Engine</h4>
                                <p className="text-xs text-muted-foreground leading-relaxed font-medium italic font-outfit">
                                    Isolating untapped market segments with high-yield career potential.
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
                                className="space-y-12"
                            >
                                {result.error ? (
                                    <SpotlightCard className="p-10 rounded-[2.5rem] bg-red-500/10 border border-red-500/20 shadow-xl flex flex-col items-center justify-center text-center" spotlightColor="rgba(239, 68, 68, 0.1)">
                                        <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center mb-6">
                                            <ShieldAlert className="w-10 h-10 text-red-500" />
                                        </div>
                                        <h3 className="text-2xl font-black text-red-500 uppercase tracking-widest mb-3">Logic Error</h3>
                                        <p className="text-base text-red-200/60 font-medium max-w-lg mx-auto leading-relaxed">{result.details || result.message || "The analysis failed. Please try again with different parameters."}</p>
                                        <Button
                                            onClick={() => setResult(null)}
                                            className="mt-8 bg-red-500 hover:bg-red-600 text-white font-bold h-12 px-8 rounded-xl"
                                        >
                                            Reset Terminal
                                        </Button>
                                    </SpotlightCard>
                                ) : (
                                    <>
                                        <SpotlightCard className="p-8 sm:p-10 rounded-[2.5rem] bg-[#0c0c0c] border border-white/5 shadow-2xl relative overflow-hidden group" spotlightColor="rgba(59, 130, 246, 0.05)">
                                            <div className="flex flex-col sm:flex-row gap-6 sm:gap-8 items-start relative z-10">
                                                <div className="w-16 h-16 rounded-[1.5rem] bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-500 shrink-0 shadow-lg shadow-amber-500/5 group-hover:scale-110 transition-transform">
                                                    <Trophy className="w-8 h-8" />
                                                </div>
                                                <div className="space-y-3">
                                                    <h4 className="text-[10px] font-extrabold text-amber-500 uppercase tracking-[0.4em] font-plus">Global Alpha Intelligence</h4>
                                                    <p className="text-xl sm:text-2xl font-extrabold text-white leading-tight italic break-words font-plus">"{result.careerTip}"</p>
                                                </div>
                                            </div>
                                            <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-125 transition-transform duration-1000 hidden sm:block">
                                                <Zap className="w-48 h-48 text-secondary" />
                                            </div>
                                        </SpotlightCard>

                                        <div className="space-y-10">
                                            <div className="flex items-center justify-between px-4 border-l-4 border-secondary">
                                                <h3 className="text-lg sm:text-xl font-extrabold text-white uppercase tracking-widest italic font-plus">Phased Roadmaps <span className="text-muted-foreground/50 font-extrabold not-italic ml-2">/ Logical Sequence</span></h3>
                                            </div>

                                            <div className="grid grid-cols-1 gap-10">
                                                {result.ideas?.map((idea: any, i: number) => (
                                                    <SpotlightCard key={i} className="bg-[#0c0c0c] border border-white/5 border-l-8 border-l-secondary shadow-2xl rounded-[2.5rem] overflow-hidden group" spotlightColor="rgba(14, 165, 233, 0.05)">
                                                        <div className="p-8 sm:p-10">
                                                            <div className="flex flex-col lg:flex-row justify-between items-start gap-8 mb-10 pb-10 border-b border-white/5">
                                                                <div className="space-y-4 max-w-2xl">
                                                                    <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-secondary/10 rounded-full border border-secondary/20">
                                                                        <span className="text-[10px] font-extrabold text-secondary uppercase tracking-[0.3em] font-plus">PROJECT #{i + 1}</span>
                                                                    </div>
                                                                    <h3 className="text-3xl md:text-4xl font-extrabold text-white uppercase tracking-tighter italic leading-none break-words font-plus">{idea.title}</h3>
                                                                    <p className="text-lg md:text-xl font-extrabold text-white/50 italic leading-tight break-words font-plus">"{idea.tagline}"</p>
                                                                </div>
                                                                <div className="flex flex-row lg:flex-col items-center lg:items-end gap-4 lg:gap-3 w-full lg:w-auto">
                                                                    <div className="flex items-center gap-2">
                                                                        <span className="px-5 py-2 bg-secondary/10 text-secondary border border-secondary/20 rounded-xl text-[10px] font-extrabold uppercase tracking-widest italic font-plus">{idea.difficulty?.split(' ')[0]}</span>
                                                                    </div>
                                                                    <div className="flex items-center gap-2 text-[10px] font-extrabold text-muted-foreground uppercase tracking-[0.2em] bg-white/5 px-4 py-2 rounded-xl border border-white/5 font-plus font-mono">
                                                                        <Clock className="w-3 h-3" /> {idea.estimatedTime} BUILD
                                                                    </div>
                                                                </div>
                                                            </div>

                                                            <div className="grid grid-cols-1 xl:grid-cols-12 gap-10 sm:gap-12 mb-10">
                                                                <div className="xl:col-span-7 space-y-8">
                                                                    <h4 className="text-[11px] font-extrabold text-white uppercase tracking-[0.4em] flex items-center gap-3 font-plus">
                                                                        <Code2 className="w-4 h-4 text-secondary" /> Core Engine Functionality
                                                                    </h4>
                                                                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                                        {idea.keyFeatures?.map((f: string, j: number) => (
                                                                            <li key={j} className="flex gap-4 p-4 bg-white/5 rounded-2xl border border-white/5 group/item hover:border-secondary/30 transition-all">
                                                                                <div className="w-2 h-2 rounded-full bg-secondary mt-2 shrink-0 group-hover/item:scale-150 transition-transform" />
                                                                                <span className="text-sm font-medium text-white/70 italic leading-relaxed break-words font-outfit">{f}</span>
                                                                            </li>
                                                                        ))}
                                                                    </ul>
                                                                </div>
                                                                <div className="xl:col-span-5 flex">
                                                                    <SpotlightCard className="flex-1 p-8 sm:p-10 bg-emerald-500/5 border border-emerald-500/10 rounded-[2.5rem] relative overflow-hidden group/box" spotlightColor="rgba(16, 185, 129, 0.1)">
                                                                        <div className="absolute top-0 right-0 p-6 opacity-5 group-hover/box:rotate-12 transition-transform hidden sm:block">
                                                                            <GraduationCap className="w-24 h-24 text-emerald-500" />
                                                                        </div>
                                                                        <h4 className="text-[11px] font-extrabold text-emerald-500 uppercase tracking-[0.4em] mb-4 flex items-center gap-3 relative z-10 font-plus">
                                                                            <Sparkles className="w-4 h-4" /> Intellectual Yield
                                                                        </h4>
                                                                        <p className="text-lg font-extrabold text-white leading-relaxed italic relative z-10 break-words font-plus">
                                                                            "{idea.learningOutcome}"
                                                                        </p>
                                                                    </SpotlightCard>
                                                                </div>
                                                            </div>

                                                            <div className="p-6 sm:p-8 bg-white/5 rounded-2xl border border-white/5 flex flex-col md:flex-row items-center justify-between gap-6 group/alpha hover:border-secondary/50 transition-all">
                                                                <div className="space-y-3 w-full">
                                                                    <div className="flex items-center gap-3">
                                                                        <Activity className="w-4 h-4 text-secondary" />
                                                                        <p className="text-[10px] font-extrabold text-secondary uppercase tracking-[0.4em] font-plus">Resume Cluster Alpha</p>
                                                                    </div>
                                                                    <p className="text-base sm:text-lg font-extrabold text-white/70 italic group-hover/alpha:opacity-100 transition-opacity leading-snug break-words font-plus">"{idea.resumeBullet}"</p>
                                                                </div>
                                                                <Button
                                                                    variant="ghost"
                                                                    size="icon"
                                                                    onClick={() => {
                                                                        navigator.clipboard.writeText(idea.resumeBullet);
                                                                        addNotification('Alpha Logged', 'Resume cluster copied to memory.', 'success');
                                                                    }}
                                                                    className="text-muted-foreground hover:text-secondary hover:bg-secondary/10 rounded-2xl transition-all h-14 w-14 shrink-0 border border-white/5 bg-white/5"
                                                                >
                                                                    <Copy className="w-5 h-5" />
                                                                </Button>
                                                            </div>
                                                        </div>
                                                    </SpotlightCard>
                                                ))}
                                            </div>
                                        </div>
                                    </>
                                )}
                            </motion.div>
                        ) : (
                            !showGame && (
                                <motion.div
                                    key="empty"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    className="h-[700px] flex flex-col items-center justify-center text-center p-8 sm:p-12 bg-white/[0.02] border-2 border-dashed border-white/5 rounded-[2.5rem] relative overflow-hidden group"
                                >
                                    <div className="absolute inset-0 bg-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                                    <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-white/5 flex items-center justify-center mb-10 shadow-inner border border-white/5 group-hover:scale-110 transition-transform duration-700">
                                        <Lightbulb className="w-10 h-10 md:w-14 md:h-14 text-muted-foreground/30 group-hover:text-secondary transition-colors" />
                                    </div>
                                    <h3 className="text-2xl md:text-3xl font-extrabold text-white uppercase tracking-tighter mb-4 italic font-plus">Project Generator Offline</h3>
                                    <p className="text-base md:text-xl text-muted-foreground font-medium italic max-w-sm leading-relaxed opacity-60 font-outfit">
                                        Submit technical coordinates to generate job-winning project strategies and roadmaps.
                                    </p>
                                </motion.div>
                            )
                        )}
                    </AnimatePresence>
                </div>
            </div>
            <AnimatePresence>
                {showGame && (
                    <NeuralArcade onExit={() => setShowGame(false)} className="rounded-[4.5rem]" />
                )}
            </AnimatePresence>
        </motion.div >
    );
}
