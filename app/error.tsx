'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, RefreshCcw, Home, ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log the error to an analytics service or console
        console.error('CRITICAL_SITE_FAILURE:', error);
    }, [error]);

    return (
        <div className="min-h-screen bg-black flex items-center justify-center p-4 font-mono relative overflow-hidden">
            {/* Ambient Background Effects */}
            <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-[50%] h-[50%] bg-rose-500/10 blur-[120px] rounded-full animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-[50%] h-[50%] bg-primary/10 blur-[120px] rounded-full" />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 blend-overlay" />
            </div>

            <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                className="max-w-2xl w-full bg-white/[0.03] backdrop-blur-2xl border-2 border-rose-500/20 rounded-[2.5rem] p-8 md:p-12 shadow-2xl relative z-10"
            >
                <div className="flex flex-col items-center text-center space-y-8">
                    {/* Error Icon Module */}
                    <div className="relative group">
                        <div className="absolute -inset-8 bg-rose-500/20 rounded-full blur-3xl group-hover:bg-rose-500/40 transition-all duration-1000 animate-pulse" />
                        <div className="w-20 h-20 md:w-24 md:h-24 rounded-3xl bg-rose-500 flex items-center justify-center shadow-2xl relative z-10 border-4 border-white/20">
                            <ShieldAlert className="w-10 h-10 md:w-12 md:h-12 text-white" />
                        </div>
                    </div>

                    <div className="space-y-4">
                        <div className="flex items-center justify-center gap-2 mb-2">
                            <span className="px-3 py-1 rounded-full bg-rose-500/20 border border-rose-500/30 text-[10px] font-black text-rose-500 uppercase tracking-widest">ERROR_CODE_500</span>
                            <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-black text-white/40 uppercase tracking-widest italic truncate max-w-[200px]">
                                {error.digest || 'RUNTIME_FAULT'}
                            </span>
                        </div>
                        <h1 className="text-4xl md:text-6xl font-black text-white italic uppercase tracking-tighter leading-none">
                            SYSTEM <span className="text-rose-500 italic">BREACH</span>
                        </h1>
                        <p className="text-sm md:text-base text-white/40 font-bold italic leading-relaxed max-w-md mx-auto">
                            A critical runtime exception has interrupted the neural link. The kernel has been stabilized, but a manual reboot is required.
                        </p>
                    </div>

                    {/* Action Matrix */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full pt-4">
                        <Button
                            onClick={() => reset()}
                            className="h-16 bg-rose-500 hover:bg-rose-600 text-white font-black uppercase tracking-widest rounded-2xl border-2 border-white/20 shadow-lg shadow-rose-500/20 transition-all hover:scale-[1.02] active:scale-[0.98] group"
                        >
                            <RefreshCcw className="w-5 h-5 mr-3 group-hover:rotate-180 transition-transform duration-500" />
                            REBOOT_KERNEL
                        </Button>
                        <Button
                            variant="outline"
                            onClick={() => window.location.href = '/'}
                            className="h-16 bg-white/5 hover:bg-white/10 text-white border-2 border-white/10 font-black uppercase tracking-widest rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98]"
                        >
                            <Home className="w-5 h-5 mr-3" />
                            RETURN_TO_BASE
                        </Button>
                    </div>

                    {/* Data Dump (Subtle) */}
                    <div className="w-full pt-8 border-t border-white/5">
                        <div className="flex items-center gap-2 mb-3">
                            <AlertTriangle className="w-3.5 h-3.5 text-rose-500/50" />
                            <span className="text-[9px] font-black text-white/20 uppercase tracking-widest">DIAGNOSTIC_TRACE</span>
                        </div>
                        <div className="bg-black/40 rounded-xl p-4 border border-white/5 text-left overflow-auto max-h-[120px]">
                            <code className="text-[10px] text-rose-500/60 break-all font-mono leading-relaxed">
                                {error.message || 'Unknown exception in the AI neural core. Synchronization lost.'}
                            </code>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* Tactical Footer Overlay */}
            <div className="absolute bottom-8 left-8 right-8 flex justify-between items-center opacity-20 pointer-events-none hidden md:flex">
                <span className="text-[10px] font-black text-white uppercase tracking-[0.4em]">SITUATION_ROOM_v4.4</span>
                <span className="text-[10px] font-black text-white uppercase tracking-[0.4em]">STABILITY_STATUS: COMPROMISED</span>
            </div>
        </div>
    );
}
