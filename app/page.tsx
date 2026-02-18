'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Zap,
  ArrowRight,
  Globe,
  BarChart3,
  TrendingUp,
  Search,
  ShieldCheck,
  Clapperboard,
  LayoutDashboard,
  Target,
  Sparkles,
  Cpu,
  Activity,
  Rocket,
  ShieldAlert,
  Layers,
  MoveRight,
  ChevronRight,
  Lock,
  Compass,
  Brush,
  Video,
  Megaphone
} from 'lucide-react';
import {
  AnimatedGridBackground,
  GradientText,
  SpotlightCard,
  MagneticButton,
  Marquee,
  ShinyText,
  ClickSpark,
  FloatingElement
} from '@/components/react-bits';
import { supabase } from '@/lib/supabase';
import { cn } from '@/lib/utils';

export default function LandingPage() {
  const [user, setUser] = useState<any>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const checkUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      setUser(user);
    };
    checkUser();

    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-foreground selection:bg-primary/30 font-sans overflow-x-hidden">
      <ClickSpark sparkColor="rgba(59, 130, 246, 0.4)">
        <AnimatedGridBackground />

        {/* Tactical Navigation Bar */}
        <header className={cn(
          "fixed top-0 inset-x-0 z-[100] transition-all duration-500 border-b",
          scrolled ? "bg-black/80 backdrop-blur-2xl border-border/10 py-3" : "bg-transparent border-transparent py-6"
        )}>
          <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
            <div className="flex items-center gap-4 group">
              <div className="w-11 h-11 rounded-[1.25rem] bg-gradient-to-br from-primary via-accent to-primary flex items-center justify-center shadow-[0_0_30px_rgba(99,102,241,0.4)] group-hover:rotate-[15deg] transition-all duration-500">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="font-black text-xl uppercase tracking-tighter text-white leading-none">BIZ</span>
                <span className="text-[11px] font-black text-primary uppercase tracking-[0.4em] leading-none mt-1">MENTOR</span>
              </div>
            </div>

            <nav className="hidden md:flex items-center gap-10">
              {['Intelligence', 'Architecture', 'Deployment', 'Scale'].map((item) => (
                <Link key={item} href={`#${item.toLowerCase()}`} className="text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground hover:text-primary transition-colors">
                  {item}
                </Link>
              ))}
            </nav>

            <div className="flex items-center gap-6">
              {user ? (
                <Link
                  href="/dashboard"
                  className="px-8 py-3 bg-primary text-white font-black text-[10px] uppercase tracking-[0.2em] rounded-xl hover:bg-primary/90 transition-all flex items-center gap-3 shadow-[0_0_30px_rgba(139,92,246,0.3)] hover:shadow-[0_0_40px_rgba(139,92,246,0.5)] group hover:scale-[1.02] active:scale-95"
                >
                  COMMAND CENTER <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              ) : (
                <Link
                  href="/login"
                  className="px-8 py-3 bg-white text-black font-black text-[10px] uppercase tracking-[0.2em] rounded-xl hover:bg-neutral-100 transition-all flex items-center gap-3 group hover:scale-[1.02] active:scale-95 shadow-xl shadow-white/10"
                >
                  DEPLOY NODE v3.0 <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                </Link>
              )}
            </div>
          </div>
        </header>

        <main>
          {/* Elite Hero Section */}
          <section className="relative pt-44 pb-32 px-6 overflow-hidden">
            <div className="max-w-7xl mx-auto relative z-10">
              <div className="flex flex-col items-center text-center space-y-12">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-primary/5 border border-primary/20 text-[10px] font-black uppercase tracking-[0.3em] text-primary"
                >
                  <Activity className="w-4 h-4" /> Global Intelligence Mesh: Synchronized
                </motion.div>

                <div className="space-y-6">
                  <h1 className="text-5xl md:text-8xl font-black tracking-tighter leading-[0.9] text-white uppercase text-balance">
                    BIZ <span className="text-primary italic">MENTOR</span>
                  </h1>
                  <p className="text-lg md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-bold italic opacity-80">
                    "The elite AI mentor for modern commerce. <br className="hidden md:block" />
                    Decode market sequences, isolate profitable anomalies, and mentor your path to a digital legacy."
                  </p>
                </div>

                <Link
                  href={user ? "/dashboard" : "/login"}
                  className="w-full sm:w-auto px-12 py-6 bg-primary text-white font-black uppercase tracking-[0.3em] text-xs rounded-2xl shadow-[0_0_50px_rgba(139,92,246,0.4)] hover:shadow-[0_0_70px_rgba(139,92,246,0.6)] transition-all flex items-center justify-center gap-4 hover:scale-[1.05] active:scale-95 group relative overflow-hidden ring-1 ring-white/20"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                  {user ? "ACCESS CONSOLE" : "INITIATE COMMAND"} <Zap className="w-5 h-5 group-hover:rotate-12 transition-transform drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]" />
                </Link>
                <Link href="/guide" className="w-full sm:w-auto px-12 py-6 bg-white/10 backdrop-blur-2xl border border-white/20 text-white font-black uppercase tracking-[0.3em] text-xs rounded-2xl hover:bg-white/15 transition-all flex items-center justify-center gap-4 group hover:scale-[1.02] active:scale-95">
                  PROTOCOL DOCS <Layers className="w-5 h-5 opacity-60 group-hover:opacity-100 group-hover:text-primary transition-all" />
                </Link>
              </div>

              {/* Simulated Data Hub */}
              <div className="pt-12 md:pt-20 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 w-full max-w-5xl">
                {[
                  { label: 'Market Insights', val: '1.4M+' },
                  { label: 'Success Stories', val: '12,500' },
                  { label: 'Active Operators', val: '1,800+' },
                  { label: 'Data Precision', val: '99.9%' }
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + i * 0.1 }}
                    className="space-y-1 md:space-y-2 border-l-2 border-primary/20 pl-4 md:pl-6 text-left"
                  >
                    <p className="text-2xl md:text-4xl font-black text-white italic tracking-tighter tabular-nums">{stat.val}</p>
                    <p className="text-[9px] md:text-[10px] font-black uppercase tracking-widest text-primary/60">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Background Decor */}
            <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-primary/20 rounded-full blur-[100px] md:blur-[180px] -z-10 opacity-40 pointer-events-none animate-pulse" />
            <div className="absolute top-1/4 right-1/4 -translate-y-1/2 w-[250px] md:w-[500px] h-[250px] md:h-[500px] bg-accent/20 rounded-full blur-[80px] md:blur-[160px] -z-10 opacity-30 pointer-events-none" />
          </section>

          {/* Scrolling Intelligence Feed */}
          <section className="border-y border-border/10 py-6 md:py-10 bg-accent/5 overflow-hidden">
            <Marquee speed={30} pauseOnHover>
              {[
                "PRODUCT FINDER: ANALYZING GLOBAL RETAIL SIGNALS...",
                "MARKET RESEARCH: SCANNING COMPETITOR DATA...",
                "BRAND BUILDER: GENERATING VISUAL IDENTITY...",
                "POST PLANNER: SCHEDULING SOCIAL CAMPAIGNS...",
                "AD CREATOR: TRACKING HIGH-CONVERSION ADS...",
                "TEAM SCOUT: WRITING PROJECT ROADMAPS..."
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-4 md:gap-6 mx-6 md:mx-10 text-[9px] md:text-[11px] font-black text-primary uppercase tracking-[0.4em] italic whitespace-nowrap">
                  <div className="w-1.5 h-1.5 md:w-2 md:h-2 rounded-full bg-primary animate-pulse" />
                  {text}
                </div>
              ))}
            </Marquee>
          </section>

          {/* Architecture Grid */}
          <section id="architecture" className="py-20 md:py-40 px-6 max-w-7xl mx-auto space-y-20 md:space-y-32">
            <div className="flex flex-col md:flex-row gap-12 md:gap-20 items-center">
              <div className="flex-1 space-y-8 md:space-y-10 order-2 md:order-1">
                <div className="inline-flex items-center gap-3 px-4 py-1.5 bg-emerald-500/10 rounded-full border border-emerald-500/20 text-[10px] font-black text-emerald-500 uppercase tracking-widest">
                  <ShieldCheck className="w-4 h-4" /> Integrated Growth Engine
                </div>
                <h2 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter leading-[1.1] italic">
                  Strategic AI <br />
                  <span className="text-primary not-italic text-gradient-brand">Alignment</span>
                </h2>
                <p className="text-lg md:text-xl text-muted-foreground font-bold italic leading-relaxed opacity-80">
                  "Data-driven growth shouldn't be a luxury. Biz Mentor leverages advanced structural analysis and AI modeling to provide a clear roadmap for scaling your business with confidence."
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-8">
                  <div className="p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] bg-accent/20 border border-border/50 space-y-4 hover:border-primary/30 transition-colors">
                    <Search className="w-6 h-6 md:w-8 md:h-8 text-primary" />
                    <h4 className="text-lg md:text-xl font-black text-white uppercase italic">Market Analysis</h4>
                    <p className="text-xs md:text-sm text-muted-foreground font-bold italic leading-snug">"Identify winning products and emerging trends with precision."</p>
                  </div>
                  <div className="p-6 md:p-8 rounded-[1.5rem] md:rounded-[2rem] bg-accent/20 border border-border/50 space-y-4 hover:border-primary/30 transition-colors">
                    <BarChart3 className="w-6 h-6 md:w-8 md:h-8 text-primary" />
                    <h4 className="text-lg md:text-xl font-black text-white uppercase italic">Competitive Intel</h4>
                    <p className="text-xs md:text-sm text-muted-foreground font-bold italic leading-snug">"Build defensible market positions by auditing the competition."</p>
                  </div>
                </div>
              </div>
              <div className="flex-1 order-1 md:order-2 w-full">
                <SpotlightCard className="p-2 md:p-4 bg-card aspect-square rounded-[2rem] md:rounded-[4rem] border-primary/20 shadow-2xl relative overflow-hidden flex items-center justify-center min-h-[300px]" spotlightColor="rgba(59, 130, 246, 0.2)">
                  <div className="w-full h-full bg-[#0a0a0a] rounded-[1.8rem] md:rounded-[3.5rem] border border-border/50 flex flex-col p-6 md:p-10 justify-between">
                    <div className="flex justify-between items-start">
                      <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-primary/20 flex items-center justify-center border border-primary/30">
                        <Cpu className="w-6 h-6 md:w-8 md:h-8 text-primary" />
                      </div>
                      <div className="text-right">
                        <p className="text-[8px] md:text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1">Network Integrity</p>
                        <p className="text-[10px] md:text-xs font-black text-emerald-500 uppercase flex items-center gap-2 justify-end">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" /> OPTIMIZED
                        </p>
                      </div>
                    </div>
                    <div className="space-y-4 md:space-y-6">
                      <div className="h-2 w-full bg-accent/30 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} whileInView={{ width: '85%' }} transition={{ duration: 2 }} className="h-full bg-primary" />
                      </div>
                      <div className="h-2 w-3/4 bg-accent/30 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} whileInView={{ width: '92%' }} transition={{ duration: 2, delay: 0.2 }} className="h-full bg-primary" />
                      </div>
                      <div className="h-2 w-1/2 bg-accent/30 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} whileInView={{ width: '70%' }} transition={{ duration: 2, delay: 0.4 }} className="h-full bg-primary" />
                      </div>
                    </div>
                    <div className="space-y-1 md:space-y-2">
                      <p className="text-[8px] md:text-[10px] font-black text-primary uppercase tracking-[0.4em]">Neural Output</p>
                      <p className="text-xl md:text-3xl font-black text-white italic leading-tight uppercase tabular-nums">1.42M NODES COMPLETE</p>
                    </div>
                  </div>
                </SpotlightCard>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10">
              {[
                {
                  title: 'Make Brand',
                  desc: 'Everything you need to create a professional look for your business.',
                  icon: Brush,
                  tag: 'IDENTITY'
                },
                {
                  title: 'Write Scripts',
                  desc: 'Keep people watching your videos with expert scripts.',
                  icon: Video,
                  tag: 'CONTENT'
                },
                {
                  title: 'Make Ads',
                  desc: 'Run ads that actually sell your products.',
                  icon: Megaphone,
                  tag: 'MARKETING'
                }
              ].map((item, i) => (
                <SpotlightCard key={i} className="p-8 md:p-12 space-y-6 md:space-y-8 group border-border/30 rounded-[2rem] md:rounded-[3rem]" spotlightColor="rgba(59, 130, 246, 0.1)">
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl bg-primary/5 border border-primary/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <item.icon className="w-6 h-6 md:w-7 md:h-7 text-primary" />
                  </div>
                  <div className="space-y-3 md:space-y-4">
                    <div className="text-[9px] md:text-[10px] font-black text-primary/50 uppercase tracking-[0.4em]">{item.tag}</div>
                    <h3 className="text-2xl md:text-3xl font-black text-white uppercase italic tracking-tighter group-hover:text-primary transition-colors leading-tight">{item.title}</h3>
                    <p className="text-sm md:text-base text-muted-foreground font-bold italic leading-relaxed opacity-70">"{item.desc}"</p>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </section>

          {/* Scale Proof Section */}
          <section className="bg-primary py-20 md:py-32 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-10 md:p-20 opacity-10 rotate-12 pointer-events-none">
              <Rocket className="w-48 h-48 md:w-96 md:h-96 text-white" />
            </div>
            <div className="max-w-7xl mx-auto px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12 md:gap-16">
              <div className="flex-1 space-y-6 md:space-y-8 text-center md:text-left">
                <h2 className="text-4xl md:text-8xl font-black text-white uppercase italic tracking-tight leading-none">
                  Ready to <br />
                  <span className="text-black bg-white px-3 md:px-4">SCALE?</span>
                </h2>
                <p className="text-xl md:text-2xl text-white/80 font-black italic max-w-xl mx-auto md:mx-0">
                  "Stop playing catch-up. Join the 1% of operators using recursive intelligence to dominate market share."
                </p>
              </div>
              <div className="flex-1 w-full max-w-md space-y-6">
                <div className="p-8 md:p-10 bg-black/20 backdrop-blur-3xl rounded-[2rem] md:rounded-[3rem] border border-white/20 space-y-8 md:space-y-10">
                  <div className="space-y-3 md:space-y-4">
                    <div className="flex justify-between items-center text-white/60">
                      <span className="text-[9px] md:text-[10px] font-black uppercase tracking-widest italic">Growth Target</span>
                      <span className="text-[10px] md:text-xs font-black uppercase">Active</span>
                    </div>
                    <div className="text-5xl md:text-6xl font-black text-white italic tracking-tighter">10X+</div>
                  </div>
                  <Link href={user ? "/dashboard" : "/login"} className="w-full py-6 bg-white text-primary font-black uppercase tracking-[0.3em] text-[12px] rounded-2xl flex items-center justify-center gap-4 hover:bg-neutral-100 transition-all shadow-[0_20px_40px_rgba(0,0,0,0.3)] hover:shadow-white/20 hover:scale-[1.02] active:scale-95 group">
                    {user ? "DEPLOY SYSTEM" : "START BUILDING"} <MoveRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Technical Footer */}
        <footer className="border-t border-border/10 bg-[#020202] py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-20">
            <div className="md:col-span-4 space-y-8 md:space-y-10 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-2xl bg-primary flex items-center justify-center shadow-2xl shadow-primary/40">
                  <Zap className="w-5 h-5 md:w-6 md:h-6 text-white" />
                </div>
                <div className="flex flex-col text-left">
                  <span className="font-black text-xl md:text-2xl text-white tracking-tighter leading-none uppercase">BIZ</span>
                  <span className="text-[10px] md:text-[11px] font-black text-primary uppercase tracking-[0.5em] leading-none mt-1">MENTOR</span>
                </div>
              </div>
              <p className="text-sm text-muted-foreground font-bold italic leading-relaxed opacity-60 max-w-sm mx-auto md:mx-0">
                "The unified modular mentorship layer for high-velocity brands. Built for the modern operator."
              </p>
              <div className="flex justify-center md:justify-start gap-3 md:gap-4">
                {[Globe, Target, ShieldAlert, Cpu].map((Icon, i) => (
                  <div key={i} className="w-10 h-10 rounded-xl bg-accent/20 border border-border/50 flex items-center justify-center hover:text-primary transition-colors cursor-pointer group">
                    <Icon className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  </div>
                ))}
              </div>
            </div>

            <div className="md:col-span-8 grid grid-cols-2 lg:grid-cols-3 gap-10">
              {[
                {
                  label: 'Intelligence',
                  links: [
                    { name: 'Find Products', href: '/dashboard?tab=products' },
                    { name: 'Research Market', href: '/dashboard?tab=market' },
                    { name: 'Get Ideas', href: '/dashboard?tab=projects' },
                    { name: 'Protocol Docs', href: '/guide' }
                  ]
                },
                {
                  label: 'Execution',
                  links: [
                    { name: 'Make Brand', href: '/dashboard?tab=branding' },
                    { name: 'Write Scripts', href: '/dashboard?tab=script' },
                    { name: 'Make Ads', href: '/dashboard?tab=ads' },
                    { name: 'Write Emails', href: '/dashboard?tab=email' }
                  ]
                },
                {
                  label: 'Network',
                  links: [
                    { name: 'Hire Team', href: '/dashboard?tab=freelancer' },
                    { name: 'System Support', href: '#' },
                    { name: 'Enterprise Hub', href: '#' },
                    { name: 'System Status', href: '#' }
                  ]
                }
              ].map((g, i) => (
                <div key={i} className="space-y-6 md:space-y-8">
                  <h5 className="text-[9px] md:text-[10px] font-black text-white uppercase tracking-[0.4em] opacity-40">{g.label}</h5>
                  <ul className="space-y-3 md:space-y-4">
                    {g.links.map((link, j) => (
                      <li key={j}><Link href={link.href} className="text-[11px] md:text-xs font-black text-muted-foreground/60 hover:text-primary uppercase tracking-widest transition-colors block">{link.name}</Link></li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-6 md:px-10 pt-16 mt-16 border-t border-border/5 flex flex-col md:flex-row items-center justify-between gap-8 md:gap-10 opacity-40 text-center md:text-left">
            <div className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.5em] text-muted-foreground">
              © 2026 BIZ MENTOR / PROTOCOL v4.2 / GLOBALLY DISTRIBUTED
            </div>
            <div className="flex flex-wrap justify-center gap-6 md:gap-8 text-[9px] font-black uppercase tracking-[0.3em] text-muted-foreground">
              <Link href="#" className="hover:text-primary transition-colors">Privacy Node</Link>
              <Link href="#" className="hover:text-primary transition-colors">Term Protocols</Link>
              <Link href="#" className="hover:text-primary transition-colors">System Support</Link>
            </div>
          </div>
        </footer>
      </ClickSpark>
    </div>
  );
}
