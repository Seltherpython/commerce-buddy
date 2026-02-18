'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
    Mail,
    Send,
    Users,
    Gift,
    Copy,
    Calendar,
    Clock,
    Shield,
    Inbox,
    CheckCircle2,
    Zap,
    MoveRight,
    Activity,
    Target,
    Layers,
    Cpu,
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

const campaignTypes = [
    { value: 'Welcome Series', label: 'Welcome Series' },
    { value: 'Abandoned Cart', label: 'Abandoned Cart' },
    { value: 'Cold Outreach', label: 'Cold Outreach' },
    { value: 'Product Launch', label: 'Product Launch' },
    { value: 'Newsletter', label: 'Newsletter' },
];

export function EmailCampaign() {
    const [form, setForm] = useState({ type: 'Welcome Series', audience: '', offer: '' });
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<any>(null);
    const [showGame, setShowGame] = useState(false);
    const { addNotification } = useNotifications();

    const handleGenerate = async () => {
        if (!form.audience || !form.offer) return;

        const { canRequest, message } = checkRequestStatus();
        if (!canRequest) {
            addNotification('Limit Reached', message || 'You have reached your request limit.', 'error');
            return;
        }

        setLoading(true);
        const fullPrompt = `Create an email campaign. Type: ${form.type}. Target Audience: ${form.audience}. The Offer/Core Message: ${form.offer}. Provide: subject lines, preview text, and 3 email bodies in a sequence.`;

        try {
            const res = await fetch('/api/hunt-products', {
                method: 'POST', body: JSON.stringify({ text: fullPrompt, type: 'emailCampaign' })
            });
            const data = await res.json();
            setResult(data);
            incrementRequests();
            addNotification('Emails Generated', 'Sequence synchronization complete.', 'success');
        } catch (e) {
            addNotification('Uplink Failed', 'Unable to reach email servers.', 'error');
        }
        setLoading(false);
    }

    return (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-10 pb-24 font-sans">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 px-1">
                <div className="space-y-3">
                    <div className="flex items-center gap-3">
                        <div className="px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 flex items-center gap-2 shadow-[0_0_15px_rgba(14,165,233,0.1)] group cursor-default backdrop-blur-md">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary/50 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-secondary"></span>
                            </span>
                            <span className="text-[9px] font-extrabold text-secondary uppercase tracking-[0.2em] font-plus">COMMS_LINK_v2.0</span>
                        </div>
                        <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 opacity-40">
                            <div className="w-1 h-1 rounded-full bg-secondary" />
                            <span className="text-[8px] font-extrabold tracking-widest uppercase font-plus">RETENTION_FEED: READY</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-4">
                        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter text-white uppercase leading-none font-plus text-glow-blue">
                            EMAIL <span className="text-secondary italic">ARCHITECT</span>
                        </h1>
                    </div>
                    <p className="text-sm md:text-base lg:text-lg text-muted-foreground font-medium italic max-w-xl opacity-80 leading-relaxed font-outfit">
                        Establish high-velocity communication flows and synchronize target audience retention.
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
                        <span className="text-[10px] font-black text-secondary uppercase tracking-[0.2em] font-plus">UPLINK_SYNCHRONIZED</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                {/* Input Column */}
                <div className="lg:col-span-4 space-y-8">
                    <SpotlightCard className="border-white/5 bg-[#080808] shadow-2xl rounded-[3rem] overflow-visible" spotlightColor="rgba(14, 165, 233, 0.15)">
                        <div className="p-10 space-y-10">
                            <div className="space-y-8">
                                <div className="space-y-3">
                                    <label className="text-[10px] font-extrabold text-secondary/60 uppercase tracking-[0.3em] ml-1 font-plus">SEQUENCE_TYPE</label>
                                    <CustomSelect
                                        options={campaignTypes}
                                        value={form.type}
                                        onChange={val => setForm({ ...form, type: val })}
                                        triggerClassName="bg-black/40 h-14 rounded-2xl border-white/5 font-extrabold shadow-inner font-plus"
                                    />
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-extrabold text-secondary/60 uppercase tracking-[0.3em] ml-1 font-plus">TARGET_PERSONA</label>
                                    <div className="relative group">
                                        <Users className="absolute left-5 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary/40 group-focus-within:text-secondary transition-colors" />
                                        <Input
                                            placeholder="e.g. Abandoned high-value carts"
                                            value={form.audience}
                                            onChange={e => setForm({ ...form, audience: e.target.value })}
                                            className="pl-14 bg-black/40 h-14 md:h-16 rounded-2xl border-white/5 font-extrabold text-sm md:text-base shadow-inner focus:ring-1 focus:ring-secondary/20 transition-all placeholder:font-medium placeholder:italic placeholder:text-white/20 font-plus"
                                        />
                                    </div>
                                </div>
                                <div className="space-y-3">
                                    <label className="text-[10px] font-extrabold text-secondary/60 uppercase tracking-[0.3em] ml-1 font-plus">CORE_OFFER</label>
                                    <Textarea
                                        placeholder="What is the primary call to action or hook?"
                                        value={form.offer}
                                        onChange={e => setForm({ ...form, offer: e.target.value })}
                                        className="min-h-[160px] bg-black/40 border-white/5 rounded-[2rem] font-medium p-6 shadow-inner focus:ring-1 focus:ring-secondary/20 transition-all placeholder:font-medium placeholder:italic placeholder:text-white/20 text-sm font-outfit"
                                    />
                                </div>
                            </div>
                            <Button
                                onClick={handleGenerate}
                                disabled={loading || !form.offer}
                                className="w-full bg-secondary hover:bg-secondary/90 text-white font-extrabold uppercase tracking-widest h-14 md:h-16 rounded-2xl shadow-[0_0_25px_rgba(14,165,233,0.3)] group active:scale-95 transition-all text-[11px] font-plus"
                            >
                                <AnimatePresence mode="wait">
                                    {loading ? (
                                        <motion.span key="loading" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-center gap-3 relative z-10">
                                            <div className="w-4 h-4 md:w-5 md:h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                            SYNCING_PROTOCOLS...
                                        </motion.span>
                                    ) : (
                                        <motion.span key="idle" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-center gap-2 relative z-10">
                                            CREATE_EMAILS <MoveRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                        </motion.span>
                                    )}
                                </AnimatePresence>
                            </Button>
                        </div>
                    </SpotlightCard>

                    <Card className="p-8 rounded-[2.5rem] bg-secondary/5 border border-secondary/10 shadow-xl group">
                        <div className="flex items-start gap-4">
                            <div className="w-12 h-12 rounded-2xl bg-secondary/10 border border-secondary/20 flex items-center justify-center shrink-0 shadow-inner group-hover:scale-110 transition-transform">
                                <Cpu className="w-6 h-6 text-secondary" />
                            </div>
                            <div>
                                <h4 className="text-[11px] font-extrabold text-white uppercase tracking-[0.3em] mb-2 font-plus">PERSUASION_ENGINE</h4>
                                <p className="text-xs text-muted-foreground leading-relaxed font-medium italic opacity-70 font-outfit">
                                    Our system creates high-affinity communication layers that grab attention and stabilize conversion vectors.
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
                                        <h3 className="text-2xl font-black text-red-500 uppercase tracking-widest mb-3 font-plus">Generation Failed</h3>
                                        <p className="text-base text-red-200/60 font-medium max-w-lg mx-auto leading-relaxed font-outfit">{result.details || result.message || "The email flow engine desynchronized. Reboot the sequence and try again."}</p>
                                        <Button
                                            onClick={() => setResult(null)}
                                            className="mt-8 bg-red-500 hover:bg-red-600 text-white font-bold h-12 px-8 rounded-xl font-plus"
                                        >
                                            Reset Terminal
                                        </Button>
                                    </SpotlightCard>
                                ) : (
                                    <>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                            <SpotlightCard className="p-8 bg-[#0c0c0c] border border-emerald-500/10 shadow-2xl rounded-[3rem] flex items-center gap-6 group" spotlightColor="rgba(16, 185, 129, 0.1)">
                                                <div className="w-16 h-16 rounded-[1.5rem] bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-500 shrink-0 shadow-lg shadow-emerald-500/5 group-hover:scale-110 transition-transform">
                                                    <Shield className="w-8 h-8" />
                                                </div>
                                                <div>
                                                    <p className="text-[10px] font-extrabold text-emerald-500/60 uppercase tracking-[0.4em] mb-1 font-plus">Inbox Safety</p>
                                                    <p className="text-3xl font-extrabold text-foreground italic font-plus tracking-tighter">{result.spamCheckScore || "98/100"}</p>
                                                </div>
                                            </SpotlightCard>
                                            <SpotlightCard className="p-8 bg-[#0c0c0c] border border-secondary/10 shadow-2xl rounded-[3rem] flex items-center gap-6 group" spotlightColor="rgba(14, 165, 233, 0.1)">
                                                <div className="w-16 h-16 rounded-[1.5rem] bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary shrink-0 shadow-lg shadow-secondary/5 group-hover:scale-110 transition-transform">
                                                    <Clock className="w-8 h-8" />
                                                </div>
                                                <div>
                                                    <p className="text-[10px] font-extrabold text-secondary/60 uppercase tracking-[0.4em] mb-1 font-plus">Best Time to Send</p>
                                                    <p className="text-3xl font-extrabold text-white italic font-plus tracking-tighter leading-none">{result.bestSendTime || "10:45 AM"}</p>
                                                </div>
                                            </SpotlightCard>
                                        </div>

                                        <Card className="border-white/5 bg-[#0c0c0c] shadow-2xl rounded-[3rem] overflow-hidden">
                                            <CardHeader className="bg-white/[0.02] border-b border-white/5 py-8 px-10 flex flex-row items-center justify-between">
                                                <CardTitle className="text-[11px] font-extrabold text-muted-foreground uppercase tracking-[0.4em] flex items-center gap-3 font-plus">
                                                    <Target className="w-4 h-4 text-secondary" /> Subject Line Matrix
                                                </CardTitle>
                                                <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                                            </CardHeader>
                                            <div className="p-10 space-y-6">
                                                {(result.subjectLines || []).map((subject: string, i: number) => (
                                                    <div key={i} className="group flex items-center justify-between p-6 bg-white/[0.03] rounded-2xl border border-white/5 hover:border-secondary/30 transition-all hover:bg-white/[0.06] shadow-inner">
                                                        <p className="text-base font-bold text-white italic pr-4 break-words font-outfit">"{subject}"</p>
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            onClick={() => {
                                                                navigator.clipboard.writeText(subject);
                                                                addNotification('Copied', 'Subject line archived.', 'success');
                                                            }}
                                                            className="text-muted-foreground hover:text-secondary shrink-0 h-10 w-10 bg-white/5 rounded-xl transition-all"
                                                        >
                                                            <Copy className="w-4 h-4" />
                                                        </Button>
                                                    </div>
                                                ))}
                                                <div className="p-8 bg-secondary/5 rounded-[2rem] border border-secondary/10 mt-8 relative group shadow-inner">
                                                    <div className="absolute -left-1 top-6 bottom-6 w-1 bg-secondary rounded-full opacity-50 group-hover:opacity-100 transition-opacity" />
                                                    <p className="text-[10px] font-extrabold text-secondary uppercase tracking-[0.4em] mb-3 ml-2 font-plus">Preview Text</p>
                                                    <p className="text-lg font-medium text-white/70 leading-relaxed italic pr-4 ml-2 break-words font-outfit">"{result.previewText}"</p>
                                                </div>
                                            </div>
                                        </Card>

                                        <div className="space-y-10">
                                            <div className="flex items-center justify-between px-6 border-l-4 border-secondary">
                                                <h3 className="text-2xl font-extrabold text-white uppercase tracking-tighter italic font-plus">Sequence Protocols</h3>
                                            </div>
                                            <div className="grid grid-cols-1 gap-12">
                                                {(result.emails || []).map((email: any, i: number) => (
                                                    <SpotlightCard key={i} className="border-white/5 bg-[#0c0c0c] shadow-2xl rounded-[3.5rem] overflow-hidden" spotlightColor="rgba(14, 165, 233, 0.05)">
                                                        <div className="p-10 md:p-14">
                                                            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12 pb-12 border-b border-white/5">
                                                                <div className="inline-flex px-6 py-2.5 bg-secondary/10 rounded-2xl text-[10px] font-black text-secondary uppercase tracking-[0.4em] font-plus shadow-inner">
                                                                    EMAIL {i + 1} • {email.step}
                                                                </div>
                                                                <Button
                                                                    variant="ghost"
                                                                    size="sm"
                                                                    onClick={() => {
                                                                        navigator.clipboard.writeText(email.body);
                                                                        addNotification('Body Copied', 'Email body stored to clipboard.', 'success');
                                                                    }}
                                                                    className="text-muted-foreground hover:text-secondary font-extrabold uppercase tracking-widest text-[10px] h-12 rounded-2xl border border-white/5 px-8 font-plus transition-all bg-white/5"
                                                                >
                                                                    <Copy className="w-4 h-4 mr-2" /> COPY_PROTOCOL_BODY
                                                                </Button>
                                                            </div>
                                                            <div className="bg-white/[0.02] p-10 md:p-14 rounded-[2.5rem] border border-white/5 mb-12 max-h-[550px] overflow-y-auto custom-scrollbar relative shadow-inner">
                                                                <div className="absolute top-8 right-8 opacity-10">
                                                                    <Mail className="w-16 h-16 text-secondary" />
                                                                </div>
                                                                <p className="text-lg md:text-xl font-medium text-white/80 leading-relaxed whitespace-pre-wrap italic break-words font-outfit">
                                                                    {email.body}
                                                                </p>
                                                            </div>
                                                            <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-secondary/5 p-10 rounded-[2.5rem] border border-secondary/20 hover:border-secondary/50 transition-all group/cta shadow-xl">
                                                                <div className="space-y-3 text-center md:text-left">
                                                                    <p className="text-[10px] font-extrabold text-secondary uppercase tracking-[0.4em] font-plus">Psychographic Trigger (CTA)</p>
                                                                    <p className="text-2xl md:text-3xl font-extrabold text-white uppercase italic tracking-tighter break-words font-plus leading-none">"{email.cta}"</p>
                                                                </div>
                                                                <Button
                                                                    onClick={() => {
                                                                        navigator.clipboard.writeText(email.body);
                                                                        addNotification('Sequence Copied', 'Full email content archived.', 'success');
                                                                    }}
                                                                    className="bg-secondary hover:bg-secondary/90 text-white font-extrabold uppercase text-[11px] tracking-[0.2em] h-16 px-12 rounded-[2rem] shadow-2xl shadow-secondary/20 shrink-0 group-hover:scale-[1.03] transition-transform truncate font-plus"
                                                                >
                                                                    EXECUTE_COPY <MoveRight className="w-5 h-5 ml-4" />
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
                                    className="h-[750px] flex flex-col items-center justify-center text-center p-12 bg-white/[0.02] border-2 border-dashed border-white/5 rounded-[4rem] relative overflow-hidden group shadow-inner"
                                >
                                    <div className="absolute inset-0 bg-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
                                    <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-white/5 flex items-center justify-center mb-10 shadow-2xl border border-white/5 group-hover:scale-110 transition-transform duration-700">
                                        <Inbox className="w-10 h-10 md:w-14 md:h-14 text-muted-foreground/30 group-hover:text-secondary transition-colors" />
                                    </div>
                                    <h3 className="text-3xl md:text-4xl font-extrabold text-white uppercase tracking-tighter mb-4 italic font-plus">Protocols Offline</h3>
                                    <p className="text-lg md:text-xl text-muted-foreground font-medium italic max-w-sm leading-relaxed opacity-60 font-outfit">
                                        Synchronize your campaign parameters to establish high-velocity communication flows.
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
        </motion.div >
    );
}
