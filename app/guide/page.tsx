'use client';

import {
    Search,
    ArrowRight,
    TrendingUp,
    ShoppingBag,
    Users,
    BarChart3,
    Lightbulb,
    Brush,
    Megaphone,
    FileText,
    HelpCircle,
    Terminal,
    Cpu,
    Zap,
    Layers,
    Activity,
    BookOpen,
    Copy,
    Check,
    Mail,
    Calendar,
    Settings,
    Shield
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { AnimatedGridBackground, SpotlightCard, GradientText, ShinyText } from '@/components/react-bits';
import { AGENT_PROMPTS } from '@/lib/prompts';
import { useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import Link from 'next/link';
import { TOOL_DOCS } from '@/lib/tool-docs';
import { motion, AnimatePresence } from 'framer-motion';

export default function GuidePage() {
    const [copied, setCopied] = useState<string | null>(null);
    const [selectedProtocol, setSelectedProtocol] = useState<string>('market_intel');
    const [isTransitioning, setIsTransitioning] = useState(false);

    const protocols = [
        { id: 'market_intel', title: 'Market Intel', icon: Activity, description: 'Smart research to understand competition and find market gaps.' },
        { id: 'productHunter', title: 'Trend Scout', icon: TrendingUp, description: 'Find hot, winning products before they go viral.' },
        { id: 'brandArchitect', title: 'Brand Builder', icon: Brush, description: 'Create a professional brand name, logo, and story in seconds.' },
        { id: 'adArchitect', title: 'Ad Engine', icon: Megaphone, description: 'Design high-converting ads for your products easily.' },
        { id: 'scriptLab', title: 'Script Pro', icon: FileText, description: 'Create viral video scripts for TikTok and Reels.' },
        { id: 'projectIdeas', title: 'Launch Pad', icon: Lightbulb, description: 'Step-by-step plans to build impressive portfolio projects.' },
        { id: 'emailCampaign', title: 'Email Flow', icon: Mail, description: 'Write automated email sequences that turn fans into customers.' },
        { id: 'contentCalendar', title: 'Content Hub', icon: Calendar, description: 'A 30-day plan for your social media posts and captions.' },
    ];

    const handleProtocolChange = (id: string) => {
        if (id === selectedProtocol) return;
        setIsTransitioning(true);
        setTimeout(() => {
            setSelectedProtocol(id);
            setIsTransitioning(false);
        }, 300);
    };

    const copyToClipboard = (text: string, id: string) => {
        navigator.clipboard.writeText(text);
        setCopied(id);
        setTimeout(() => setCopied(null), 2000);
    };

    return (
        <div className="min-h-screen bg-[#050505] text-foreground selection:bg-primary/30 font-sans pb-32 overflow-x-hidden">
            <AnimatedGridBackground />

            {/* Header Section */}
            <div className="relative pt-24 pb-16 px-6 border-b border-border/10">
                <div className="max-w-7xl mx-auto flex flex-col items-center text-center space-y-8">
                    <Link href="/" className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-primary/5 border border-primary/20 text-[10px] font-black uppercase tracking-[0.3em] text-primary hover:bg-primary/10 transition-colors">
                        <Zap className="w-4 h-4" /> RECURSIVE INTELLIGENCE MESH
                    </Link>
                    <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-white uppercase leading-none">
                        Protocol <span className="text-primary italic">Docs</span>
                    </h1>
                    <p className="max-w-2xl text-lg text-muted-foreground font-bold italic leading-relaxed opacity-80">
                        "The operational blueprints and neural architectures driving the globally distributed Biz Mentor intelligence nodes."
                    </p>

                    <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                        <Link href="/dashboard" className="px-8 py-4 bg-primary text-white font-black uppercase tracking-[0.2em] text-[10px] rounded-2xl shadow-2xl shadow-primary/20 hover:scale-105 transition-all">
                            DEPLOY SYSTEM
                        </Link>
                        <Link href="/login" className="px-8 py-4 bg-white/5 border border-white/10 text-white font-black uppercase tracking-[0.2em] text-[10px] rounded-2xl hover:bg-white/10 transition-all">
                            ACCESS CONSOLE
                        </Link>
                    </div>
                </div>
            </div>

            <main className="max-w-7xl mx-auto px-6 pt-20 space-y-32">
                {/* Protocol Explorer */}
                <section id="explorer" className="space-y-12">
                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                        <div className="space-y-4">
                            <h2 className="text-3xl font-black text-white uppercase tracking-tighter italic">System Protocols</h2>
                            <p className="text-sm text-muted-foreground font-medium italic opacity-60">"Select a protocol to inspect its operational logic."</p>
                        </div>
                        <div className="relative w-full md:w-80 group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground/40 group-focus-within:text-primary transition-colors" />
                            <input
                                type="text"
                                placeholder="Search protocols..."
                                className="w-full h-12 pl-12 pr-4 bg-card/50 border border-border rounded-xl text-xs font-bold focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        {/* Protocol List */}
                        <div className="lg:col-span-4 space-y-3">
                            {protocols.map((protocol) => (
                                <button
                                    key={protocol.id}
                                    onClick={() => handleProtocolChange(protocol.id)}
                                    className={cn(
                                        "w-full flex items-start gap-4 p-5 rounded-3xl border transition-all text-left group",
                                        selectedProtocol === protocol.id
                                            ? "bg-primary/10 border-primary/50 shadow-lg shadow-primary/5"
                                            : "bg-card/30 border-border/50 hover:bg-card/50 hover:border-border"
                                    )}
                                >
                                    <div className={cn(
                                        "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 border transition-all",
                                        selectedProtocol === protocol.id
                                            ? "bg-primary text-white border-primary shadow-lg shadow-primary/20"
                                            : "bg-background text-muted-foreground border-border group-hover:text-primary group-hover:border-primary/30"
                                    )}>
                                        <protocol.icon className="w-6 h-6" />
                                    </div>
                                    <div className="space-y-1">
                                        <h4 className={cn("text-sm font-black uppercase tracking-wider", selectedProtocol === protocol.id ? "text-primary" : "text-white")}>
                                            {protocol.title}
                                        </h4>
                                        <p className="text-[10px] text-muted-foreground font-bold italic line-clamp-2 leading-relaxed opacity-60">
                                            {protocol.description}
                                        </p>
                                    </div>
                                </button>
                            ))}
                        </div>

                        {/* Terminal Viewer */}
                        <div className="lg:col-span-8">
                            <div className="bg-[#0a0a0b] border border-border rounded-[2.5rem] overflow-hidden shadow-2xl relative group">
                                <div className="absolute inset-0 bg-gradient-brand opacity-[0.02] pointer-events-none" />

                                {/* Terminal Header */}
                                <div className="p-6 border-b border-border/50 flex items-center justify-between bg-card/20 backdrop-blur-xl">
                                    <div className="flex items-center gap-6">
                                        <div className="flex gap-1.5">
                                            <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/40" />
                                            <div className="w-3 h-3 rounded-full bg-amber-500/20 border border-amber-500/40" />
                                            <div className="w-3 h-3 rounded-full bg-emerald-500/20 border border-emerald-500/40" />
                                        </div>
                                        <div className="h-4 w-px bg-border/50" />
                                        <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest hidden sm:block">
                                            Operational Guide
                                        </div>
                                    </div>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => copyToClipboard(JSON.stringify(TOOL_DOCS[selectedProtocol as keyof typeof TOOL_DOCS]), selectedProtocol)}
                                        className="w-10 h-10 rounded-xl hover:bg-primary/10 hover:text-primary text-muted-foreground transition-all"
                                    >
                                        {copied === selectedProtocol ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                                    </Button>
                                </div>

                                {/* Terminal Content */}
                                <ScrollArea className="h-[650px]">
                                    <div className="p-8 sm:p-12">
                                        <AnimatePresence mode="wait">
                                            {isTransitioning ? (
                                                <motion.div
                                                    key="loading"
                                                    initial={{ opacity: 0 }}
                                                    animate={{ opacity: 1 }}
                                                    exit={{ opacity: 0 }}
                                                    className="h-[400px] flex flex-col items-center justify-center space-y-4"
                                                >
                                                    <div className="w-12 h-12 border-4 border-primary/20 border-t-primary rounded-full animate-spin" />
                                                    <p className="text-[10px] font-black text-primary uppercase tracking-[0.4em] animate-pulse">Syncing Protocols...</p>
                                                </motion.div>
                                            ) : (
                                                <motion.div
                                                    key={selectedProtocol}
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    exit={{ opacity: 0, y: -10 }}
                                                    transition={{ duration: 0.3 }}
                                                >
                                                    <div className="space-y-12">
                                                        <div className="space-y-6">
                                                            <div className="flex items-center gap-3">
                                                                <Badge className="bg-primary/10 text-primary border-primary/20 text-[9px] font-black uppercase tracking-widest px-3 py-1">
                                                                    PROTOCOL_SPECIFICATION
                                                                </Badge>
                                                                <div className="h-px flex-1 bg-gradient-to-r from-border/50 to-transparent" />
                                                            </div>

                                                            <div className="space-y-4">
                                                                <h3 className="text-3xl font-black text-white uppercase tracking-tighter">
                                                                    {TOOL_DOCS[selectedProtocol as keyof typeof TOOL_DOCS]?.title}
                                                                </h3>
                                                                <p className="text-lg text-muted-foreground font-bold italic leading-relaxed opacity-80">
                                                                    "{TOOL_DOCS[selectedProtocol as keyof typeof TOOL_DOCS]?.overview}"
                                                                </p>
                                                            </div>
                                                        </div>

                                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                                            <div className="space-y-4 p-6 rounded-3xl bg-accent/20 border border-border/50">
                                                                <h4 className="text-[10px] font-black text-primary uppercase tracking-widest flex items-center gap-2">
                                                                    <Layers className="w-3 h-3" /> Core Protocol
                                                                </h4>
                                                                <p className="text-xs text-muted-foreground font-medium leading-relaxed">
                                                                    {TOOL_DOCS[selectedProtocol as keyof typeof TOOL_DOCS]?.protocol}
                                                                </p>
                                                            </div>
                                                            <div className="space-y-4 p-6 rounded-3xl bg-accent/20 border border-border/50">
                                                                <h4 className="text-[10px] font-black text-emerald-500 uppercase tracking-widest flex items-center gap-2">
                                                                    <Activity className="w-3 h-3" /> System Outputs
                                                                </h4>
                                                                <ul className="space-y-2">
                                                                    {TOOL_DOCS[selectedProtocol as keyof typeof TOOL_DOCS]?.outputs.map((out, i) => (
                                                                        <li key={i} className="text-xs text-foreground font-bold flex items-center gap-2">
                                                                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500/50" />
                                                                            {out}
                                                                        </li>
                                                                    ))}
                                                                </ul>
                                                            </div>
                                                        </div>

                                                        <div className="space-y-6">
                                                            <h4 className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Operational Guide</h4>
                                                            <div className="space-y-3">
                                                                {TOOL_DOCS[selectedProtocol as keyof typeof TOOL_DOCS]?.howToUse.map((step, i) => (
                                                                    <div key={i} className="flex gap-4 p-4 rounded-2xl bg-card border border-border/50 hover:border-primary/20 transition-all">
                                                                        <div className="w-6 h-6 rounded-lg bg-primary/10 text-primary flex items-center justify-center text-[10px] font-black shrink-0">
                                                                            0{i + 1}
                                                                        </div>
                                                                        <p className="text-xs text-muted-foreground font-medium leading-relaxed">{step}</p>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>

                                        <div className="pt-10 mt-10 border-t border-border/20 flex items-center justify-between">
                                            <div className="flex items-center gap-4">
                                                <div className="flex -space-x-2">
                                                    {[1, 2, 3].map((i) => (
                                                        <div key={i} className="w-8 h-8 rounded-full bg-accent border-2 border-[#0a0a0b] flex items-center justify-center">
                                                            <Users className="w-3 h-3 text-muted-foreground" />
                                                        </div>
                                                    ))}
                                                </div>
                                                <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest italic opacity-40">Used by 14k+ AI instances</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-[10px] font-black text-emerald-500 uppercase tracking-widest italic animate-pulse">
                                                <div className="w-2 h-2 rounded-full bg-emerald-500" /> SYSTEM_LIVE
                                            </div>
                                        </div>
                                    </div>
                                </ScrollArea>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Tactical Guides */}
                <section className="space-y-16">
                    <div className="text-center space-y-4">
                        <h2 className="text-4xl md:text-5xl font-black text-white uppercase tracking-tighter italic leading-tight">Masterclass <br /><span className="text-primary not-italic">Knowledge Base</span></h2>
                        <p className="max-w-xl mx-auto text-sm text-muted-foreground font-bold italic opacity-60">Deep-dive frameworks for operational excellence.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { title: 'Market Saturation Audit', icon: BarChart3, color: 'text-orange-500', desc: 'Identify blue ocean opportunities in hyper-competitive landscapes.' },
                            { title: 'Viral Velocity Analysis', icon: TrendingUp, color: 'text-emerald-500', desc: 'Decoding the social feedback loops that drive outlier growth.' },
                            { title: 'Recursive Biz Mentor', icon: Brush, color: 'text-purple-500', desc: 'Building self-reinforcing brand identities through computational design.' },
                            { title: 'High-Yield Ad Ops', icon: Megaphone, color: 'text-pink-600', desc: 'Industrial-grade paid media scaling without performance decay.' },
                            { title: 'Scripting Psychology', icon: FileText, color: 'text-indigo-500', desc: 'Advanced cognitive triggers for short-form video retention.' },
                            { title: 'Talent Network Forge', icon: Users, color: 'text-amber-500', desc: 'Orchestrating elite execution squads and technical operatives.' },
                        ].map((guide, i) => (
                            <SpotlightCard key={i} className="p-10 space-y-6 bg-card/30 border-border/50 hover:border-primary/30 transition-all rounded-[2.5rem]" spotlightColor="rgba(139, 92, 246, 0.05)">
                                <div className={cn("w-14 h-14 rounded-2xl bg-accent/50 border border-border/50 flex items-center justify-center shadow-inner", guide.color)}>
                                    <guide.icon className="w-7 h-7" />
                                </div>
                                <div className="space-y-3">
                                    <h3 className="text-xl font-black text-white uppercase italic tracking-tighter leading-tight">{guide.title}</h3>
                                    <p className="text-xs text-muted-foreground font-bold italic leading-relaxed opacity-60">"{guide.desc}"</p>
                                </div>
                                <Button variant="ghost" className="p-0 h-auto text-[10px] font-black uppercase text-primary tracking-[0.2em] hover:bg-transparent group">
                                    READ BLUEPRINT <ArrowRight className="w-3 h-3 ml-2 group-hover:translate-x-1 transition-transform" />
                                </Button>
                            </SpotlightCard>
                        ))}
                    </div>
                </section>

                {/* Footer CTA */}
                <section className="bg-primary/5 border border-primary/20 rounded-[4rem] p-12 md:p-24 text-center space-y-10 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-20 opacity-[0.03] group-hover:opacity-[0.05] transition-opacity -rotate-12 translate-x-1/4">
                        <Cpu className="w-96 h-96 text-primary" />
                    </div>
                    <div className="max-w-3xl mx-auto space-y-8 relative z-10">
                        <h2 className="text-4xl md:text-7xl font-black text-white uppercase italic tracking-tighter leading-none">Ready to deploy <br /><span className="text-primary not-italic">Intelligence?</span></h2>
                        <p className="text-lg text-white/50 font-bold italic leading-relaxed max-w-xl mx-auto">"Join the 1% of operators using recursive logic to architect global commerce empires."</p>
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
                            <Link href="/dashboard" className="w-full sm:w-auto px-12 py-5 bg-primary text-white font-black uppercase tracking-[0.3em] text-[11px] rounded-2xl shadow-3xl shadow-primary/20 hover:scale-105 transition-all">
                                START INITIALIZATION
                            </Link>
                            <Link href="/login" className="w-full sm:w-auto px-12 py-5 bg-white text-black font-black uppercase tracking-[0.3em] text-[11px] rounded-2xl hover:bg-neutral-100 transition-all">
                                LOGIN TO CONSOLE
                            </Link>
                        </div>
                    </div>
                </section>
            </main>

            {/* Simple Footer */}
            <footer className="pt-20 pb-10 px-10 text-center opacity-40">
                <div className="text-[10px] font-black uppercase tracking-[0.5em] text-muted-foreground">
                    © 2026 BIZ MENTOR / PROTOCOL DOCS / v4.2.0-STABLE
                </div>
            </footer>
        </div>
    );
}
