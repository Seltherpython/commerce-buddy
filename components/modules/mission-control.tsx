'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useRouter } from 'next/navigation';
import { useNotifications } from '@/components/shared/notification-provider';
import {
    LayoutDashboard,
    ArrowUpRight,
    TrendingUp,
    Zap,
    Target,
    Clock,
    ChevronRight,
    Star,
    BarChart3,
    Activity,
    Search,
    Compass,
    Rocket,
    Radar,
    ShieldCheck,
    Globe,
    MoveRight,
    Workflow,
    Gamepad2,
    ShoppingBag
} from 'lucide-react';
import { NeuralArcade } from '@/components/shared/neural-arcade';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { SpotlightCard } from '@/components/react-bits';

export function MissionControl() {
    const [greeting, setGreeting] = useState('Welcome Back');
    const [showGame, setShowGame] = useState(false);
    const router = useRouter();
    const { addNotification } = useNotifications();

    useEffect(() => {
        const hour = new Date().getHours();
        if (hour < 12) setGreeting('Good Morning');
        else if (hour < 18) setGreeting('Good Afternoon');
        else setGreeting('Good Evening');
    }, []);

    const stats = [
        { label: 'Market Velocity', value: '+18.4%', icon: TrendingUp, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
        { label: 'Active Signals', value: '12', icon: Radar, color: 'text-blue-400', bg: 'bg-blue-500/10' },
        { label: 'Trend Node', value: '84/100', icon: Zap, color: 'text-amber-400', bg: 'bg-amber-500/10' },
        { label: 'System Health', value: 'Optimal', icon: ShieldCheck, color: 'text-purple-400', bg: 'bg-purple-500/10' },
    ];

    return (
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-10 pb-20">
            {/* Top Command Bar */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                <SpotlightCard
                    className="lg:col-span-8 border-border bg-card shadow-2xl relative overflow-hidden"
                    spotlightColor="rgba(59, 130, 246, 0.1)"
                >
                    <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full -mr-48 -mt-48 blur-[80px]" />

                    <CardContent className="p-6 md:p-8 relative z-10">
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                            <div className="space-y-2">
                                <div className="flex items-center gap-3 mb-2">
                                    <h1 className="text-4xl font-black tracking-tighter text-foreground uppercase">
                                        BIZ <span className="text-primary">MENTOR</span>
                                    </h1>
                                    <div className="px-3 py-1 bg-primary/10 text-primary text-[10px] font-black rounded-full border border-primary/20 uppercase tracking-widest">
                                        Active Terminal
                                    </div>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => setShowGame(true)}
                                        className="w-8 h-8 rounded-full bg-accent/20 border border-border hover:bg-primary hover:text-white transition-all ml-2"
                                        title="Open Neural Arcade"
                                    >
                                        <Gamepad2 className="w-4 h-4" />
                                    </Button>
                                </div>
                                <h2 className="text-2xl font-bold text-foreground leading-tight">
                                    Start a business from idea to launch using AI tools in one place.
                                </h2>
                                <p className="text-muted-foreground font-medium max-w-xl text-base opacity-80 italic">
                                    {greeting}, Operative. Your synchronized intelligence engine has identified 3 high-yield market opportunities ready for execution.
                                </p>
                            </div>
                            <Button
                                onClick={() => router.push('/dashboard?tab=market&action=scan')}
                                className="bg-primary hover:bg-primary/90 text-white font-black uppercase tracking-widest h-14 px-8 rounded-2xl shadow-xl shadow-primary/20 group"
                            >
                                Launch Scan <MoveRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </div>

                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            {stats.map((stat, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.05 }}
                                    className="p-4 rounded-2xl bg-accent/20 border border-border/50 hover:border-primary/20 transition-all group"
                                >
                                    <div className={cn("p-1.5 w-fit rounded-lg mb-3", stat.bg, stat.color)}>
                                        <stat.icon className="w-4 h-4" />
                                    </div>
                                    <p className="text-[9px] font-black text-muted-foreground uppercase tracking-widest mb-0.5">{stat.label}</p>
                                    <p className="text-xl font-black text-foreground tracking-tight">{stat.value}</p>
                                </motion.div>
                            ))}
                        </div>
                    </CardContent>
                </SpotlightCard>

                <div className="lg:col-span-4 space-y-8">
                    <SpotlightCard className="border-border bg-card shadow-xl flex flex-col h-full overflow-hidden" spotlightColor="rgba(59, 130, 246, 0.05)">
                        <CardHeader className="p-6 border-b border-border bg-accent/10">
                            <CardTitle className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2 text-muted-foreground">
                                <Clock className="w-4 h-4 text-primary" /> Session Intelligence
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="p-4 flex-1 space-y-4">
                            {[
                                { title: 'Trend Node: Fintech', time: '2h ago', cat: 'Signal', icon: Search },
                                { title: 'Architecture: SaaS MVP', time: '5h ago', cat: 'MENTOR', icon: Workflow },
                                { title: 'Market Audit: Global', time: 'Yesterday', cat: 'Intel', icon: Globe },
                            ].map((item, i) => (
                                <div key={i} className="group flex items-center justify-between p-4 rounded-2xl border border-transparent hover:border-primary/30 hover:bg-primary/5 transition-all cursor-pointer">
                                    <div className="flex items-center gap-4 min-w-0">
                                        <div className="w-10 h-10 shrink-0 rounded-xl bg-accent/50 flex items-center justify-center text-muted-foreground group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                                            <item.icon className="w-5 h-5" />
                                        </div>
                                        <div className="min-w-0">
                                            <p className="text-sm font-black text-foreground truncate">{item.title}</p>
                                            <p className="text-[10px] text-muted-foreground font-black uppercase tracking-tighter">{item.time} • {item.cat}</p>
                                        </div>
                                    </div>
                                    <ChevronRight className="w-4 h-4 text-muted-foreground/30 group-hover:text-primary transition-colors shrink-0" />
                                </div>
                            ))}
                            <Button
                                variant="ghost"
                                onClick={() => addNotification("System Logs Archived", "Full session transcript saved to localized vault.", "success")}
                                className="w-full text-[10px] font-black uppercase text-muted-foreground mt-4 hover:bg-primary/5 hover:text-primary h-10 rounded-xl"
                            >
                                Access All Data Logs
                            </Button>
                        </CardContent>
                    </SpotlightCard>
                </div>
            </div>

            {/* Strategy Roadmap & Success Signals */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* How it Works */}
                <SpotlightCard className="lg:col-span-4 border-border bg-card shadow-xl rounded-3xl overflow-hidden" spotlightColor="rgba(59, 130, 246, 0.05)">
                    <CardHeader className="p-6 border-b border-border bg-accent/5">
                        <CardTitle className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2">
                            <Workflow className="w-4 h-4 text-primary" /> Execution Flow
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 space-y-6">
                        {[
                            { step: '01', title: 'Hunt', desc: 'Find viral products & gaps' },
                            { step: '02', title: 'Brand', desc: 'Create identity & story' },
                            { step: '03', title: 'Deploy', desc: 'Generate ads & emails' },
                        ].map((s, i) => (
                            <div key={i} className="flex gap-4 group">
                                <div className="text-lg font-black text-primary/30 group-hover:text-primary transition-colors">{s.step}</div>
                                <div>
                                    <h4 className="text-sm font-black text-foreground uppercase tracking-tight">{s.title}</h4>
                                    <p className="text-[10px] text-muted-foreground font-bold italic">{s.desc}</p>
                                </div>
                            </div>
                        ))}
                    </CardContent>
                </SpotlightCard>

                {/* Real-time Case Study / Example */}
                <SpotlightCard className="lg:col-span-8 border-border bg-card shadow-xl rounded-3xl overflow-hidden relative group" spotlightColor="rgba(16, 185, 129, 0.05)">
                    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform duration-1000">
                        <Rocket className="w-48 h-48 text-emerald-500" />
                    </div>
                    <CardHeader className="p-6 border-b border-border bg-accent/5">
                        <CardTitle className="text-[10px] font-black uppercase tracking-widest flex items-center gap-2 text-emerald-500">
                            <Star className="w-4 h-4 fill-emerald-500" /> Success Preview: "Eco Hydration"
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-10 flex flex-col md:flex-row gap-10 items-center">
                        <div className="space-y-4 flex-1">
                            <div className="flex items-center gap-2">
                                <span className="px-3 py-1 bg-emerald-500/10 text-emerald-600 text-[10px] font-black rounded-lg border border-emerald-500/20 uppercase">Validated Product</span>
                            </div>
                            <h3 className="text-2xl font-black text-foreground uppercase tracking-tighter italic">Bamboo Infusion Bottle</h3>
                            <p className="text-sm text-muted-foreground font-bold italic leading-relaxed">
                                "Found via Market Audit. Low saturation, 84% profit margin. Brand story: 'Pure hydration, zero plastic habit'."
                            </p>
                            <div className="flex gap-4">
                                <Button size="sm" variant="outline" className="rounded-xl font-black text-[10px] uppercase tracking-widest h-10 px-6 border-emerald-500/20 text-emerald-600 hover:bg-emerald-500 hover:text-white transition-all">View Brand Preview</Button>
                            </div>
                        </div>
                        <div className="w-48 h-48 rounded-[2rem] bg-accent/20 border-2 border-dashed border-border flex items-center justify-center relative overflow-hidden shrink-0">
                            <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-transparent" />
                            <ShoppingBag className="w-16 h-16 text-muted-foreground/20" />
                        </div>
                    </CardContent>
                </SpotlightCard>
            </div>

            {/* Quick Launch & System Intelligence */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Alpha Feed */}
                <SpotlightCard className="lg:col-span-4 border-border bg-card shadow-xl relative overflow-hidden group rounded-3xl" spotlightColor="rgba(59, 130, 246, 0.1)">
                    <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:scale-110 transition-transform duration-1000">
                        <TrendingUp className="w-32 h-32 text-primary" />
                    </div>
                    <CardHeader className="p-6 pb-2 relative z-10">
                        <CardTitle className="text-[10px] font-black uppercase tracking-widest text-primary flex items-center gap-2">
                            <Star className="w-4 h-4 fill-primary" /> Market Alpha Dispatch
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 pt-0 space-y-4 relative z-10">
                        <p className="text-sm font-bold text-foreground leading-relaxed p-4 bg-accent/30 rounded-2xl border border-border/50 shadow-inner group-hover:border-primary/20 transition-colors italic">
                            "High ROI signal detected in localized AI solutions for emerging micro-SaaS markets."
                        </p>
                    </CardContent>
                </SpotlightCard>

                {/* Integrated Ecosystem / Quick Launch */}
                <Card className="lg:col-span-8 border-border bg-card shadow-xl rounded-3xl overflow-hidden flex flex-col">
                    <CardHeader className="p-6 pb-2 border-b border-border bg-accent/5">
                        <CardTitle className="text-[10px] font-black text-muted-foreground uppercase tracking-widest flex items-center gap-2">
                            <Compass className="w-3.5 h-3.5 text-primary" /> Integrated Command Hub
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 grid grid-cols-1 md:grid-cols-3 gap-3">
                        {[
                            { title: 'Market Protocol', desc: 'Audit competitors & niches', icon: Globe, color: 'text-primary', tab: 'market' },
                            { title: 'Project Node', desc: 'Initialize new project plans', icon: Rocket, color: 'text-emerald-500', tab: 'products' },
                            { title: 'Strategic Logic', desc: 'Recalibrate roadmap assets', icon: Target, color: 'text-amber-500', tab: 'projects' },
                        ].map((action, i) => (
                            <button
                                key={i}
                                onClick={() => router.push(`/dashboard?tab=${action.tab}`)}
                                className="flex items-center p-3.5 rounded-2xl bg-accent/20 border border-border/50 hover:border-primary/30 hover:bg-primary/5 transition-all group text-left shadow-sm"
                            >
                                <div className={cn("w-9 h-9 rounded-xl flex items-center justify-center mr-4 shrink-0 bg-background shadow-md group-hover:scale-110 transition-transform border border-border/50", action.color)}>
                                    <action.icon className="w-4 h-4" />
                                </div>
                                <div className="min-w-0">
                                    <p className="text-[10px] font-black text-foreground mb-0.5 uppercase">{action.title}</p>
                                    <p className="text-[9px] text-muted-foreground font-black uppercase tracking-tighter truncate">{action.desc}</p>
                                </div>
                            </button>
                        ))}
                    </CardContent>
                </Card>
            </div>
            <AnimatePresence>
                {showGame && (
                    <NeuralArcade onExit={() => setShowGame(false)} className="rounded-[4.5rem]" />
                )}
            </AnimatePresence>
        </motion.div>
    );
}
