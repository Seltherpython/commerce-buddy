'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Gamepad2, Trophy, RefreshCw, X, Zap } from 'lucide-react';

export function PongGame({ onExit, onScoreUpdate }: { onExit?: () => void; onScoreUpdate?: (score: number) => void }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [score, setScore] = useState({ player: 0, ai: 0 });
    const [gameState, setGameState] = useState<'start' | 'playing' | 'gameover'>('start');

    useEffect(() => {
        if (score.player > 0) onScoreUpdate?.(score.player);
    }, [score.player, onScoreUpdate]);

    // Game State Refs (for performance)
    const ballRef = useRef({ x: 300, y: 200, dx: 5, dy: 5, speed: 5 });
    const paddlesRef = useRef({ playerY: 160, aiY: 160, aiTargetY: 160 });
    const particlesRef = useRef<any[]>([]);
    const shakeRef = useRef(0);
    const requestRef = useRef<number>(undefined);

    // Constants
    const C = {
        WIDTH: 600,
        HEIGHT: 400,
        PADDLE_H: 80, // Player paddle (larger)
        AI_PADDLE_H: 50, // AI paddle (smaller)
        PADDLE_W: 10,
        BALL_R: 6,
        WIN_SCORE: 10,
        AI_SPEED: 0.05, // Slower AI reaction (was 0.08)
        PARTICLE_COUNT: 20
    };

    const spawnParticles = (x: number, y: number, color: string) => {
        for (let i = 0; i < C.PARTICLE_COUNT; i++) {
            particlesRef.current.push({
                x, y,
                dx: (Math.random() - 0.5) * 10,
                dy: (Math.random() - 0.5) * 10,
                life: 1.0,
                color
            });
        }
    };

    const predictBallY = (ball: any) => {
        // Simple prediction: simulate where ball will be when it reaches AI x-pos
        if (ball.dx < 0) return C.HEIGHT / 2; // Return center if moving away

        let simX = ball.x;
        let simY = ball.y;
        let simDy = ball.dy;
        const targetX = C.WIDTH - C.PADDLE_W - C.BALL_R;

        while (simX < targetX) {
            simX += ball.dx;
            simY += simDy;
            if (simY < 0 || simY > C.HEIGHT) simDy *= -1;
        }
        return simY;
    };

    const resetBall = (winner: 'player' | 'ai') => {
        ballRef.current = {
            x: C.WIDTH / 2,
            y: C.HEIGHT / 2,
            dx: (winner === 'player' ? 5 : -5), // Serve to loser
            dy: (Math.random() * 6 - 3),
            speed: 5
        };
        shakeRef.current = 10;
    };

    const update = useCallback(() => {
        if (gameState !== 'playing') return;

        const ball = ballRef.current;
        const pads = paddlesRef.current;

        // --- BALL PHYSICS ---
        ball.x += ball.dx;
        ball.y += ball.dy;

        // Wall Bounce
        if (ball.y < 0 || ball.y > C.HEIGHT) {
            ball.dy *= -1;
            shakeRef.current = 2;
        }

        // --- PADDLE AI (PREDICTIVE) ---
        // Only update prediction occasionally or when moving towards AI
        if (ball.dx > 0) {
            pads.aiTargetY = predictBallY(ball) - C.AI_PADDLE_H / 2;
            // Add more human-like errors (increased from 0.02 to 0.15)
            if (Math.random() < 0.15) pads.aiTargetY += (Math.random() - 0.5) * 80;
        } else {
            pads.aiTargetY = C.HEIGHT / 2 - C.AI_PADDLE_H / 2; // Return to center
        }

        // Smooth AI Movement
        pads.aiY += (pads.aiTargetY - pads.aiY) * C.AI_SPEED;
        pads.aiY = Math.max(0, Math.min(C.HEIGHT - C.AI_PADDLE_H, pads.aiY));
        pads.playerY = Math.max(0, Math.min(C.HEIGHT - C.PADDLE_H, pads.playerY));

        // --- COLLISIONS ---
        // Player
        if (
            ball.x < C.PADDLE_W + C.BALL_R &&
            ball.y > pads.playerY &&
            ball.y < pads.playerY + C.PADDLE_H
        ) {
            ball.dx = Math.abs(ball.dx) + 0.5; // Speed up
            ball.dy = (ball.y - (pads.playerY + C.PADDLE_H / 2)) * 0.3; // English spin
            ball.x = C.PADDLE_W + C.BALL_R + 2;
            spawnParticles(ball.x, ball.y, '#3b82f6');
            shakeRef.current = 5;
        }

        // AI
        if (
            ball.x > C.WIDTH - C.PADDLE_W - C.BALL_R &&
            ball.y > pads.aiY &&
            ball.y < pads.aiY + C.AI_PADDLE_H
        ) {
            ball.dx = -(Math.abs(ball.dx) + 0.3); // Slower speed increase (was 0.5)
            ball.dy = (ball.y - (pads.aiY + C.AI_PADDLE_H / 2)) * 0.3;
            ball.x = C.WIDTH - C.PADDLE_W - C.BALL_R - 2;
            spawnParticles(ball.x, ball.y, '#ef4444');
            shakeRef.current = 5;
        }

        // --- SCORING ---
        if (ball.x < 0) {
            setScore(s => ({ ...s, ai: s.ai + 1 }));
            resetBall('ai');
        }
        if (ball.x > C.WIDTH) {
            setScore(s => ({ ...s, player: s.player + 1 }));
            resetBall('player');
        }

        if (score.ai >= C.WIN_SCORE || score.player >= C.WIN_SCORE) {
            setGameState('gameover');
        }

        // --- PARTICLES ---
        particlesRef.current.forEach(p => {
            p.x += p.dx;
            p.y += p.dy;
            p.life -= 0.05;
        });
        particlesRef.current = particlesRef.current.filter(p => p.life > 0);

        // --- SHAKE DECAY ---
        if (shakeRef.current > 0) shakeRef.current *= 0.9;
        if (shakeRef.current < 0.5) shakeRef.current = 0;

    }, [gameState, score]);

    const draw = useCallback(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Apply Shake
        const dx = (Math.random() - 0.5) * shakeRef.current;
        const dy = (Math.random() - 0.5) * shakeRef.current;

        ctx.setTransform(1, 0, 0, 1, dx, dy);
        ctx.fillStyle = '#050505'; // Darker BG
        ctx.fillRect(-10, -10, C.WIDTH + 20, C.HEIGHT + 20); // Clear with shake buffer

        // Grid (Retro)
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let i = 0; i < C.WIDTH; i += 40) { ctx.moveTo(i, 0); ctx.lineTo(i, C.HEIGHT); }
        for (let i = 0; i < C.HEIGHT; i += 40) { ctx.moveTo(0, i); ctx.lineTo(C.WIDTH, i); }
        ctx.stroke();

        // Midline
        ctx.strokeStyle = '#334155';
        ctx.setLineDash([10, 10]);
        ctx.beginPath();
        ctx.moveTo(C.WIDTH / 2, 0);
        ctx.lineTo(C.WIDTH / 2, C.HEIGHT);
        ctx.stroke();
        ctx.setLineDash([]);

        // Paddles (Glow)
        const pads = paddlesRef.current;

        // Player
        ctx.shadowColor = '#3b82f6';
        ctx.shadowBlur = 20;
        ctx.fillStyle = '#3b82f6';
        ctx.fillRect(0, pads.playerY, C.PADDLE_W, C.PADDLE_H);

        // AI
        ctx.shadowColor = '#ef4444';
        ctx.shadowBlur = 20;
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(C.WIDTH - C.PADDLE_W, pads.aiY, C.PADDLE_W, C.AI_PADDLE_H);

        // Ball (Trail + Glow)
        const b = ballRef.current;
        ctx.shadowColor = '#ffffff';
        ctx.shadowBlur = 15;
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(b.x, b.y, C.BALL_R, 0, Math.PI * 2);
        ctx.fill();

        // Particles
        particlesRef.current.forEach(p => {
            ctx.globalAlpha = p.life;
            ctx.fillStyle = p.color;
            ctx.shadowColor = p.color;
            ctx.shadowBlur = 10;
            ctx.beginPath();
            ctx.arc(p.x, p.y, Math.random() * 3, 0, Math.PI * 2);
            ctx.fill();
        });
        ctx.globalAlpha = 1;

        // Reset Transform
        ctx.setTransform(1, 0, 0, 1, 0, 0);

    }, []);

    // Game Loop
    useEffect(() => {
        const loop = () => {
            update();
            draw();
            requestRef.current = requestAnimationFrame(loop);
        };
        requestRef.current = requestAnimationFrame(loop);
        return () => { if (requestRef.current) cancelAnimationFrame(requestRef.current); }
    }, [update, draw]);

    // Input Handling
    useEffect(() => {
        const handleInput = (clientX: number, clientY: number) => {
            if (!canvasRef.current) return;
            const r = canvasRef.current.getBoundingClientRect();
            const sY = C.HEIGHT / r.height;
            let targetY = (clientY - r.top) * sY - C.PADDLE_H / 2;
            paddlesRef.current.playerY = targetY;
        };

        const handleMM = (e: MouseEvent) => handleInput(e.clientX, e.clientY);
        const handleTM = (e: TouchEvent) => {
            if (e.touches[0]) {
                handleInput(e.touches[0].clientX, e.touches[0].clientY);
                e.preventDefault();
            }
        };

        window.addEventListener('mousemove', handleMM);
        window.addEventListener('touchmove', handleTM, { passive: false });
        window.addEventListener('touchstart', handleTM, { passive: false });
        return () => {
            window.removeEventListener('mousemove', handleMM);
            window.removeEventListener('touchmove', handleTM);
            window.removeEventListener('touchstart', handleTM);
        };
    }, []);

    const startGame = () => {
        setScore({ player: 0, ai: 0 });
        setGameState('playing');
        ballRef.current = { x: 300, y: 200, dx: 5, dy: 5, speed: 5 };
    };

    return (
        <div className="relative w-full max-w-5xl aspect-[3/2] bg-black/90 rounded-[2rem] border border-white/10 overflow-hidden shadow-2xl flex flex-col group">
            {/* Header / HUD */}
            <div className="absolute top-0 w-full p-4 md:p-6 flex justify-between items-start z-10 pointer-events-none">
                <div className="flex flex-col items-center">
                    <span className="text-[8px] md:text-[10px] font-black uppercase text-primary tracking-[0.3em]">OPERATOR</span>
                    <span className="text-4xl md:text-6xl font-black text-white/90 drop-shadow-[0_0_15px_rgba(59,130,246,0.6)] font-mono">{score.player}</span>
                </div>
                <div className="flex flex-col items-center">
                    <span className="text-[8px] md:text-[10px] font-black uppercase text-red-500 tracking-[0.3em]">NEURAL_NET</span>
                    <span className="text-4xl md:text-6xl font-black text-white/90 drop-shadow-[0_0_15px_rgba(239,68,68,0.6)] font-mono">{score.ai}</span>
                </div>
            </div>

            {/* Canvas */}
            <canvas ref={canvasRef} width={600} height={400} className="w-full h-full cursor-none object-contain" />

            {/* Scanlines Overlay */}
            <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] z-[5] bg-[length:100%_2px,3px_100%] opacity-20" />

            {/* UI Layer */}
            <AnimatePresence>
                {gameState === 'start' && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm"
                    >
                        <Zap className="w-20 h-20 text-primary mb-6 animate-pulse" />
                        <h3 className="text-4xl md:text-5xl font-black text-white italic uppercase tracking-tighter mb-8 drop-shadow-lg">
                            NEURAL <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-emerald-400">PONG</span>
                        </h3>
                        <button onClick={startGame} className="px-8 py-3 md:px-10 md:py-4 bg-white text-black font-black uppercase tracking-[0.2em] rounded-full hover:scale-105 hover:bg-primary hover:text-white transition-all shadow-[0_0_40px_rgba(255,255,255,0.3)] text-xs md:text-base">
                            INITIALIZE SEQUENCE
                        </button>
                        <p className="mt-6 md:mt-8 text-[9px] md:text-xs text-white/30 font-bold tracking-widest uppercase text-center px-4">
                            Slide to Control Paddle • First to {C.WIN_SCORE} Wins
                        </p>
                    </motion.div>
                )}

                {gameState === 'gameover' && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-black/90 backdrop-blur-md"
                    >
                        <Trophy className={cn("w-24 h-24 mb-6", score.player >= C.WIN_SCORE ? "text-yellow-400" : "text-red-500")} />
                        <h3 className="text-5xl font-black text-white italic uppercase tracking-tighter mb-4">
                            {score.player >= C.WIN_SCORE ? 'VICTORY SECURED' : 'CRITICAL FAILURE'}
                        </h3>
                        <div className="flex gap-8 mb-10 text-xl font-bold font-mono text-white/60">
                            <span>OP: {score.player}</span>
                            <span>NET: {score.ai}</span>
                        </div>
                        <button onClick={startGame} className="px-10 py-4 bg-primary text-white font-black uppercase tracking-[0.2em] rounded-full hover:scale-105 transition-all shadow-lg shadow-primary/40">
                            REBOOT SYSTEM
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Exit Button */}
            {onExit && (
                <button onClick={onExit} className="absolute top-6 right-6 p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 z-30 transition-all group">
                    <X className="w-5 h-5 text-white/50 group-hover:text-white" />
                </button>
            )}
        </div>
    );
}

