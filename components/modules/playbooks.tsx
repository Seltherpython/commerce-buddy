'use client';

import { motion, AnimatePresence } from 'framer-motion';
import {
    ChevronLeft,
    Shield,
    Zap,
    Activity,
    Notebook,
    Cpu,
    Layers,
    CheckCircle2,
    ShoppingBag,
    PenTool,
    Video,
    Megaphone,
    Mail,
    Calendar,
    Lightbulb,
    BarChart3,
    Target,
    Menu,
    X,
    Code2,
    Check,
    Copy
} from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { TOOL_DOCS } from '@/lib/tool-docs';
import { useNotifications } from '@/components/shared/notification-provider';
import { modules } from './dashboard-overview';

interface SlideData {
    id: string;
    title: string;
    subtitle?: string;
    description?: string;
    icon: any;
    color?: string;
    phase?: number | string;
    overview?: string;
    protocol?: string;
    howToUse?: string[];
    outputs?: string[];
}

const protocolPhases: SlideData[] = [
    {
        id: 'intro',
        title: "SYSTEM PROTOCOL",
        subtitle: "Global Strategic Synchronization",
        description: "The Commerce Buddy is not just a suite of tools; it is a holistic execution framework designed to transition from raw market data to absolute scale in 7 distinct phases.",
        icon: Shield,
        color: "primary"
    },
    { id: 'market_intel', ...TOOL_DOCS.market_intel, phase: 1, icon: BarChart3 },
    { id: 'competitor_tactics', ...TOOL_DOCS.competitorTactics, phase: 1.5, icon: Target },
    { id: 'product_hunter', ...TOOL_DOCS.productHunter, phase: 2, icon: ShoppingBag },
    { id: 'brand_builder', ...TOOL_DOCS.brandArchitect, phase: 3, icon: PenTool },
    { id: 'script_pro', ...TOOL_DOCS.scriptLab, phase: 4, icon: Video },
    { id: 'ad_engine', ...TOOL_DOCS.adArchitect, phase: 5, icon: Megaphone },
    { id: 'email_flow', ...TOOL_DOCS.emailCampaign, phase: 6, icon: Mail },
    { id: 'content_hub', ...TOOL_DOCS.contentCalendar, phase: 7, icon: Calendar },
    { id: 'launch_pad', ...TOOL_DOCS.projectIdeas, phase: 'Strategy', icon: Lightbulb },
    {
        id: 'json_ref',
        title: "JSON REFERENCE",
        subtitle: "Tool System Schema",
        description: "Complete JSON schema of all available tools for developers and system integrations.",
        icon: Code2,
        color: "primary"
    }
];

