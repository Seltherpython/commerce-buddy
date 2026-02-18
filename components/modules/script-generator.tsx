'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
    Video, Sparkles, Copy, Play, Film, Music, Hash, Zap, Search, FilmIcon, Clapperboard, MoveRight, Activity, TrendingUp, Layers, Camera,
    Gamepad2,
    ShieldAlert
} from 'lucide-react';
import { NeuralArcade } from '@/components/shared/neural-arcade';
import { CustomSelect } from '@/components/ui/select';
import { SpotlightCard } from '@/components/react-bits';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { checkRequestStatus, incrementRequests } from '@/lib/credits';
import { useNotifications } from '@/components/shared/notification-provider';

const platformOptions = [
    { value: 'TikTok', label: 'TikTok' },
    { value: 'Instagram Reels', label: 'Instagram Reels' },
    { value: 'YouTube Shorts', label: 'YouTube Shorts' },
];

const toneOptions = [
    { value: 'High Energy', label: 'High Energy' },
    { value: 'Aesthetic / Chill', label: 'Aesthetic / Chill' },
    { value: 'Educational', label: 'Educational' },
    { value: 'Humorous', label: 'Humorous' },
];

export function ScriptGenerator() {
    const [form, setForm] = useState({ product: '', platform: 'TikTok', tone: 'High Energy', length: '15-30s' });
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [showGame, setShowGame] = useState(false);
    const { addNotification } = useNotifications();

    const handleGenerate = async () => {
        if (!form.product) return;

        const { canRequest, message } = checkRequestStatus();
        if (!canRequest) {
            addNotification('Limit Reached', message || 'You have reached your request limit.', 'error');
            return;
        }

        setLoading(true);
        const fullPrompt = `Generate a viral script for ${form.product}. Platform: ${form.platform}. Tone: ${form.tone}. Length: ${form.length}. Provide: hook, storybord (visual/audio), viral tags, and pro-tips.`;

        try {
            const res = await fetch('/api/hunt-products', {
                method: 'POST', body: JSON.stringify({ text: fullPrompt, type: 'scriptLab' })
            });
            const data = await res.json();
            setResult(data);
            incrementRequests();
            addNotification('Script Ready', 'Viral storyboard compiled successfully.', 'success');
        } catch (e) {
            addNotification('Sync Error', 'Unable to reach the script engine.', 'error');
        }
        setLoading(false);
    }

    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-10 pb-24 font-sans">
            {/* Header */}
            {/* Header section optimized for responsive scaling */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-1">
                <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-secondary/10 flex items-center justify-center border border-secondary/20 shadow-[0_0_20px_rgba(14,165,233,0.1)] group shrink-0">
                            <Clapperboard className="w-6 h-6 md:w-7 md:h-7 text-secondary group-hover:-rotate-12 transition-transform" />
                        </div>
                        <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tighter text-white uppercase leading-none font-plus">
                            SCRIPT <span className="text-secondary italic">ARCHITECT</span>
                        </h1>
                    </div>
                    <p className="text-muted-foreground font-medium italic max-w-xl text-sm md:text-base lg:text-lg opacity-80 leading-relaxed font-outfit">
                        Create viral video scripts for TikTok and Reels that keep people watching.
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

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Input Column */}
                <div className="lg:col-span-4 space-y-6 md:space-y-8">
                    <SpotlightCard className="border-border bg-card shadow-2xl rounded-[2rem] md:rounded-[2.5rem] overflow-visible" spotlightColor="rgba(59, 130, 246, 0.15)">
                        <div className="p-6 md:p-8 space-y-6 md:space-y-8">
                            <div className="space-y-5 md:space-y-6">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em]">Product or Topic</label>
                                    <div className="relative group">
                                        <Camera className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary/40 group-focus-within:text-secondary transition-colors" />
                                        <Input
                                            placeholder="What are we scripting?"
                                            value={form.product}
                                            onChange={e => setForm({ ...form, product: e.target.value })}
                                            className="pl-12 bg-black/40 h-14 md:h-16 rounded-2xl border-white/5 font-extrabold text-sm md:text-base shadow-inner focus:ring-1 focus:ring-secondary/20 transition-all placeholder:font-medium placeholder:italic font-plus"
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 gap-6">
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em]">Platform</label>
                                        <CustomSelect options={platformOptions} value={form.platform} onChange={val => setForm({ ...form, platform: val })} triggerClassName="bg-accent/30 border-white/10" />
                                    </div>
                                    <div className="space-y-3">
                                        <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em]">Tone of Voice</label>
                                        <CustomSelect options={toneOptions} value={form.tone} onChange={val => setForm({ ...form, tone: val })} triggerClassName="bg-accent/30 border-white/10" />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em]">Video Length</label>
                                    <Input
                                        placeholder="e.g. 15-30s"
                                        value={form.length}
                                        onChange={e => setForm({ ...form, length: e.target.value })}
                                        className="bg-accent/30 h-14 md:h-16 rounded-2xl border-border font-black text-sm md:text-base shadow-inner focus:ring-4 focus:ring-primary/10 transition-all"
                                    />
                                </div>
                            </div>
                            <Button
                                onClick={handleGenerate}
                                disabled={loading || !form.product}
                                className="w-full bg-secondary hover:bg-secondary/90 text-white font-extrabold uppercase tracking-widest h-14 md:h-16 rounded-2xl shadow-[0_0_20px_rgba(14,165,233,0.2)] group active:scale-95 transition-all text-[10px] md:text-xs font-plus"
                            >
                                {loading ? (
                                    <span className="flex items-center justify-center gap-3">
                                        <div className="w-4 h-4 md:w-5 md:h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        WRITING...
                                    </span>
                                ) : (
                                    <span className="flex items-center justify-center gap-2">
                                        CREATE_SCRIPT <MoveRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </span>
                                )}
                            </Button>
                        </div>
                    </SpotlightCard>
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
                                    <SpotlightCard className="p-10 rounded-[2.5rem] bg-red-500/10 border border-red-500/20 shadow-xl flex flex-col items-center justify-center text-center" spotlightColor="rgba(239, 68, 68, 0.1)">
                                        <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center mb-6">
                                            <ShieldAlert className="w-10 h-10 text-red-500" />
                                        </div>
                                        <h3 className="text-2xl font-black text-red-500 uppercase tracking-widest mb-3">Something went wrong</h3>
                                        <p className="text-base text-red-200/60 font-medium max-w-lg mx-auto leading-relaxed">{result.details || result.message || "Failed to create script. Please check your connection and try again."}</p>
                                        <Button
                                            onClick={() => setResult(null)}
                                            className="mt-8 bg-red-500 hover:bg-red-600 text-white font-bold h-12 px-8 rounded-xl"
                                        >
                                            Try Again
                                        </Button>
                                    </SpotlightCard>
                                ) : (
                                    <>
                                        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
                                            <div className="md:col-span-8">
                                                <SpotlightCard className="p-10 bg-primary border-primary shadow-2xl shadow-primary/30 text-white h-full rounded-[3rem] relative overflow-hidden group">
                                                    <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:rotate-12 transition-transform duration-1000">
                                                        <Zap className="w-48 h-48 text-white fill-white" />
                                                    </div>
                                                    <div className="relative z-10 space-y-6">
                                                        <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-white/10 rounded-full border border-white/20">
                                                            <Zap className="w-4 h-4 text-yellow-300 fill-yellow-300" />
                                                            <h4 className="text-[10px] font-black uppercase tracking-widest">The Hook</h4>
                                                        </div>
                                                        <p className="text-3xl font-black leading-tight tracking-tighter italic break-words">
                                                            "{result.hook}"
                                                        </p>
                                                    </div>
                                                </SpotlightCard>
                                            </div>
                                            <div className="md:col-span-4 flex flex-col gap-8">
                                                <SpotlightCard className="flex-1 p-8 bg-card border border-border shadow-2xl rounded-[2.5rem] flex flex-col items-center justify-center text-center group" spotlightColor="rgba(59, 130, 246, 0.1)">
                                                    <p className="text-[11px] font-black text-muted-foreground uppercase tracking-[0.4em] mb-4">Viral Probability</p>
                                                    <p className="text-4xl font-black text-primary italic group-hover:scale-110 transition-transform">88%</p>
                                                    <div className="w-full h-2 bg-accent/50 rounded-full mt-6 overflow-hidden border border-border/50">
                                                        <motion.div
                                                            initial={{ width: 0 }}
                                                            animate={{ width: '88%' }}
                                                            transition={{ duration: 1.5, ease: "easeOut" }}
                                                            className="h-full bg-primary"
                                                        />
                                                    </div>
                                                </SpotlightCard>
                                            </div>
                                        </div>

                                        <div className="space-y-10">
                                            <div className="flex items-center justify-between px-4 border-l-4 border-primary">
                                                <h3 className="text-xl font-black text-foreground uppercase tracking-widest italic">Video Storyboard</h3>
                                            </div>
                                            <div className="grid grid-cols-1 gap-10">
                                                {(result.storyboard || []).map((step: any, i: number) => (
                                                    <SpotlightCard key={i} className="border-border bg-card shadow-2xl rounded-[3rem] overflow-hidden" spotlightColor="rgba(59, 130, 246, 0.03)">
                                                        <div className="p-10">
                                                            <div className="flex items-center gap-6 mb-10">
                                                                <div className="w-14 h-14 rounded-2xl bg-accent border border-border flex items-center justify-center text-primary text-xl font-black shadow-inner">
                                                                    0{i + 1}
                                                                </div>
                                                                <div className="h-0.5 flex-1 bg-gradient-to-r from-border to-transparent" />
                                                            </div>
                                                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                                                                <div className="space-y-4">
                                                                    <div className="flex items-center gap-4 text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em]">
                                                                        <FilmIcon className="w-4 h-4 text-primary" /> Visuals
                                                                    </div>
                                                                    <p className="text-lg font-bold text-foreground leading-relaxed italic break-words">{step.visual}</p>
                                                                </div>
                                                                <div className="space-y-4 p-8 bg-primary/5 rounded-[2.5rem] border border-primary/20 relative group hover:border-primary/50 transition-all">
                                                                    <div className="absolute top-6 right-6 opacity-10">
                                                                        <Music className="w-10 h-10 text-primary" />
                                                                    </div>
                                                                    <div className="flex items-center gap-4 text-[10px] font-black text-primary uppercase tracking-[0.4em]">
                                                                        <Music className="w-4 h-4" /> Audio / Voiceover
                                                                    </div>
                                                                    <p className="text-lg font-black text-foreground/80 leading-relaxed italic break-words">"{step.audio}"</p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </SpotlightCard>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                                            <SpotlightCard className="p-10 bg-card border border-border shadow-2xl rounded-[3rem] group" spotlightColor="rgba(59, 130, 246, 0.1)">
                                                <h4 className="text-[11px] font-black text-primary uppercase tracking-[0.4em] mb-6 flex items-center gap-3">
                                                    <Hash className="w-5 h-5" /> Viral Hashtags
                                                </h4>
                                                <div className="flex flex-wrap gap-3">
                                                    {(result.viralTags || []).map((tag: string, i: number) => (
                                                        <span key={i} className="px-5 py-2 bg-accent text-foreground/60 text-[11px] font-black rounded-xl border border-border uppercase tracking-tight hover:text-foreground transition-colors cursor-default">
                                                            #{tag}
                                                        </span>
                                                    ))}
                                                </div>
                                            </SpotlightCard>
                                            <SpotlightCard className="p-10 bg-emerald-500/5 border border-emerald-500/20 shadow-2xl rounded-[3rem] group" spotlightColor="rgba(16, 185, 129, 0.1)">
                                                <h4 className="text-[11px] font-black text-emerald-500 uppercase tracking-[0.4em] mb-6 flex items-center gap-3">
                                                    <Sparkles className="w-5 h-5 text-emerald-500" /> Pro Tip
                                                </h4>
                                                <p className="text-lg font-black text-emerald-700/80 dark:text-emerald-400/80 leading-relaxed italic break-words">
                                                    "{result.proTip}"
                                                </p>
                                            </SpotlightCard>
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
                                    className="h-[700px] flex flex-col items-center justify-center text-center p-12 bg-accent/5 border-2 border-dashed border-border rounded-[4rem] relative overflow-hidden group"
                                >
                                    <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                                    <div className="w-32 h-32 rounded-full bg-accent/50 flex items-center justify-center mb-10 shadow-inner border border-border/50 group-hover:scale-110 transition-transform duration-700">
                                        <Video className="w-14 h-14 text-muted-foreground/30 group-hover:text-primary transition-colors" />
                                    </div>
                                    <h3 className="text-3xl font-black text-foreground uppercase tracking-tighter mb-4 italic">No Scripts Yet</h3>
                                    <p className="text-xl text-muted-foreground font-bold italic max-w-sm leading-relaxed opacity-60">
                                        "Fill in the details on the left to create your viral script."
                                    </p>
                                </motion.div>
                            )
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </motion.div>
    );
}
