'use client';

import { useState } from 'react';
import {
    Activity,
    ArrowRight,
    Search,
    Rocket,
    Zap,
    Target,
    TrendingUp,
    BarChart3,
    Lightbulb,
    Brush,
    Video,
    Megaphone,
    Mail,
    Calendar,
    Users,
    Crown,
    Lock,
    Notebook,
    Gamepad2
} from 'lucide-react';
import { NeuralArcade } from '@/components/shared/neural-arcade';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { motion, Variants, AnimatePresence } from 'framer-motion';

export type ModuleType = 'overview' | 'products' | 'market' | 'projects' | 'branding' | 'ads' | 'email' | 'calendar' | 'script' | 'freelancer' | 'playbooks';

export const modules = [
    { id: 'market' as const, label: 'Research Market', icon: BarChart3, description: 'Smarter research to understand your competition and find market gaps.', phase: 1, limit: false, freeAccess: true },
    { id: 'products' as const, label: 'Find Winning Product', icon: TrendingUp, description: 'Find hot, winning products before they go viral and everyone else starts selling them.', phase: 1, limit: true, freeAccess: false },
    { id: 'projects' as const, label: 'Get Ideas', icon: Lightbulb, description: 'Turn your skills into high-impact projects that build your professional portfolio.', phase: 1, limit: true, freeAccess: false },
    { id: 'playbooks' as const, label: 'Guides', icon: Notebook, description: 'Easy-to-follow guides and strategic frameworks for your business.', phase: 1, limit: false, freeAccess: true },
    { id: 'branding' as const, label: 'Make Brand', icon: Brush, description: 'Create a professional brand name, color palette, and story in seconds.', phase: 2, limit: true, freeAccess: true },
    { id: 'script' as const, label: 'Write Scripts', icon: Video, description: 'Create viral video scripts for TikTok and Reels that keep people watching.', phase: 2, limit: true, freeAccess: false },
    { id: 'ads' as const, label: 'Make Ads', icon: Megaphone, description: 'Design high-converting ads for Facebook, Instagram, and Google easily.', phase: 2, limit: true, freeAccess: false },
    { id: 'email' as const, label: 'Write Emails', icon: Mail, description: 'Create automated email sequences that turn your fans into loyal customers.', phase: 3, limit: true, freeAccess: true },
    { id: 'calendar' as const, label: 'Post Planner', icon: Calendar, description: 'A month of social media posts and captions planned and ready for you.', phase: 3, limit: true, freeAccess: false },
];

import { UserTier } from '@/lib/credits';

interface DashboardOverviewProps {
    onSelectModule: (id: ModuleType) => void;
    tier: UserTier;
    onUpgrade: () => void;
}