export function Playbooks() {
    const [currentSlide, setCurrentSlide] = useState(0);
    const [direction, setDirection] = useState(0);
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
    const [copied, setCopied] = useState(false);
    const { addNotification } = useNotifications();

    const slide = protocolPhases[currentSlide] as SlideData;

    const handleSelectSlide = (index: number) => {
        setDirection(index > currentSlide ? 1 : -1);
        setCurrentSlide(index);
        setIsMobileSidebarOpen(false);
    };

    const handleCopyJSON = () => {
        const json = JSON.stringify(modules.map(({ icon, ...m }) => m), null, 4);
        navigator.clipboard.writeText(json);
        setCopied(true);
        addNotification('Schema Copied', 'System documentation stored to memory.', 'success');
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="relative w-full h-[calc(100vh-120px)] sm:h-[calc(100vh-140px)] min-h-[500px] sm:min-h-[600px] overflow-hidden rounded-2xl md:rounded-[3rem] bg-[#050505] border-2 border-white/10 shadow-2xl flex flex-col">
            {/* Background Effects */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.03)_0%,transparent_50%)]" />
                <div className="absolute -top-[20%] -right-[10%] w-[60%] h-[60%] bg-primary/5 blur-[150px] rounded-full animate-pulse" />
            </div>

            {/* Mobile Header with Menu Toggle */}
            <div className="lg:hidden flex items-center justify-between p-3 sm:p-4 border-b border-white/10 bg-white/[0.02] relative z-40">
                <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                    <Notebook className="w-4 h-4 sm:w-5 sm:h-5 text-secondary shrink-0" />
                    <span className="text-[10px] sm:text-xs font-extrabold text-white uppercase tracking-widest truncate font-plus">Protocol Docs</span>
                </div>
                <button
                    onClick={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
                    className="p-2 rounded-lg bg-white/5 hover:bg-primary/20 transition-all shrink-0"
                >
                    {isMobileSidebarOpen ? (
                        <X className="w-4 h-4 sm:w-5 sm:h-5 text-white/60" />
                    ) : (
                        <Menu className="w-4 h-4 sm:w-5 sm:h-5 text-white/60" />
                    )}
                </button>
            </div>

            <div className="flex flex-1 overflow-hidden relative">
                {/* Side Navigation Tab */}
                <div className={cn(
                    "absolute lg:relative inset-y-0 left-0 w-[85%] sm:w-80 lg:w-80 border-r border-white/10 bg-[#050505] lg:bg-white/[0.02] flex flex-col z-30 transition-all duration-300 shrink-0",
                    !isSidebarOpen && "lg:w-20",
                    isMobileSidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
                )}>
                    {/* Desktop Header */}
                    <div className="hidden lg:flex p-6 border-b border-white/5 items-center justify-between">
                        <div className={cn("flex items-center gap-3 transition-opacity", !isSidebarOpen && "opacity-0")}>
                            <Notebook className="w-5 h-5 text-secondary" />
                            <span className="text-[10px] font-extrabold text-white uppercase tracking-widest font-plus">Protocol Index</span>
                        </div>
                        <button
                            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                            className="p-2 rounded-lg bg-white/5 hover:bg-secondary/20 transition-all"
                        >
                            <ChevronLeft className={cn("w-4 h-4 text-white/40 transition-transform", !isSidebarOpen && "rotate-180")} />
                        </button>
                    </div>

                    {/* Navigation List */}
                    <div className="flex-1 overflow-y-auto p-3 sm:p-4 space-y-1.5 sm:space-y-2 custom-scrollbar">
                        {protocolPhases.map((p, i) => (
                            <button
                                key={p.id}
                                onClick={() => handleSelectSlide(i)}
                                className={cn(
                                    "w-full flex items-center gap-3 sm:gap-4 p-3 sm:p-4 rounded-xl transition-all group relative overflow-hidden border-2",
                                    currentSlide === i
                                        ? "bg-primary/20 border-primary/40 text-white shadow-[0_0_30px_rgba(59,130,246,0.1)]"
                                        : "border-white/5 text-white/40 hover:bg-white/5 hover:text-white/70 hover:border-white/20"
                                )}
                            >
                                <div className={cn(
                                    "w-8 h-8 sm:w-9 sm:h-9 lg:w-10 lg:h-10 rounded-lg flex items-center justify-center shrink-0 transition-all",
                                    currentSlide === i ? "bg-secondary text-white shadow-lg shadow-secondary/40" : "bg-white/5"
                                )}>
                                    <p.icon className="w-3.5 h-3.5 sm:w-4 sm:h-4 lg:w-5 lg:h-5" />
                                </div>
                                <div className={cn(
                                    "text-left transition-all duration-300 min-w-0",
                                    !isSidebarOpen && "lg:opacity-0 lg:translate-x-4"
                                )}>
                                    <span className="text-[9px] sm:text-[10px] lg:text-xs font-extrabold uppercase tracking-widest block leading-none mb-1 truncate font-plus">
                                        {p.id === 'intro' ? 'Overview' : p.id === 'json_ref' ? 'JSON Schema' : p.title}
                                    </span>
                                    {p.phase !== undefined && (
                                        <span className="text-[7px] sm:text-[8px] lg:text-[9px] font-bold text-secondary uppercase tracking-widest opacity-60 font-plus">Phase {p.phase}</span>
                                    )}
                                    {p.id === 'json_ref' && (
                                        <span className="text-[7px] sm:text-[8px] lg:text-[9px] font-bold text-emerald-500 uppercase tracking-widest opacity-60 font-plus">Developer</span>
                                    )}
                                </div>
                                {currentSlide === i && (
                                    <motion.div layoutId="active-nav-indicator" className="absolute right-0 w-1 h-6 bg-secondary rounded-full shadow-[0_0_15px_rgba(14,165,233,1)]" />
                                )}
                            </button>
                        ))}
                    </div>

                    {/* Footer Status */}
                    <div className={cn("p-3 sm:p-4 lg:p-6 border-t border-white/5 transition-opacity", !isSidebarOpen && "lg:opacity-0")}>
                        <div className="flex items-center gap-2 sm:gap-3">
                            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            <span className="text-[8px] sm:text-[9px] lg:text-[10px] font-black text-white/20 uppercase tracking-[0.2em]">Secure Node 0xFF2A</span>
                        </div>
                    </div>
                </div>

                {/* Overlay for mobile sidebar */}
                {isMobileSidebarOpen && (
                    <div
                        className="lg:hidden absolute inset-0 bg-black/60 backdrop-blur-sm z-20"
                        onClick={() => setIsMobileSidebarOpen(false)}
                    />
                )}

                {/* Main Content Area */}
                <div className="flex-1 relative overflow-y-auto custom-scrollbar bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.02),transparent_80%)]">
                    <AnimatePresence mode="wait" custom={direction}>
                        <motion.div
                            key={currentSlide}
                            custom={direction}
                            variants={{
                                enter: (direction: number) => ({
                                    y: direction > 0 ? 50 : -50,
                                    opacity: 0,
                                    filter: 'blur(10px)'
                                }),
                                center: {
                                    y: 0,
                                    opacity: 1,
                                    filter: 'blur(0px)'
                                },
                                exit: (direction: number) => ({
                                    y: direction < 0 ? 50 : -50,
                                    opacity: 0,
                                    filter: 'blur(10px)'
                                })
                            }}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{
                                y: { type: "spring", stiffness: 300, damping: 30 },
                                opacity: { duration: 0.2 },
                                filter: { duration: 0.2 }
                            }}
                            className="w-full min-h-full p-4 sm:p-6 md:p-10 lg:p-14 xl:p-20"
                        >
                            {currentSlide === 0 ? (
                                // INTRO SLIDE
                                <div className="max-w-4xl space-y-6 sm:space-y-8 md:space-y-12">
                                    <div className="space-y-3 sm:space-y-4 md:space-y-6">
                                        <div className="inline-flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-1.5 sm:py-2 bg-secondary/10 border border-secondary/20 rounded-full">
                                            <Zap className="w-3 h-3 sm:w-4 sm:h-4 text-secondary animate-pulse" />
                                            <span className="text-[7px] sm:text-[8px] md:text-[10px] font-extrabold text-secondary uppercase tracking-[0.2em] font-plus">Operational Framework v2.0</span>
                                        </div>
                                        <h2 className="text-2xl sm:text-3xl md:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white italic tracking-tighter uppercase leading-[0.85] mb-2 sm:mb-3 md:mb-4 font-plus">
                                            SYSTEM <span className="text-secondary italic">PROTO-</span>COL
                                        </h2>
                                        <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-white/50 font-medium italic leading-relaxed max-w-2xl font-outfit">
                                            &quot;{slide.description}&quot;
                                        </p>
                                    </div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8">
                                        <div className="p-4 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl md:rounded-3xl bg-white/5 border border-white/10 space-y-2 sm:space-y-3 md:space-y-4 hover:border-secondary/30 transition-colors group">
                                            <Shield className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-secondary mb-2 sm:mb-3 md:mb-4" />
                                            <h3 className="text-[9px] sm:text-[10px] md:text-xs font-extrabold text-white uppercase tracking-widest font-plus">Global Integrity</h3>
                                            <p className="text-[10px] sm:text-xs md:text-sm text-white/40 font-medium italic leading-relaxed font-outfit">
                                                The system ensures consistent synchronization across all intelligence nodes, from market analysis to final execution.
                                            </p>
                                        </div>
                                        <div className="p-4 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl md:rounded-3xl bg-white/5 border border-white/10 space-y-2 sm:space-y-3 md:space-y-4 hover:border-primary/30 transition-colors">
                                            <Cpu className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-primary mb-2 sm:mb-3 md:mb-4" />
                                            <h3 className="text-[9px] sm:text-[10px] md:text-xs font-black text-white uppercase tracking-widest">Neural Optimization</h3>
                                            <p className="text-[10px] sm:text-xs md:text-sm text-white/40 font-bold italic leading-relaxed">
                                                Each phase utilizes specialized AI controllers optimized for specific creative and analytical tasks.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ) : slide.id === 'json_ref' ? (
                                // JSON REFERENCE SLIDE
                                <div className="max-w-4xl space-y-6 sm:space-y-8 md:space-y-10">
                                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-6 pb-6 sm:pb-8 md:pb-12 border-b border-white/5">
                                        <div className="space-y-3 sm:space-y-4 md:space-y-6">
                                            <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
                                                <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-lg sm:rounded-xl md:rounded-2xl bg-primary flex items-center justify-center shadow-2xl shadow-primary/40 border border-white/20">
                                                    <Code2 className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 text-white" />
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <span className="text-[7px] sm:text-[8px] md:text-[10px] font-black text-emerald-500 uppercase tracking-[0.3em] sm:tracking-[0.4em]">Developer API</span>
                                                        <div className="w-1 h-1 rounded-full bg-white/20" />
                                                        <span className="text-[7px] sm:text-[8px] md:text-[10px] font-black text-white/30 uppercase tracking-[0.3em] sm:tracking-[0.4em]">Schema Reference</span>
                                                    </div>
                                                    <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-black text-white italic tracking-tighter uppercase leading-none">
                                                        Tool System JSON
                                                    </h2>
                                                </div>
                                            </div>
                                        </div>
                                        <button
                                            onClick={handleCopyJSON}
                                            className="flex items-center gap-2 px-4 sm:px-5 md:px-6 py-2.5 sm:py-3 bg-primary hover:bg-blue-600 text-white rounded-lg sm:rounded-xl font-black uppercase tracking-widest text-[8px] sm:text-[9px] md:text-[10px] transition-all shadow-lg border border-white/20 shrink-0 justify-center sm:justify-start"
                                        >
                                            {copied ? <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5" /> : <Copy className="w-3 h-3 sm:w-3.5 sm:h-3.5" />}
                                            <span>{copied ? 'Copied!' : 'Copy JSON'}</span>
                                        </button>
                                    </div>

                                    <div className="relative p-3 sm:p-4 md:p-6 lg:p-8 rounded-xl sm:rounded-2xl md:rounded-[2rem] bg-black/60 border-2 border-white/10 shadow-inner">
                                        <pre className="text-[8px] sm:text-[9px] md:text-[10px] lg:text-xs text-primary/80 font-mono overflow-auto max-h-[400px] sm:max-h-[500px] md:max-h-[600px] custom-scrollbar leading-relaxed whitespace-pre">
                                            {JSON.stringify(modules.map(({ icon, ...m }) => m), null, 4)}
                                        </pre>
                                    </div>

                                    <p className="text-[9px] sm:text-[10px] md:text-xs text-white/30 font-bold italic text-center">
                                        This schema contains all available tool definitions for system integration and developer reference.
                                    </p>
                                </div>
                            ) : (
                                // TOOL SLIDE
                                <div className="max-w-5xl space-y-6 sm:space-y-8 md:space-y-12 lg:space-y-16">
                                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 sm:gap-6 md:gap-8 pb-6 sm:pb-8 md:pb-12 border-b border-white/5">
                                        <div className="space-y-3 sm:space-y-4 md:space-y-6">
                                            <div className="flex items-center gap-2 sm:gap-3 md:gap-4">
                                                <div className="w-10 h-10 sm:w-12 sm:h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 rounded-lg sm:rounded-xl md:rounded-2xl bg-primary flex items-center justify-center shadow-2xl shadow-primary/40 border border-white/20">
                                                    <slide.icon className="w-5 h-5 sm:w-6 sm:h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 text-white" />
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <span className="text-[7px] sm:text-[8px] md:text-[10px] font-black text-primary uppercase tracking-[0.3em] sm:tracking-[0.4em]">Phase {slide.phase}</span>
                                                        <div className="w-1 h-1 rounded-full bg-white/20" />
                                                        <span className="text-[7px] sm:text-[8px] md:text-[10px] font-black text-white/30 uppercase tracking-[0.3em] sm:tracking-[0.4em]">Node Optimized</span>
                                                    </div>
                                                    <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl 2xl:text-6xl font-black text-white italic tracking-tighter uppercase leading-none">
                                                        {slide.title}
                                                    </h2>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl bg-white/5 border border-white/10 self-start md:self-auto">
                                            <Activity className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-500" />
                                            <span className="text-[7px] sm:text-[8px] md:text-[10px] font-black text-white/50 uppercase tracking-[0.2em] sm:tracking-[0.3em]">Operational</span>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-10 lg:gap-16">
                                        <div className="space-y-6 sm:space-y-8 md:space-y-12">
                                            <div className="space-y-3 sm:space-y-4 md:space-y-6">
                                                <h3 className="text-[8px] sm:text-[9px] md:text-[10px] font-black text-primary uppercase tracking-[0.3em] sm:tracking-[0.4em] flex items-center gap-2 sm:gap-3">
                                                    <div className="w-4 sm:w-6 h-[2px] bg-primary" /> MISSION_OBJECTIVE
                                                </h3>
                                                <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl font-bold text-white italic leading-tight">
                                                    &quot;{slide.overview}&quot;
                                                </p>
                                            </div>

                                            <div className="space-y-3 sm:space-y-4 md:space-y-6">
                                                <h3 className="text-[8px] sm:text-[9px] md:text-[10px] font-black text-primary uppercase tracking-[0.3em] sm:tracking-[0.4em] flex items-center gap-2 sm:gap-3">
                                                    <div className="w-4 sm:w-6 h-[2px] bg-primary" /> OPERATIONAL_WORKFLOW
                                                </h3>
                                                <div className="space-y-2 sm:space-y-3 md:space-y-4">
                                                    {slide.howToUse?.map((step: string, i: number) => (
                                                        <div key={i} className="flex items-start gap-2 sm:gap-3 md:gap-4 p-3 sm:p-4 md:p-5 rounded-xl sm:rounded-2xl md:rounded-3xl bg-white/5 border border-white/5 group hover:bg-white/10 hover:border-primary/20 transition-all">
                                                            <div className="w-7 h-7 sm:w-8 sm:h-8 md:w-10 md:h-10 rounded-lg sm:rounded-xl bg-primary/20 flex items-center justify-center shrink-0 border border-primary/20 text-primary text-[10px] sm:text-xs md:text-sm font-black">
                                                                {i + 1}
                                                            </div>
                                                            <p className="text-[11px] sm:text-xs md:text-sm lg:text-base font-bold text-white/70 italic leading-relaxed group-hover:text-white transition-colors">
                                                                {step}
                                                            </p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-6 sm:space-y-8 md:space-y-12">
                                            <div className="relative p-4 sm:p-6 md:p-8 lg:p-10 rounded-xl sm:rounded-2xl md:rounded-[3rem] bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 overflow-hidden group">
                                                <div className="absolute -right-10 -bottom-10 opacity-5 group-hover:scale-110 transition-transform">
                                                    <Layers className="w-32 h-32 sm:w-40 sm:h-40 md:w-60 md:h-60 text-primary" />
                                                </div>
                                                <h3 className="text-[8px] sm:text-[9px] md:text-[10px] font-black text-primary uppercase tracking-[0.3em] sm:tracking-[0.4em] mb-4 sm:mb-6 md:mb-8 flex items-center gap-2 sm:gap-3">
                                                    <div className="w-4 sm:w-6 h-[2px] bg-primary" /> ASSET_OUTPUTS
                                                </h3>
                                                <div className="grid grid-cols-1 gap-3 sm:gap-4 md:gap-6 relative z-10">
                                                    {slide.outputs?.map((output: string, i: number) => (
                                                        <div key={i} className="space-y-2">
                                                            <div className="flex items-center gap-2 sm:gap-3">
                                                                <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 md:w-5 md:h-5 text-primary shrink-0" />
                                                                <span className="text-[10px] sm:text-xs md:text-sm font-black text-white uppercase tracking-widest leading-none">{output}</span>
                                                            </div>
                                                            <div className="w-full h-0.5 sm:h-1 bg-white/5 rounded-full overflow-hidden">
                                                                <motion.div
                                                                    initial={{ width: 0 }}
                                                                    animate={{ width: "100%" }}
                                                                    transition={{ duration: 1.5, delay: 0.2 * i }}
                                                                    className="h-full bg-primary/40 shadow-[0_0_10px_rgba(59,130,246,0.3)]"
                                                                />
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            <div className="p-4 sm:p-6 md:p-8 lg:p-10 rounded-xl sm:rounded-2xl md:rounded-[3rem] bg-white/5 border border-white/5 space-y-3 sm:space-y-4 md:space-y-6">
                                                <h3 className="text-[8px] sm:text-[9px] md:text-[10px] font-black text-primary uppercase tracking-[0.3em] sm:tracking-[0.4em] flex items-center gap-2 sm:gap-3">
                                                    <div className="w-4 sm:w-6 h-[2px] bg-primary" /> PROTOCOL_LOGIC
                                                </h3>
                                                <p className="text-sm sm:text-base md:text-lg font-bold text-white/40 italic leading-relaxed">
                                                    &quot;{slide.protocol}&quot;
                                                </p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
}
