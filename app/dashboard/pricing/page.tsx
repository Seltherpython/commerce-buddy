'use client';

import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, Info, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { AnimatedGridBackground, ShinyText, SpotlightCard, GradientText, PulseBadge } from '@/components/react-bits';

export default function PricingPage() {
    return (
        <div className="min-h-screen relative overflow-hidden flex flex-col items-center justify-center p-4 bg-background text-foreground">
            <AnimatedGridBackground />

            <div className="relative z-10 max-w-6xl mx-auto w-full space-y-12 py-20">

                <div className="text-center space-y-4">
                    <PulseBadge pulseColor="bg-purple-500">
                        <span className="text-purple-600 dark:text-purple-400 font-bold tracking-widest uppercase text-[10px]">Early Access Pricing</span>
                    </PulseBadge>
                    <h1 className="text-4xl md:text-6xl font-black tracking-tighter text-foreground">
                        Invest in your <GradientText>Growth Engine</GradientText>
                    </h1>
                    <p className="text-muted-foreground text-lg max-w-xl mx-auto">
                        Simple, transparent pricing. No credit card required for the free tier.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Free Tier */}
                    <SpotlightCard className="p-8 flex flex-col hover-lift border-border bg-card/50 backdrop-blur-xl shadow-xl" spotlightColor="rgba(139, 92, 246, 0.05)">
                        <div className="mb-8">
                            <h3 className="text-lg font-bold text-muted-foreground uppercase tracking-wider">Starter Scout</h3>
                            <div className="flex items-baseline gap-1 mt-4">
                                <span className="text-5xl font-bold tracking-tighter text-foreground">$0</span>
                                <span className="text-sm font-medium text-muted-foreground/50">/ month</span>
                            </div>
                            <p className="text-sm text-muted-foreground mt-4 font-medium">Perfect for hobbyists exploring new markets.</p>
                        </div>

                        <div className="space-y-4 mb-8 flex-1">
                            {['5 Searches / Day', 'Basic Market Intel', 'Community Support'].map((feat, i) => (
                                <div key={i} className="flex items-center gap-3 text-sm font-medium text-foreground/70">
                                    <Check className="w-4 h-4 text-emerald-500" />
                                    {feat}
                                </div>
                            ))}
                        </div>

                        <Button variant="outline" className="w-full rounded-xl font-bold h-12 transition-all">
                            Get Started
                        </Button>
                    </SpotlightCard>

                    {/* Pro Tier (Highlighted) */}
                    <SpotlightCard className="p-8 flex flex-col scale-105 z-10 border-purple-500/50 bg-card/80 backdrop-blur-2xl shadow-2xl relative overflow-hidden ring-1 ring-purple-500/20" spotlightColor="rgba(139, 92, 246, 0.2)">
                        <div className="absolute top-0 right-0 bg-gradient-to-l from-purple-500 to-pink-500 text-white text-[10px] font-black px-4 py-1.5 rounded-bl-xl uppercase tracking-widest">
                            Most Popular
                        </div>

                        <div className="mb-8">
                            <h3 className="text-lg font-bold text-purple-600 dark:text-purple-400 uppercase tracking-wider">Growth Engine</h3>
                            <div className="flex items-baseline gap-1 mt-4">
                                <span className="text-5xl font-bold tracking-tighter text-foreground">$29</span>
                                <span className="text-sm font-medium text-muted-foreground/50">/ month</span>
                            </div>
                            <p className="text-sm text-muted-foreground mt-4 font-medium">For serious entrepreneurs scaling their empire.</p>
                        </div>

                        <div className="space-y-4 mb-8 flex-1">
                            {['Unlimited AI Lookups', 'Deep Market Analysis', 'Brand & Ad Architect', 'Priority Support'].map((feat, i) => (
                                <div key={i} className="flex items-center gap-3 text-sm font-bold text-foreground">
                                    <Check className="w-4 h-4 text-purple-500" />
                                    {feat}
                                </div>
                            ))}
                        </div>

                        <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold h-14 rounded-xl shadow-xl shadow-purple-500/20 border-none transition-all">
                            Upgrade Now
                        </Button>
                    </SpotlightCard>

                    {/* Enterprise Tier */}
                    <SpotlightCard className="p-8 flex flex-col hover-lift border-border bg-card/50 backdrop-blur-xl shadow-xl" spotlightColor="rgba(139, 92, 246, 0.05)">
                        <div className="mb-8">
                            <h3 className="text-lg font-bold text-muted-foreground uppercase tracking-wider">Agency</h3>
                            <div className="flex items-baseline gap-1 mt-4">
                                <span className="text-5xl font-bold tracking-tighter text-foreground">$99</span>
                                <span className="text-sm font-medium text-muted-foreground/50">/ month</span>
                            </div>
                            <p className="text-sm text-muted-foreground mt-4 font-medium">Full access for teams and high-volume data.</p>
                        </div>

                        <div className="space-y-4 mb-8 flex-1">
                            {['API Access', 'White-label Reports', 'Dedicated Success Manager', 'SSO Integration'].map((feat, i) => (
                                <div key={i} className="flex items-center gap-3 text-sm font-medium text-foreground/70">
                                    <Check className="w-4 h-4 text-emerald-500" />
                                    {feat}
                                </div>
                            ))}
                        </div>

                        <Button variant="outline" className="w-full rounded-xl font-bold h-12 transition-all">
                            Contact Sales
                        </Button>
                    </SpotlightCard>
                </div>

                <div className="text-center pt-8">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20 dark:bg-amber-50 dark:border-amber-200 text-amber-600 dark:text-amber-700 text-xs font-bold">
                        <Info className="w-4 h-4" />
                        <span>Commerce Pro Plans Coming Soon. Current functionality is Free during Beta.</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
