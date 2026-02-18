'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
    Calendar,
    Hash,
    Sparkles,
    Copy,
    ListChecks,
    TrendingUp,
    LayoutDashboard,
    Share2,
    BarChart3,
    Zap,
    MoveRight,
    Activity,
    Layers,
    Clock,
    Target,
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

const platforms = [
    { value: 'Instagram', label: 'Instagram' },
    { value: 'TikTok', label: 'TikTok' },
    { value: 'LinkedIn', label: 'LinkedIn' },
    { value: 'Twitter / X', label: 'Twitter / X' },
    { value: 'YouTube Shorts', label: 'YouTube Shorts' },
];

const frequencies = [
    { value: 'Daily (7 Posts)', label: 'Daily (7 Posts)' },
    { value: 'Every Other Day (4 Posts)', label: 'Every Other Day (4 Posts)' },
    { value: 'Weekly (1 Post)', label: 'Weekly (1 Post)' },
];

export function ContentCalendar() {
    const [form, setForm] = useState({ niche: '', platform: 'Instagram', frequency: 'Daily (7 Posts)' });
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [showGame, setShowGame] = useState(false);
    const { addNotification } = useNotifications();

    const handleGenerate = async () => {
        if (!form.niche) return;

        const { canRequest, message } = checkRequestStatus();
        if (!canRequest) {
            addNotification('Limit Reached', message || 'You have reached your request limit.', 'error');
            return;
        }

        setLoading(true);
        const fullPrompt = `Create a social media content calendar. Niche: ${form.niche}. Platform: ${form.platform}. Frequency: ${form.frequency}. Provide: growth tips, content pillars, and a list of posts with hook, caption, and hashtags.`;

        try {
            const res = await fetch('/api/hunt-products', {
                method: 'POST', body: JSON.stringify({ text: fullPrompt, type: 'contentCalendar' })
            });
            const data = await res.json();
            setResult(data);
            incrementRequests();
            addNotification('Planner Active', 'Content calendar successfully synchronized.', 'success');
        } catch (e) {
            addNotification('Terminal Offline', 'Unable to reach content servers.', 'error');
        }
        setLoading(false);
    }

    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-10 pb-24 font-sans">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-1">
                <div className="space-y-4">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 md:w-14 md:h-14 rounded-2xl bg-secondary/10 flex items-center justify-center border border-secondary/20 shadow-[0_0_20px_rgba(14,165,233,0.1)] group shrink-0">
                            <LayoutDashboard className="w-6 h-6 md:w-7 md:h-7 text-secondary group-hover:rotate-12 transition-transform" />
                        </div>
                        <h1 className="text-2xl md:text-3xl lg:text-4xl font-extrabold tracking-tighter text-white uppercase leading-none font-plus">
                            POST <span className="text-secondary italic">PLANNER</span>
                        </h1>
                    </div>
                    <p className="text-muted-foreground font-medium italic max-w-xl text-sm md:text-base lg:text-lg opacity-80 leading-relaxed font-outfit">
                        Orchestrate multi-platform distribution protocols and establish growth velocity.
                    </p>
                </div>
                <div className="flex gap-3 shrink-0">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setShowGame(true)}
                        className="w-10 h-10 rounded-xl bg-accent/20 border border-border hover:bg-blue-500 hover:text-white transition-all"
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
                                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em]">Topic or Niche</label>
                                    <div className="relative group">
                                        <Target className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary/40 group-focus-within:text-secondary transition-colors" />
                                        <Input
                                            placeholder="e.g. Luxury Real Estate"
                                            value={form.niche}
                                            onChange={e => setForm({ ...form, niche: e.target.value })}
                                            className="pl-12 bg-black/40 h-14 md:h-16 rounded-2xl border-white/5 font-extrabold text-sm md:text-base shadow-inner focus:ring-1 focus:ring-secondary/20 transition-all placeholder:font-medium placeholder:italic font-plus"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em]">Platform</label>
                                    <CustomSelect options={platforms} value={form.platform} onChange={val => setForm({ ...form, platform: val })} triggerClassName="bg-accent/30 border-white/10" />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em]">Post Frequency</label>
                                    <CustomSelect options={frequencies} value={form.frequency} onChange={val => setForm({ ...form, frequency: val })} triggerClassName="bg-accent/30 border-white/10" />
                                </div>
                            </div>
                            <Button
                                onClick={handleGenerate}
                                disabled={loading || !form.niche}
                                className="w-full bg-secondary hover:bg-secondary/90 text-white font-extrabold uppercase tracking-widest h-14 md:h-16 rounded-2xl shadow-[0_0_20px_rgba(14,165,233,0.2)] group active:scale-95 transition-all text-[10px] md:text-xs font-plus"
                            >
                                {loading ? (
                                    <span className="flex items-center justify-center gap-3">
                                        <div className="w-4 h-4 md:w-5 md:h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        MAPPING_REACH...
                                    </span>
                                ) : (
                                    <span className="flex items-center justify-center gap-2">
                                        EXECUTE_PLAN <MoveRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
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
                                        <h3 className="text-2xl font-black text-red-500 uppercase tracking-widest mb-3">Sync Failed</h3>
                                        <p className="text-base text-red-200/60 font-medium max-w-lg mx-auto leading-relaxed">{result.details || result.message || "The Content Hub desynchronized. Reboot the emission sequence and try again."}</p>
                                        <Button
                                            onClick={() => setResult(null)}
                                            className="mt-8 bg-red-500 hover:bg-red-600 text-white font-bold h-12 px-8 rounded-xl"
                                        >
                                            Reset Terminal
                                        </Button>
                                    </SpotlightCard>
                                ) : (
                                    <>
                                        <SpotlightCard className="p-10 rounded-[3rem] bg-primary border-primary shadow-2xl shadow-primary/30 text-white relative overflow-hidden group">
                                            <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:scale-110 transition-transform duration-1000">
                                                <TrendingUp className="w-48 h-48" />
                                            </div>
                                            <div className="relative z-10 space-y-6 pr-12">
                                                <div className="inline-flex px-4 py-1.5 bg-white/10 rounded-full border border-white/20">
                                                    <Sparkles className="w-4 h-4 text-yellow-300 mr-2" />
                                                    <span className="text-[10px] font-black uppercase tracking-widest">Growth Velocity Protocol</span>
                                                </div>
                                                <p className="text-2xl font-black leading-tight pr-8 italic break-words">
                                                    "{result.growthTip}"
                                                </p>
                                            </div>
                                        </SpotlightCard>

                                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
                                            {(result.contentPillars || []).map((pillar: string, i: number) => (
                                                <SpotlightCard key={i} className="p-8 bg-card border border-border shadow-2xl rounded-[2rem] flex flex-col items-center justify-center text-center group" spotlightColor="rgba(59, 130, 246, 0.1)">
                                                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em] mb-2">Pillar 0{i + 1}</p>
                                                    <p className="text-base font-black text-foreground italic group-hover:text-primary transition-colors break-words">{pillar}</p>
                                                </SpotlightCard>
                                            ))}
                                        </div>

                                        <div className="space-y-10">
                                            <div className="flex items-center justify-between px-4 border-l-4 border-primary">
                                                <h3 className="text-xl font-black text-foreground uppercase tracking-widest italic">Scheduled Program <span className="text-muted-foreground/20 font-black not-italic ml-2">/ Distribution Cycle</span></h3>
                                            </div>
                                            <div className="grid grid-cols-1 gap-10">
                                                {(result.posts || []).map((post: any, i: number) => (
                                                    <SpotlightCard key={i} className="border-border bg-card shadow-2xl rounded-[3rem] overflow-hidden" spotlightColor="rgba(59, 130, 246, 0.03)">
                                                        <div className="p-10">
                                                            <div className="flex justify-between items-center mb-10 pb-10 border-b border-border/50">
                                                                <div className="flex items-center gap-6">
                                                                    <div className="w-16 h-16 rounded-[1.5rem] bg-primary/10 flex items-center justify-center text-primary text-xl font-black border border-primary/20 shadow-lg shadow-primary/5">
                                                                        {i + 1}
                                                                    </div>
                                                                    <div>
                                                                        <div className="flex items-center gap-2 mb-1">
                                                                            <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                                                                            <p className="text-[11px] font-black text-muted-foreground uppercase tracking-[0.3em]">{post.day}</p>
                                                                        </div>
                                                                        <p className="text-base font-black text-foreground uppercase tracking-tight italic">{post.type || "SOCIAL POST"}</p>
                                                                    </div>
                                                                </div>
                                                                <Button
                                                                    variant="ghost"
                                                                    size="sm"
                                                                    onClick={() => {
                                                                        navigator.clipboard.writeText(`${post.hook}\n\n${post.caption}\n\n${post.hashtags.join(' ')}`);
                                                                        addNotification('Data Stored', 'Post sequence archived to clipboard.', 'success');
                                                                    }}
                                                                    className="text-muted-foreground hover:text-primary font-black uppercase tracking-widest text-[10px] h-10 rounded-xl border border-border/50 px-5"
                                                                >
                                                                    <Copy className="w-4 h-4 mr-2" /> COPY DATA
                                                                </Button>
                                                            </div>

                                                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                                                                <div className="lg:col-span-8 space-y-10">
                                                                    <div className="p-8 bg-primary/5 rounded-[2rem] border border-primary/20 relative group">
                                                                        <div className="absolute -left-1 top-4 bottom-4 w-1 bg-primary rounded-full opacity-50 group-hover:opacity-100 transition-opacity" />
                                                                        <p className="text-[10px] font-black text-primary uppercase tracking-[0.4em] mb-4 ml-2 flex items-center gap-3">
                                                                            <Zap className="w-3.5 h-3.5" /> The Semantic Hook
                                                                        </p>
                                                                        <p className="text-2xl font-black text-foreground leading-tight tracking-tight italic ml-2 break-words">"{post.hook}"</p>
                                                                    </div>
                                                                    <div className="space-y-4">
                                                                        <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em] flex items-center gap-3">
                                                                            <Layers className="w-3.5 h-3.5" /> Narrative / Logic
                                                                        </p>
                                                                        <p className="text-base font-bold text-foreground/70 leading-relaxed italic max-h-[250px] overflow-y-auto custom-scrollbar pr-4 break-words whitespace-pre-wrap">{post.caption}</p>
                                                                    </div>
                                                                </div>
                                                                <div className="lg:col-span-4 flex flex-col justify-end">
                                                                    <div className="space-y-8">
                                                                        <div className="space-y-4">
                                                                            <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.4em]">Hashtags</p>
                                                                            <div className="flex flex-wrap gap-2">
                                                                                {(post.hashtags || []).map((tag: string, j: number) => (
                                                                                    <span key={j} className="px-4 py-1.5 bg-primary/5 text-primary text-[10px] font-black rounded-xl border border-primary/10 uppercase tracking-tight hover:bg-primary/10 transition-colors cursor-pointer" onClick={() => navigator.clipboard.writeText(tag)}>
                                                                                        {tag}
                                                                                    </span>
                                                                                ))}
                                                                            </div>
                                                                        </div>
                                                                        <Button
                                                                            onClick={() => {
                                                                                navigator.clipboard.writeText(`${post.hook}\n\n${post.caption}\n\n${post.hashtags.join(' ')}`);
                                                                                addNotification('Identity Synced', 'Content pillar established in clipboard.', 'success');
                                                                            }}
                                                                            className="w-full bg-primary hover:bg-primary/90 text-white font-black uppercase text-[11px] tracking-[0.2em] h-14 rounded-2xl shadow-xl shadow-primary/20 group/btn transition-all truncate"
                                                                        >
                                                                            RELIANCE HUB <Share2 className="w-5 h-5 ml-3 group-hover/btn:translate-x-1 transition-transform" />
                                                                        </Button>
                                                                    </div>
                                                                </div>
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
                                    className="h-[700px] flex flex-col items-center justify-center text-center p-12 bg-accent/5 border-2 border-dashed border-border rounded-[4rem] relative overflow-hidden group"
                                >
                                    <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                                    <div className="w-32 h-32 rounded-full bg-accent/50 flex items-center justify-center mb-10 shadow-inner border border-border/50 group-hover:scale-110 transition-transform duration-700">
                                        <Calendar className="w-14 h-14 text-muted-foreground/30 group-hover:text-primary transition-colors" />
                                    </div>
                                    <h3 className="text-3xl font-black text-foreground uppercase tracking-tighter mb-4 italic">Content Creator Offline</h3>
                                    <p className="text-xl text-muted-foreground font-bold italic max-w-sm leading-relaxed opacity-60">
                                        "Set your niche and platform to activate the content creation sequence."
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