export function DashboardOverview({ onSelectModule, tier, onUpgrade }: DashboardOverviewProps) {
    const [showGame, setShowGame] = useState(false);
    const [hoveredModule, setHoveredModule] = useState<ModuleType | null>(null);
    const containerVariants: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.08,
                delayChildren: 0.15
            }
        }
    };

    const itemVariants: Variants = {
        hidden: { opacity: 0, scale: 0.95, y: 30, filter: 'blur(10px)' },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            filter: 'blur(0px)',
            transition: { type: "spring", stiffness: 260, damping: 25 } as any
        }
    };

    // Color configs for each section
    const sectionColors: Record<string, {
        bg: string; text: string; border: string; shadow: string;
        iconBg: string; iconShadow: string; hoverBorder: string; cardShadow: string;
        dot: string; dotShadow: string; line: string;
    }> = {
        'blue-500': {
            bg: 'bg-secondary/5', text: 'text-secondary', border: 'border-secondary/20',
            shadow: 'shadow-secondary/10', iconBg: 'bg-secondary/10', iconShadow: 'shadow-[0_0_15px_rgba(14,165,233,0.2)]',
            hoverBorder: 'hover:border-secondary/40', cardShadow: 'shadow-[0_0_30px_rgba(14,165,233,0.05)]',
            dot: 'bg-secondary', dotShadow: 'shadow-[0_0_10px_rgba(14,165,233,0.8)]',
            line: 'from-secondary/40',
        },
        'rose-500': {
            bg: 'bg-[#ff4d4d]/5', text: 'text-[#ff4d4d]', border: 'border-[#ff4d4d]/20',
            shadow: 'shadow-[#ff4d4d]/10', iconBg: 'bg-[#ff4d4d]/10', iconShadow: 'shadow-[0_0_15px_rgba(255,77,77,0.2)]',
            hoverBorder: 'hover:border-[#ff4d4d]/40', cardShadow: 'shadow-[0_0_30px_rgba(255,77,77,0.05)]',
            dot: 'bg-[#ff4d4d]', dotShadow: 'shadow-[0_0_10px_rgba(255,77,77,0.8)]',
            line: 'from-[#ff4d4d]/40',
        },
        'emerald-500': {
            bg: 'bg-[#10b981]/5', text: 'text-[#10b981]', border: 'border-[#10b981]/20',
            shadow: 'shadow-[#10b981]/10', iconBg: 'bg-[#10b981]/10', iconShadow: 'shadow-[0_0_15px_rgba(16,185,129,0.2)]',
            hoverBorder: 'hover:border-[#10b981]/40', cardShadow: 'shadow-[0_0_30px_rgba(16,185,129,0.05)]',
            dot: 'bg-[#10b981]', dotShadow: 'shadow-[0_0_10px_rgba(16,185,129,0.8)]',
            line: 'from-[#10b981]/40',
        },
        'primary': {
            bg: 'bg-secondary/5', text: 'text-secondary', border: 'border-secondary/20',
            shadow: 'shadow-secondary/10', iconBg: 'bg-secondary/10', iconShadow: 'shadow-[0_0_15px_rgba(14,165,233,0.2)]',
            hoverBorder: 'hover:border-secondary/40', cardShadow: 'shadow-[0_0_30px_rgba(14,165,233,0.05)]',
            dot: 'bg-secondary', dotShadow: 'shadow-[0_0_10px_rgba(14,165,233,0.8)]',
            line: 'from-secondary/40',
        },
    };

    const sections = [
        { phase: 1, title: '1. Research & Ideas', color: 'blue-500', modules: modules.filter(m => m.phase === 1 && m.id !== 'playbooks') },
        { phase: 2, title: '2. Identity & Content', color: 'rose-500', modules: modules.filter(m => m.phase === 2) },
        { phase: 3, title: '3. Marketing & Sales', color: 'emerald-500', modules: modules.filter(m => m.phase === 3) },
        { phase: 0, title: '4. Resources', color: 'primary', modules: modules.filter(m => m.id === 'playbooks') }
    ];

    return (
        <motion.div
            initial="hidden"
            animate="visible"
            variants={containerVariants}
            className="space-y-16 pb-32 relative"
        >
            {/* Background Depth Elements */}
            <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
                <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(14, 165, 233, 0.15) 1px, transparent 0)', backgroundSize: '40px 40px' }} />
                <div className="absolute top-[5%] -left-[10%] w-[60%] h-[60%] bg-secondary/5 blur-[150px] rounded-full" />
                <div className="absolute bottom-[5%] -right-[10%] w-[60%] h-[60%] bg-secondary/5 blur-[150px] rounded-full" />
            </div>

            {/* Header Section */}
            <motion.div
                variants={itemVariants}
                className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 pb-10 border-b-2 border-white/10 relative"
            >
                <div className="space-y-3 md:space-y-4 w-full relative">
                    <div className="flex items-center gap-3">
                        <div className="px-3 py-1 rounded-full bg-secondary/10 border border-secondary/20 flex items-center gap-2 shadow-[0_0_15px_rgba(14,165,233,0.1)] group cursor-default backdrop-blur-md">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary/50 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-secondary"></span>
                            </span>
                            <span className="text-[9px] font-extrabold text-secondary/80 uppercase tracking-[0.2em] font-plus">BM_SYS/v7.4.2_STABLE</span>
                        </div>
                        <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 opacity-40">
                            <div className="w-1 h-1 rounded-full bg-secondary" />
                            <span className="text-[8px] font-extrabold tracking-widest uppercase font-plus">LAT: 34.0522 N</span>
                            <span className="text-[8px] font-extrabold tracking-widest uppercase ml-2 text-secondary font-plus">LNG: 118.2437 W</span>
                        </div>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setShowGame(true)}
                            className="w-9 h-9 sm:w-11 sm:h-11 rounded-2xl bg-secondary/10 border border-secondary/20 hover:bg-secondary hover:text-white transition-all ml-2 shrink-0 shadow-[0_0_15px_rgba(14,165,233,0.1)] group"
                            title="Open Neural Arcade"
                        >
                            <Gamepad2 className="w-4 h-4 sm:w-5 sm:h-5 group-hover:rotate-12 transition-transform" />
                        </Button>
                    </div>
                    <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-white uppercase italic leading-[0.9] md:leading-[0.85] transition-all break-words relative font-plus">
                        MISSION <span className="text-secondary text-glow-blue italic">CONTROL</span>
                        <div className="absolute -right-6 top-0 w-1.5 h-1.5 rounded-full bg-secondary animate-pulse hidden md:block" />
                    </h1>
                    <p className="text-xs md:text-base text-white/50 font-medium italic max-w-2xl leading-relaxed font-outfit">
                        Start your business from idea to launch. Use the specialized AI tools below to research, build, and deploy your next successful venture.
                        <span className={cn(
                            "inline-flex items-center px-4 py-2 rounded-full text-[8px] md:text-[9px] font-extrabold tracking-[0.3em] mt-3 md:mt-0 md:ml-4 border border-white/10 backdrop-blur-xl relative overflow-hidden font-plus",
                            tier === 'admin'
                                ? "bg-indigo-500/10 text-indigo-400 border-indigo-500/20 shadow-[0_0_15px_rgba(99,102,241,0.1)]"
                                : tier === 'pro'
                                    ? "bg-secondary/10 text-secondary border-secondary/20 shadow-[0_0_15px_rgba(14,165,233,0.1)]"
                                    : "bg-amber-500/10 text-amber-400 border-amber-500/20 shadow-[0_0_15px_rgba(245,158,11,0.1)]"
                        )}>
                            <span className="w-1 h-1 rounded-full bg-current animate-pulse mr-2" />
                            {tier === 'admin' ? 'ADMIN_ACCESS' : tier === 'pro' ? 'PRO_LINK_ESTABLISHED' : 'STANDBY'}
                        </span>
                    </p>
                </div>
                {tier === 'free' && (
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="w-full md:w-auto">
                        <Button
                            onClick={onUpgrade}
                            className="h-12 md:h-14 w-full md:px-8 bg-secondary hover:bg-secondary/90 text-white font-plus font-extrabold uppercase tracking-[0.2em] rounded-2xl shadow-[0_0_25px_rgba(14,165,233,0.2)] border border-white/10 group text-[10px] active:scale-95 transition-all"
                        >
                            <Crown className="w-4 h-4 mr-3 group-hover:rotate-12 transition-transform shrink-0" />
                            ACTIVATE PRO UPGRADE
                        </Button>
                    </motion.div>
                )}
            </motion.div>

            {/* Tactical Phases */}
            <AnimatePresence mode="wait">
                {showGame ? (
                    <NeuralArcade onExit={() => setShowGame(false)} className="rounded-[2.5rem] border-2 border-white/10 shadow-2xl min-h-[800px]" />
                ) : (
                    <motion.div key="phases" initial="hidden" animate="visible" variants={containerVariants} className="space-y-24">
                        {sections.map((section) => {
                            const colors = sectionColors[section.color];
                            return (
                                <section key={section.phase} className="space-y-10 group/section relative">
                                    {/* Scan Line Effect */}
                                    <div className="absolute -left-10 right-0 top-6 h-[2px] bg-gradient-to-r via-white/[0.05] from-transparent to-transparent opacity-0 group-hover/section:opacity-100 transition-opacity duration-1000" />

                                    <motion.div variants={itemVariants} className="flex items-center gap-6">
                                        <div className={cn(
                                            "flex items-center justify-center w-10 h-10 rounded-2xl font-extrabold text-[10px] border border-current transition-all duration-500 group-hover/section:scale-110 shadow-lg font-plus relative",
                                            colors.bg, colors.text, colors.shadow
                                        )}>
                                            <div className={cn("absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-current opacity-60 rounded-tl-lg")} />
                                            {section.phase === 0 ? 'R' : `0${section.phase}`}
                                        </div>
                                        <div className="space-y-0.5">
                                            <div className={cn("h-[1px] w-12 bg-gradient-to-r to-transparent mb-1", colors.line)} />
                                            <h2 className="text-lg md:text-xl font-extrabold text-white uppercase italic tracking-tighter opacity-80 group-hover/section:opacity-100 transition-all font-plus">
                                                {section.title}
                                            </h2>
                                        </div>
                                    </motion.div>

                                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
                                        {section.modules.map((m) => {
                                            const isLocked = tier === 'free' && m.limit && !m.freeAccess;
                                            return (
                                                <motion.div
                                                    key={m.id}
                                                    variants={itemVariants}
                                                    whileHover={!isLocked ? { scale: 1.02, y: -4 } : {}}
                                                    onMouseEnter={() => !isLocked && setHoveredModule(m.id)}
                                                    onMouseLeave={() => setHoveredModule(null)}
                                                    onClick={() => onSelectModule(m.id)}
                                                >
                                                    <div
                                                        className={cn(
                                                            "group relative h-full glass-card p-6 md:p-8 rounded-[2.5rem] transition-all duration-300 overflow-hidden flex flex-col border border-white/[0.05] hover:border-secondary/30",
                                                            isLocked
                                                                ? "grayscale opacity-50 cursor-not-allowed"
                                                                : cn(
                                                                    "cursor-pointer bg-[#050505]/60 backdrop-blur-3xl",
                                                                    colors.hoverBorder, colors.cardShadow,
                                                                    hoveredModule === m.id ? "border-secondary/40 bg-white/[0.04]" : ""
                                                                )
                                                        )}
                                                    >
                                                        <div className="absolute top-2 right-4 text-[7px] font-mono text-white/10 uppercase tracking-[0.2em] pointer-events-none">ID_{m.id}</div>
                                                        {/* Module Content */}
                                                        <div className="flex items-start justify-between mb-4">
                                                            <div className={cn(
                                                                "p-3 rounded-2xl transition-all duration-500",
                                                                colors.iconBg, colors.text, colors.iconShadow
                                                            )}>
                                                                <m.icon className="w-5 h-5" />
                                                            </div>
                                                        </div>

                                                        <div className="space-y-3 flex-1">
                                                            <h4 className="text-xl md:text-2xl font-extrabold text-white italic tracking-tighter uppercase leading-tight break-words font-plus">
                                                                {m.label}
                                                            </h4>
                                                            <p className="text-xs md:text-sm font-medium text-white/50 italic leading-relaxed line-clamp-3 font-outfit">
                                                                {m.description}
                                                            </p>
                                                        </div>

                                                        {/* Footer Status */}
                                                        <div className="flex items-center justify-between mt-auto pt-5 border-t border-white/[0.08] opacity-60 group-hover:opacity-100 transition-opacity font-plus">
                                                            <div className="flex items-center gap-2">
                                                                {isLocked ? (
                                                                    <>
                                                                        <Lock className="w-3.5 h-3.5 text-white/20" />
                                                                        <span className="text-[9px] font-extrabold uppercase tracking-[0.3em] text-white/20 italic">Locked</span>
                                                                    </>
                                                                ) : (
                                                                    <>
                                                                        <span className={cn(
                                                                            "text-[9px] font-extrabold uppercase tracking-[0.3em] italic",
                                                                            colors.text
                                                                        )}>Enter Tool</span>
                                                                        <ArrowRight className={cn("w-3.5 h-3.5", colors.text)} />
                                                                    </>
                                                                )}
                                                            </div>
                                                            {!isLocked && (
                                                                <div className={cn(
                                                                    "w-2 h-2 rounded-full animate-pulse",
                                                                    colors.dot, colors.dotShadow
                                                                )} />
                                                            )}
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            );
                                        })}
                                    </div>
                                </section>
                            );
                        })}
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
