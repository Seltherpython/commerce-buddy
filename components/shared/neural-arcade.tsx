'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PongGame } from './pong-game';
import { Gamepad2, X, ChevronLeft, ChevronRight, Zap, Target, Layout, AlertTriangle, ShieldCheck, Activity, Info, Monitor, Cpu, Database } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

type GameID = 'pong' | 'invaders' | 'breaker';

export function NeuralArcade({ onExit, className }: { onExit?: () => void; className?: string }) {
    const [activeGame, setActiveGame] = useState<GameID>('pong');
    const [highScores, setHighScores] = useState<{ [key: string]: number }>({
        pong: 0,
        invaders: 0,
        breaker: 0
    });
    const [consoleLogs, setConsoleLogs] = useState<string[]>([]);
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);

    useEffect(() => {
        const saved = localStorage.getItem('neural_highscores');
        if (saved) setHighScores(JSON.parse(saved));

        const interval = setInterval(() => {
            const logs = [
                "Neural uplink stabilized...",
                "Analyzing user input patterns...",
                "CPU_CORES synchronized.",
                "Grid environment optimized.",
                "Sub-process 0x4F2A active.",
                "Buffer overflowing... cleared.",
                "Real-time physics calculation active.",
                "Simulating quantum collision vectors.",
            ];
            setConsoleLogs(prev => [logs[Math.floor(Math.random() * logs.length)], ...prev].slice(0, 6));
        }, 2500);
        return () => clearInterval(interval);
    }, []);

    const updateHighScore = (gameId: string, score: number) => {
        if (score > (highScores[gameId] || 0)) {
            const newScores = { ...highScores, [gameId]: score };
            setHighScores(newScores);
            localStorage.setItem('neural_highscores', JSON.stringify(newScores));
        }
    };

    const games = [
        { id: 'pong', name: 'NEURAL_PONG', icon: Zap, component: PongGame, tech: 'VECTOR_PHYSICS' },
        { id: 'invaders', name: 'GRID_INVADERS', icon: Target, component: SpaceInvaders, tech: 'ENTITY_ENGINE' },
        { id: 'breaker', name: 'BLOCK_SABOTAGE', icon: Layout, component: BlockBreaker, tech: 'GRID_SIMULATOR' },
    ];

    return (
        <div className={cn("fixed inset-0 z-[9999] flex items-center justify-center p-2 sm:p-4 md:p-8 bg-black/90 backdrop-blur-2xl overflow-hidden font-mono", className)}>
            <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 50, filter: 'blur(10px)' }}
                animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, scale: 0.9, y: 50, filter: 'blur(10px)' }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="w-full max-w-[1400px] h-full sm:h-[95vh] bg-[#020202] border-2 border-primary/20 shadow-[0_0_100px_rgba(59,130,246,0.3)] rounded-[1.5rem] md:rounded-[3.5rem] overflow-hidden flex flex-col relative"
            >
                {/* Visual Flair Layer */}
                <div className="absolute inset-0 pointer-events-none overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05)_0%,transparent_70%)]" />
                    <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full animate-pulse" />
                    <div className="absolute -bottom-[10%] -right-[10%] w-[40%] h-[40%] bg-primary/10 blur-[120px] rounded-full" />
                </div>

                {/* CRT Scanline Overlay */}
                <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.15)_50%),linear-gradient(90deg,rgba(255,0,0,0.03),rgba(0,255,0,0.01),rgba(0,0,255,0.03))] z-[5] bg-[length:100%_3px,4px_100%] opacity-40" />

                {/* Header */}
                <div className="flex items-center justify-between px-4 sm:px-6 md:px-10 py-4 md:py-8 bg-white/[0.04] border-b-2 border-white/10 relative z-[70]">
                    <div className="flex items-center gap-3 sm:gap-6 md:gap-8">
                        <div className="relative group shrink-0">
                            <div className="absolute -inset-4 bg-primary/30 rounded-full blur-2xl group-hover:bg-primary/50 transition-all duration-1000" />
                            <div className="w-10 h-10 md:w-16 md:h-16 rounded-xl md:rounded-2xl bg-primary flex items-center justify-center shadow-2xl shadow-primary/40 relative z-10 border-2 border-white/20">
                                <Gamepad2 className="w-5 h-5 md:w-8 md:h-8 text-white" />
                            </div>
                        </div>
                        <div className="space-y-0.5 md:space-y-1">
                            <div className="flex items-center gap-2 mb-1">
                                <span className="px-2 py-0.5 rounded-full bg-primary/20 border border-primary/30 text-[7px] md:text-[9px] font-black text-primary uppercase tracking-widest">ARC_VER_4.0</span>
                                <span className="hidden xs:inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-[7px] md:text-[9px] font-black text-emerald-500 uppercase tracking-widest">
                                    <div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" /> SECURE_NODE
                                </span>
                            </div>
                            <h2 className="text-xl md:text-4xl font-black text-white italic uppercase tracking-tighter leading-none">
                                NEURAL <span className="text-primary italic">ARCADE</span>
                            </h2>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-4 md:gap-6">
                        <div className="hidden lg:flex flex-col items-end gap-1 text-right">
                            <div className="flex items-center gap-2 px-4 py-2 bg-black/40 rounded-xl border-2 border-white/10">
                                <Monitor className="w-3.5 h-3.5 text-primary" />
                                <span className="text-[10px] font-black text-white/50 uppercase tracking-widest">DISPLAY_SYNC: 144Hz</span>
                            </div>
                        </div>
                        <button
                            onClick={onExit}
                            className="w-10 h-10 md:w-16 md:h-16 rounded-xl md:rounded-[2rem] bg-rose-500/10 hover:bg-rose-500/30 border-2 border-rose-500/20 hover:border-rose-500/50 flex items-center justify-center transition-all group relative"
                        >
                            <X className="w-5 h-5 md:w-8 md:h-8 text-rose-500 group-hover:rotate-90 transition-all relative z-10" />
                        </button>
                    </div>
                </div>

                <div className="flex flex-1 overflow-hidden relative">
                    {/* Sidebar */}
                    <div className={cn(
                        "transition-all duration-300 border-r-2 border-white/10 bg-white/[0.02] flex flex-col relative overflow-hidden shrink-0 z-50",
                        isSidebarOpen ? "w-16 sm:w-20 lg:w-80" : "w-16 sm:w-20 lg:w-24"
                    )}>
                        <div className="flex-1 p-3 sm:p-4 lg:p-6 space-y-8">
                            {/* Collapse Toggle (Desktop) */}
                            <button
                                onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                                className="hidden lg:flex w-full items-center justify-center p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all text-white/40"
                            >
                                <div className={cn("transition-transform", !isSidebarOpen && "rotate-180")}>
                                    <ChevronLeft className="w-5 h-5" />
                                </div>
                            </button>

                            <div className="space-y-4">
                                <h3 className={cn(
                                    "text-[9px] font-black text-white/20 uppercase tracking-[0.4em] px-2 transition-opacity",
                                    !isSidebarOpen && "lg:opacity-0"
                                )}>GAMES</h3>
                                <div className="space-y-2.5">
                                    {games.map((g) => (
                                        <button
                                            key={g.id}
                                            onClick={() => setActiveGame(g.id as GameID)}
                                            className={cn(
                                                "w-full flex items-center gap-3 p-2.5 sm:p-3 lg:p-4 rounded-xl lg:rounded-2xl transition-all group relative overflow-hidden border-2",
                                                activeGame === g.id
                                                    ? "bg-primary/20 text-white border-primary/40 shadow-2xl"
                                                    : "text-white/30 border-transparent hover:bg-white/5 hover:text-white/60"
                                            )}
                                        >
                                            <div className={cn(
                                                "w-8 h-8 lg:w-11 lg:h-11 rounded-lg lg:rounded-[1rem] flex items-center justify-center transition-all border-2 shrink-0",
                                                activeGame === g.id
                                                    ? "bg-primary text-white border-white/20 shadow-lg shadow-primary/40"
                                                    : "bg-white/5 border-white/5 group-hover:bg-white/10"
                                            )}>
                                                <g.icon className="w-4 h-4 lg:w-6 lg:h-6 shrink-0" />
                                            </div>
                                            <div className={cn(
                                                "text-left transition-all duration-300 min-w-0 hidden lg:block",
                                                !isSidebarOpen && "opacity-0 translate-x-4 pointer-events-none"
                                            )}>
                                                <span className="text-[10px] font-black uppercase tracking-widest block leading-none mb-1 text-white truncate">{g.name.replace('_', ' ')}</span>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-[8px] font-black text-primary uppercase">Hi-Score:</span>
                                                    <span className="text-[8px] font-mono text-white/60">{highScores[g.id] || 0}</span>
                                                </div>
                                            </div>
                                            {activeGame === g.id && (
                                                <motion.div layoutId="selection-bar" className="absolute right-0 w-1.5 h-10 bg-primary rounded-l-full shadow-[0_0_20px_rgba(59,130,246,1)]" />
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Stats Cards (Desktop) */}
                            {isSidebarOpen && (
                                <div className="hidden lg:block space-y-3">
                                    <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/5 space-y-3">
                                        <div className="flex items-center justify-between">
                                            <span className="text-[9px] font-black text-white/30 uppercase tracking-widest">ENGINE_STATUS</span>
                                            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <div className="flex justify-between items-center text-[10px] font-black uppercase">
                                                <span className="text-white/60">SIMULATION</span>
                                                <span className="text-primary">STABLE</span>
                                            </div>
                                            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                                                <motion.div initial={{ width: 0 }} animate={{ width: '94%' }} className="h-full bg-primary" />
                                            </div>
                                        </div>
                                    </div>
                                    <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/5 space-y-3">
                                        <div className="flex items-center justify-between">
                                            <span className="text-[9px] font-black text-white/30 uppercase tracking-widest">NETWORK</span>
                                            <Activity className="w-3.5 h-3.5 text-primary animate-pulse" />
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <div className="flex justify-between items-center text-[10px] font-black uppercase">
                                                <span className="text-white/60">LATENCY</span>
                                                <span className="text-emerald-500">1.2ms</span>
                                            </div>
                                            <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                                                <motion.div
                                                    animate={{ width: ["20%", "80%", "40%", "90%"] }}
                                                    transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
                                                    className="h-full bg-emerald-500"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* Log console - always bottom */}
                            <div className={cn(
                                "hidden lg:block mt-auto space-y-3 p-4 bg-black/60 rounded-2xl border border-white/10 transition-all",
                                !isSidebarOpen && "opacity-0"
                            )}>
                                <div className="flex items-center gap-2 mb-2">
                                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                                    <span className="text-[10px] font-black text-white/40 uppercase tracking-widest">SYSTEM_LOG</span>
                                </div>
                                <div className="space-y-1.5 h-[100px] overflow-hidden">
                                    {consoleLogs.map((log, i) => (
                                        <div key={i} className="text-[9px] font-mono whitespace-nowrap overflow-hidden text-ellipsis">
                                            <span className="text-primary/50 mr-2">&gt;</span>
                                            <span className="text-white/30 uppercase">{log}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Main Game Stage */}
                    <div className="flex-1 flex flex-col relative bg-[radial-gradient(circle_at_50%_40%,rgba(59,130,246,0.08),transparent_80%)] overflow-hidden">
                        {/* Stage Backdrop Effect */}
                        <div className="absolute inset-0 pointer-events-none opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] blend-overlay" />

                        {/* Tech Info HUD */}
                        <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-20 pointer-events-none opacity-40">
                            <div className="flex items-center gap-4">
                                <div className="flex flex-col gap-1">
                                    <span className="text-[8px] font-black text-white/40 uppercase tracking-[0.4em]">CURRENT_MODULE</span>
                                    <span className="text-xs font-black text-primary uppercase tracking-widest">{games.find(g => g.id === activeGame)?.tech}</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-4">
                                <div className="text-right flex flex-col gap-1">
                                    <span className="text-[8px] font-black text-white/40 uppercase tracking-[0.4em]">FRAME_RATE</span>
                                    <span className="text-xs font-black text-emerald-500 uppercase tracking-widest">60_FPS</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex-1 flex items-center justify-center p-4 sm:p-8 lg:p-12 xl:p-20">
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={activeGame}
                                    initial={{ opacity: 0, scale: 0.9, rotateX: 10, y: 20, filter: 'blur(10px)' }}
                                    animate={{ opacity: 1, scale: 1, rotateX: 0, y: 0, filter: 'blur(0px)' }}
                                    exit={{ opacity: 0, scale: 1.1, rotateX: -10, y: -20, filter: 'blur(20px)' }}
                                    transition={{ type: "spring", damping: 25, stiffness: 120 }}
                                    className="w-full h-full flex items-center justify-center relative select-none"
                                    style={{ perspective: '1000px' }}
                                >
                                    <div className="w-full h-full max-w-[1000px] max-h-[666px] relative p-1 lg:p-4 rounded-[2rem] bg-indigo-500/5 border-2 border-white/5 backdrop-blur-sm shadow-2xl overflow-hidden flex items-center justify-center">
                                        {/* Inner Simulation Glow */}
                                        <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />
                                        <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

                                        {activeGame === 'pong' && <PongGame onScoreUpdate={(s) => updateHighScore('pong', s)} />}
                                        {activeGame === 'invaders' && <SpaceInvaders onScoreUpdate={(s) => updateHighScore('invaders', s)} />}
                                        {activeGame === 'breaker' && <BlockBreaker onScoreUpdate={(s) => updateHighScore('breaker', s)} />}
                                    </div>
                                </motion.div>
                            </AnimatePresence>
                        </div>
                    </div>
                </div>

                {/* Status Bar */}
                <div className="px-6 md:px-10 py-4 bg-white/[0.04] border-t-2 border-white/10 flex items-center justify-between relative z-[70]">
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-3">
                            <Database className="w-3.5 h-3.5 text-primary" />
                            <span className="text-[9px] md:text-[10px] font-black text-white/30 uppercase tracking-[0.2em] italic">DATA_LINK: ASYNC_GLOBAL</span>
                        </div>
                        <div className="hidden sm:flex items-center gap-3">
                            <Cpu className="w-3.5 h-3.5 text-primary" />
                            <span className="text-[9px] md:text-[10px] font-black text-white/30 uppercase tracking-[0.2em] italic">KERNEL: NEURAL_CORE_v9</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-6">
                        <div className="flex items-center gap-2 group cursor-help transition-all hover:scale-105">
                            <div className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
                            <span className="text-[9px] md:text-[11px] text-primary/80 font-black uppercase tracking-[0.2em] italic">SIMULATION_ACTIVE</span>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}

interface GameProps {
    onScoreUpdate?: (score: number) => void;
}

/* --- SPACE INVADERS --- */
function SpaceInvaders({ onScoreUpdate }: GameProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [gameState, setGameState] = useState<'start' | 'playing' | 'gameover'>('start');
    const [score, setScore] = useState(0);
    const [combo, setCombo] = useState(0);
    const [level, setLevel] = useState(1);

    useEffect(() => {
        if (score > 0) onScoreUpdate?.(score);
    }, [score, onScoreUpdate]);

    const requestRef = useRef<number>(undefined);
    const keys = useRef<{ [key: string]: boolean }>({});
    const particlesRef = useRef<any[]>([]);
    const lastHitTime = useRef(0);
    const shake = useRef(0);

    const C = { WIDTH: 600, HEIGHT: 400 };

    const player = useRef({ x: 285, y: 360, dx: 7 });
    const bullets = useRef<any[]>([]);
    const enemies = useRef<any[]>([]);
    const enemyDirection = useRef(1);
    const enemySpeed = useRef(1.5);

    const spawnParticles = (x: number, y: number, color: string) => {
        for (let i = 0; i < 20; i++) {
            particlesRef.current.push({
                x, y,
                dx: (Math.random() - 0.5) * 12,
                dy: (Math.random() - 0.5) * 12,
                life: 1.0,
                color
            });
        }
    };

    const initEnemies = () => {
        const arr = [];
        const rows = Math.min(6, 3 + Math.floor(level / 2));
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < 8; c++) {
                arr.push({
                    x: c * (30 + 15) + 100,
                    y: r * (20 + 15) + 50,
                    alive: true,
                    type: r < 1 ? 'commander' : r < 3 ? 'striker' : 'grunt'
                });
            }
        }
        enemies.current = arr;
        enemySpeed.current = 1.5 + (level * 0.2);
        enemyDirection.current = 1;
    };

    const update = () => {
        if (gameState !== 'playing') return;

        // Player Move
        if (keys.current['ArrowLeft'] || keys.current['a']) player.current.x -= player.current.dx;
        if (keys.current['ArrowRight'] || keys.current['d']) player.current.x += player.current.dx;
        player.current.x = Math.max(0, Math.min(C.WIDTH - 30, player.current.x));

        // Bullets
        bullets.current = bullets.current.filter(b => b.y > 0);
        bullets.current.forEach(b => b.y -= 12);

        // Enemies
        let edge = false;
        enemies.current.forEach(e => {
            if (!e.alive) return;
            e.x += enemyDirection.current * enemySpeed.current;
            if (e.x > C.WIDTH - 30 || e.x < 0) edge = true;
            if (e.y + 20 > player.current.y) setGameState('gameover');
        });

        if (edge) {
            enemyDirection.current *= -1;
            enemies.current.forEach(e => e.y += 12);
            enemySpeed.current += 0.1;
        }

        // Collisions
        const now = Date.now();
        bullets.current.forEach(b => {
            enemies.current.forEach(e => {
                if (e.alive && !b.hit &&
                    b.x > e.x && b.x < e.x + 30 &&
                    b.y > e.y && b.y < e.y + 20) {

                    e.alive = false;
                    b.hit = true;

                    const timeSinceLastHit = now - lastHitTime.current;
                    let newCombo = combo;
                    if (timeSinceLastHit < 1000) {
                        newCombo += 1;
                    } else {
                        newCombo = 0;
                    }
                    setCombo(newCombo);
                    lastHitTime.current = now;

                    const basePoints = e.type === 'commander' ? 500 : e.type === 'striker' ? 200 : 100;
                    const bonus = Math.floor(basePoints * (newCombo * 0.2));
                    const totalPoints = basePoints + bonus;

                    setScore(s => s + totalPoints);

                    shake.current = 8;
                    spawnParticles(e.x + 15, e.y + 10, e.type === 'commander' ? '#ef4444' : '#3b82f6');
                }
            });
        });
        bullets.current = bullets.current.filter(b => !b.hit);

        // Combo Reset
        if (now - lastHitTime.current > 1500) setCombo(0);

        // Next Wave
        if (enemies.current.every(e => !e.alive)) {
            setLevel(l => l + 1);
            initEnemies();
        }

        // Particles
        particlesRef.current.forEach(p => { p.x += p.dx; p.y += p.dy; p.life -= 0.04; });
        particlesRef.current = particlesRef.current.filter(p => p.life > 0);

        // Shake Decay
        if (shake.current > 0) shake.current *= 0.9;
    };

    const draw = () => {
        const ctx = canvasRef.current?.getContext('2d');
        if (!ctx) return;

        const sx = (Math.random() - 0.5) * shake.current;
        const sy = (Math.random() - 0.5) * shake.current;
        ctx.setTransform(1, 0, 0, 1, sx, sy);

        ctx.fillStyle = '#050505';
        ctx.fillRect(-10, -10, C.WIDTH + 20, C.HEIGHT + 20);

        // Grid
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let i = 0; i < C.WIDTH; i += 40) { ctx.moveTo(i, 0); ctx.lineTo(i, C.HEIGHT); }
        for (let i = 0; i < C.HEIGHT; i += 40) { ctx.moveTo(0, i); ctx.lineTo(C.WIDTH, i); }
        ctx.stroke();

        // Player (More detail)
        ctx.fillStyle = '#3b82f6';
        ctx.shadowBlur = 20;
        ctx.shadowColor = '#3b82f6';
        ctx.fillRect(player.current.x, player.current.y, 30, 20);
        ctx.fillRect(player.current.x + 8, player.current.y - 10, 14, 10);
        ctx.fillStyle = '#60a5fa';
        ctx.fillRect(player.current.x + 12, player.current.y - 14, 6, 4);

        // Enemies
        enemies.current.forEach(e => {
            if (!e.alive) return;
            const float = Math.sin(Date.now() / 200 + e.x) * 3;
            ctx.fillStyle = e.type === 'commander' ? '#ef4444' : e.type === 'striker' ? '#f59e0b' : '#10b981';
            ctx.shadowColor = ctx.fillStyle as string;
            ctx.fillRect(e.x, e.y + float, 30, 20);
            ctx.fillStyle = '#000';
            ctx.fillRect(e.x + 6, e.y + 6 + float, 4, 4);
            ctx.fillRect(e.x + 20, e.y + 6 + float, 4, 4);
        });

        // Bullets
        ctx.fillStyle = '#fff';
        ctx.shadowColor = '#fff';
        bullets.current.forEach(b => ctx.fillRect(b.x, b.y, 4, 15));

        // Particles
        particlesRef.current.forEach(p => {
            ctx.globalAlpha = p.life;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, Math.random() * 3, 0, Math.PI * 2);
            ctx.fill();
        });

        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
    };

    const loop = () => {
        update();
        draw();
        requestRef.current = requestAnimationFrame(loop);
    };

    useEffect(() => {
        const handleDown = (e: KeyboardEvent) => {
            keys.current[e.key] = true;
            if (e.key === ' ' && gameState === 'playing') {
                bullets.current.push({ x: player.current.x + 13, y: player.current.y - 5, hit: false });
            }
        };
        const handleUp = (e: KeyboardEvent) => delete keys.current[e.key];
        window.addEventListener('keydown', handleDown);
        window.addEventListener('keyup', handleUp);
        requestRef.current = requestAnimationFrame(loop);
        return () => {
            window.removeEventListener('keydown', handleDown);
            window.removeEventListener('keyup', handleUp);
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
        };
    }, [gameState]);

    const start = () => {
        initEnemies();
        setScore(0);
        setGameState('playing');
        bullets.current = [];
    };

    const handleInput = (x: number) => {
        if (!canvasRef.current) return;
        const rect = canvasRef.current.getBoundingClientRect();
        const scaleX = C.WIDTH / rect.width;
        player.current.x = (x - rect.left) * scaleX - 15;
    };

    return (
        <div className="relative w-full h-full lg:max-w-5xl lg:aspect-[3/2] bg-black/90 rounded-2xl md:rounded-[2rem] border-2 border-white/5 overflow-hidden shadow-2xl flex flex-col group">
            <div className="absolute top-4 left-4 md:top-8 md:left-8 z-10 pointer-events-none">
                <span className="text-[10px] md:text-xs font-black uppercase text-primary tracking-[0.4em] mb-1 block">SCORE_UPLINK</span>
                <div className="text-3xl md:text-6xl font-black text-white drop-shadow-[0_0_20px_rgba(59,130,246,0.6)] font-mono tracking-tighter tabular-nums">{score}</div>
            </div>

            <canvas
                ref={canvasRef}
                width={600}
                height={400}
                className="w-full h-full object-contain cursor-crosshair"
                onMouseMove={(e) => gameState === 'playing' && handleInput(e.clientX)}
                onTouchMove={(e) => {
                    if (gameState === 'playing' && e.touches[0]) {
                        handleInput(e.touches[0].clientX);
                        e.preventDefault();
                    }
                }}
                onClick={() => {
                    if (gameState === 'playing') {
                        bullets.current.push({ x: player.current.x + 13, y: player.current.y - 5, hit: false });
                    }
                }}
            />

            <AnimatePresence>
                {gameState === 'start' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/85 backdrop-blur-md p-6">
                        <div className="relative mb-8">
                            <div className="absolute -inset-10 bg-primary/20 blur-3xl animate-pulse" />
                            <Target className="w-16 h-16 md:w-24 md:h-24 text-primary relative z-10" />
                        </div>
                        <h3 className="text-3xl md:text-5xl font-black text-white italic uppercase tracking-tighter mb-8 text-center drop-shadow-[0_0_20px_rgba(59,130,246,0.5)]">Grid Invaders</h3>
                        <Button onClick={start} className="bg-primary hover:bg-primary/90 text-white font-black px-10 py-6 md:px-16 md:py-8 rounded-2xl shadow-[0_0_40px_rgba(59,130,246,0.6)] text-sm md:text-lg border-2 border-white/20 transition-all hover:scale-105 active:scale-95 uppercase tracking-widest">INITIALIZE DEFENSE</Button>
                        <div className="mt-10 flex gap-4 opacity-50">
                            {['MOUSE_MOVE', 'TAP_FIRE', 'SPACE_BURST'].map(tip => (
                                <span key={tip} className="text-[8px] md:text-[10px] text-white font-black border border-white/20 px-2 py-1 rounded tracking-widest">{tip}</span>
                            ))}
                        </div>
                    </motion.div>
                )}
                {gameState === 'gameover' && (
                    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/90 backdrop-blur-xl p-6">
                        <AlertTriangle className="w-16 h-16 md:w-24 md:h-24 text-rose-500 mb-6 drop-shadow-[0_0_20px_rgba(244,63,94,0.5)]" />
                        <h3 className="text-3xl md:text-5xl font-black text-white italic uppercase tracking-tighter mb-4 text-center">System Breach</h3>
                        <div className="p-8 rounded-3xl bg-rose-500/10 border-2 border-rose-500/20 mb-10 text-center">
                            <p className="text-[10px] font-black text-rose-500 uppercase tracking-widest mb-2 italic">FINAL_SCORE_LOGGED</p>
                            <p className="text-4xl md:text-6xl font-black text-white tabular-nums drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">{score}</p>
                        </div>
                        <Button onClick={start} className="bg-white text-black hover:bg-neutral-200 font-black px-10 py-6 md:px-16 md:py-8 rounded-2xl text-sm md:text-lg uppercase tracking-widest transition-all hover:scale-105">REBOOT KERNEL</Button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

/* --- BLOCK BREAKER --- */
function BlockBreaker({ onScoreUpdate }: GameProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [gameState, setGameState] = useState<'start' | 'playing' | 'gameover'>('start');
    const [score, setScore] = useState(0);
    const [combo, setCombo] = useState(0);
    const [level, setLevel] = useState(1);

    useEffect(() => {
        if (score > 0) onScoreUpdate?.(score);
    }, [score, onScoreUpdate]);

    const requestRef = useRef<number>(undefined);
    const particlesRef = useRef<any[]>([]);
    const lastHitTime = useRef(0);
    const shake = useRef(0);

    const C = { WIDTH: 600, HEIGHT: 400 };
    const paddleX = useRef(250);
    const ball = useRef({ x: 300, y: 350, dx: 4, dy: -4 });
    const bricks = useRef<any[]>([]);

    const spawnParticles = (x: number, y: number, color: string) => {
        for (let i = 0; i < 15; i++) {
            particlesRef.current.push({
                x, y,
                dx: (Math.random() - 0.5) * 8,
                dy: (Math.random() - 0.5) * 8,
                life: 1.0,
                color
            });
        }
    };

    const initBricks = () => {
        const arr = [];
        const rows = Math.min(8, 3 + level);
        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < 8; c++) {
                arr.push({
                    x: c * (60 + 10) + 25,
                    y: r * (20 + 10) + 60,
                    alive: true,
                    color: r === 0 ? '#ef4444' : r < 3 ? '#3b82f6' : '#10b981'
                });
            }
        }
        bricks.current = arr;
    };

    const update = () => {
        if (gameState !== 'playing') return;

        // Ball Move
        ball.current.x += ball.current.dx;
        ball.current.y += ball.current.dy;

        // Walls
        if (ball.current.x < 0 || ball.current.x > C.WIDTH - 8) {
            ball.current.dx *= -1.02;
            shake.current = 4;
        }
        if (ball.current.y < 0) {
            ball.current.dy *= -1.02;
            shake.current = 4;
        }

        // Paddle
        if (ball.current.y > C.HEIGHT - 15 - 8) {
            if (ball.current.x > paddleX.current && ball.current.x < paddleX.current + 100) {
                ball.current.dy = -Math.abs(ball.current.dy) * 1.05;
                const deltaX = ball.current.x - (paddleX.current + 50);
                ball.current.dx = deltaX * 0.2;
                shake.current = 6;
                setCombo(0); // Reset combo on paddle hit
            } else if (ball.current.y > C.HEIGHT) {
                setGameState('gameover');
            }
        }

        // Bricks
        const now = Date.now();
        bricks.current.forEach(b => {
            if (b.alive &&
                ball.current.x > b.x && ball.current.x < b.x + 60 &&
                ball.current.y > b.y && ball.current.y < b.y + 20) {

                b.alive = false;
                ball.current.dy *= -1;

                const timeSinceLastHit = now - lastHitTime.current;
                let newCombo = combo;
                if (timeSinceLastHit < 1200) {
                    newCombo += 1;
                } else {
                    newCombo = 1;
                }
                setCombo(newCombo);
                lastHitTime.current = now;

                const basePoints = 100;
                const totalPoints = basePoints * newCombo;

                setScore(s => s + totalPoints);

                shake.current = 5;
                spawnParticles(b.x + 30, b.y + 10, b.color);
            }
        });

        if (bricks.current.every(b => !b.alive)) {
            setLevel(l => l + 1);
            initBricks();
            ball.current = { x: 300, y: 350, dx: 4 + level, dy: -(4 + level) };
        }

        // Particles
        particlesRef.current.forEach(p => { p.x += p.dx; p.y += p.dy; p.life -= 0.05; });
        particlesRef.current = particlesRef.current.filter(p => p.life > 0);

        // Shake Decay
        if (shake.current > 0) shake.current *= 0.9;
    };

    const draw = () => {
        const ctx = canvasRef.current?.getContext('2d');
        if (!ctx) return;

        const sx = (Math.random() - 0.5) * shake.current;
        const sy = (Math.random() - 0.5) * shake.current;
        ctx.setTransform(1, 0, 0, 1, sx, sy);

        ctx.fillStyle = '#050505';
        ctx.fillRect(-10, -10, C.WIDTH + 20, C.HEIGHT + 20);

        // Grid
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let i = 0; i < C.WIDTH; i += 40) { ctx.moveTo(i, 0); ctx.lineTo(i, C.HEIGHT); }
        for (let i = 0; i < C.HEIGHT; i += 40) { ctx.moveTo(0, i); ctx.lineTo(C.WIDTH, i); }
        ctx.stroke();

        // Paddle
        const gradient = ctx.createLinearGradient(paddleX.current, 0, paddleX.current + 100, 0);
        gradient.addColorStop(0, '#3b82f6');
        gradient.addColorStop(1, '#60a5fa');
        ctx.fillStyle = gradient;
        ctx.shadowBlur = 20;
        ctx.shadowColor = '#3b82f6';
        ctx.fillRect(paddleX.current, C.HEIGHT - 20, 100, 15);

        // Ball
        ctx.fillStyle = '#fff';
        ctx.shadowColor = '#fff';
        ctx.beginPath();
        ctx.arc(ball.current.x, ball.current.y, 7, 0, Math.PI * 2);
        ctx.fill();

        // Bricks
        bricks.current.forEach(b => {
            if (!b.alive) return;
            ctx.fillStyle = b.color;
            ctx.shadowColor = b.color;
            ctx.fillRect(b.x, b.y, 60, 20);
            ctx.strokeStyle = 'rgba(255,255,255,0.1)';
            ctx.strokeRect(b.x, b.y, 60, 20);
        });

        // Particles
        particlesRef.current.forEach(p => {
            ctx.globalAlpha = p.life;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
            ctx.fill();
        });
        ctx.globalAlpha = 1;
        ctx.shadowBlur = 0;
        ctx.setTransform(1, 0, 0, 1, 0, 0);
    };

    const loop = () => {
        update();
        draw();
        requestRef.current = requestAnimationFrame(loop);
    };

    useEffect(() => {
        const handleMouse = (e: MouseEvent) => {
            if (canvasRef.current) {
                const rect = canvasRef.current.getBoundingClientRect();
                const scaleX = C.WIDTH / rect.width;
                paddleX.current = (e.clientX - rect.left) * scaleX - 50;
                paddleX.current = Math.max(0, Math.min(C.WIDTH - 100, paddleX.current));
            }
        };
        window.addEventListener('mousemove', handleMouse);
        requestRef.current = requestAnimationFrame(loop);
        return () => {
            window.removeEventListener('mousemove', handleMouse);
            if (requestRef.current) cancelAnimationFrame(requestRef.current);
        };
    }, [gameState]);

    const start = () => {
        initBricks();
        ball.current = { x: 300, y: 350, dx: 4, dy: -4 };
        setScore(0);
        setGameState('playing');
    };

    const handleInput = (x: number) => {
        if (!canvasRef.current) return;
        const rect = canvasRef.current.getBoundingClientRect();
        const scaleX = C.WIDTH / rect.width;
        paddleX.current = (x - rect.left) * scaleX - 50;
        paddleX.current = Math.max(0, Math.min(C.WIDTH - 100, paddleX.current));
    };

    return (
        <div className="relative w-full h-full lg:max-w-5xl lg:aspect-[3/2] bg-black/90 rounded-2xl md:rounded-[2rem] border-2 border-white/5 overflow-hidden shadow-2xl flex flex-col group">
            <div className="absolute top-4 left-4 md:top-8 md:left-8 z-10 pointer-events-none text-left">
                <span className="text-[10px] md:text-xs font-black uppercase text-primary tracking-[0.4em] mb-1 block">SCORE_STREAM</span>
                <div className="text-3xl md:text-6xl font-black text-white drop-shadow-[0_0_20px_rgba(59,130,246,0.6)] font-mono tracking-tighter tabular-nums">{score}</div>
            </div>

            <canvas
                ref={canvasRef}
                width={600}
                height={400}
                className="w-full h-full object-contain cursor-none"
                onMouseMove={(e) => gameState === 'playing' && handleInput(e.clientX)}
                onTouchMove={(e) => {
                    if (gameState === 'playing' && e.touches[0]) {
                        handleInput(e.touches[0].clientX);
                        e.preventDefault();
                    }
                }}
            />

            <AnimatePresence>
                {gameState === 'start' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/85 backdrop-blur-md p-6">
                        <div className="relative mb-8">
                            <div className="absolute -inset-10 bg-primary/20 blur-3xl animate-bounce" />
                            <Layout className="w-16 h-16 md:w-24 md:h-24 text-primary relative z-10" />
                        </div>
                        <h3 className="text-3xl md:text-5xl font-black text-white italic uppercase tracking-tighter mb-8 text-center drop-shadow-[0_0_20px_rgba(59,130,246,0.5)]">Block Sabotage</h3>
                        <Button onClick={start} className="bg-primary hover:bg-primary/90 text-white font-black px-10 py-6 md:px-16 md:py-8 rounded-2xl shadow-[0_0_40px_rgba(59,130,246,0.6)] text-sm md:text-lg border-2 border-white/20 transition-all hover:scale-105 active:scale-95 uppercase tracking-widest">BOOT GAME_CORE</Button>
                        <p className="mt-10 text-[9px] md:text-xs text-white/40 font-black tracking-[0.3em] uppercase italic bg-white/5 px-4 py-2 rounded-lg border border-white/10">SLIDE TO CONTROL PADDLE</p>
                    </motion.div>
                )}

                {gameState === 'gameover' && (
                    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-black/95 backdrop-blur-2xl p-6">
                        <div className="relative mb-6">
                            <div className="absolute inset-0 bg-primary/20 blur-2xl animate-pulse" />
                            <Zap className="w-16 h-16 md:w-24 md:h-24 text-primary relative z-10" />
                        </div>
                        <h3 className="text-3xl md:text-5xl font-black text-white italic uppercase tracking-tighter mb-4 text-center">Drive Failure</h3>
                        <div className="p-8 rounded-3xl bg-primary/10 border-2 border-primary/20 mb-10 text-center">
                            <p className="text-[10px] font-black text-primary/60 uppercase tracking-widest mb-2 italic">CALCULATED_SCORE</p>
                            <p className="text-4xl md:text-6xl font-black text-white tabular-nums drop-shadow-[0_0_15px_rgba(59,130,246,0.3)]">{score}</p>
                        </div>
                        <Button onClick={start} className="bg-white text-black hover:bg-neutral-200 font-black px-10 py-6 md:px-16 md:py-8 rounded-2xl text-sm md:text-lg uppercase tracking-widest transition-all hover:scale-105">RELOAD SECTOR</Button>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
