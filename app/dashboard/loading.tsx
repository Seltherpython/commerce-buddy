'use client';

import React from 'react';

export default function Loading() {
    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6">
            <div className="relative w-20 h-20">
                <div className="absolute inset-0 border-4 border-primary/20 rounded-full" />
                <div className="absolute inset-0 border-4 border-primary border-t-transparent rounded-full animate-spin" />
                <div className="absolute inset-4 border-2 border-indigo-500/20 rounded-full" />
                <div className="absolute inset-4 border-2 border-indigo-500 border-b-transparent rounded-full animate-spin-reverse" />
            </div>
            <div className="flex flex-col items-center space-y-2">
                <h2 className="text-sm font-black text-white uppercase tracking-[0.4em] animate-pulse">Syncing Intelligence</h2>
                <div className="flex gap-1.5">
                    {[0, 1, 2].map((i) => (
                        <div
                            key={i}
                            className="w-1.5 h-1.5 rounded-full bg-primary/40 animate-bounce"
                            style={{ animationDelay: `${i * 0.15}s` }}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
}
