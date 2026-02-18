'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

// Force dynamic rendering to prevent build-time errors with environment variables
export const dynamic = 'force-dynamic';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    User,
    Mail,
    Shield,
    Bell,
    CreditCard,
    ExternalLink,
    ChevronRight,
    Crown,
    Lock,
    Zap
} from 'lucide-react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';
import { AnimatedGridBackground, SpotlightCard, GradientText, DecryptedText } from '@/components/react-bits';
import { supabase } from '@/lib/supabase';
import { useEffect, useState } from 'react';
import { User as SupabaseUser } from '@supabase/supabase-js';
import { useRouter } from 'next/navigation';

export default function AccountPage() {
    const [user, setUser] = useState<SupabaseUser | null>(null);
    const [isChecking, setIsChecking] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const checkUser = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (!session) {
                router.push('/login');
            } else {
                setUser(session.user);
                setIsChecking(false);
            }
        };
        checkUser();
    }, [router]);

    const userInitial = user?.email?.[0].toUpperCase() || 'U';
    const userName = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'User';

    if (isChecking) return null;

    return (
        <div className="relative max-w-5xl mx-auto space-y-10 py-10 text-foreground">
            <AnimatedGridBackground />

            {/* Profile Header */}
            <div className="relative p-8 md:p-12 rounded-[2.5rem] bg-card/80 backdrop-blur-2xl overflow-hidden border border-border flex flex-col md:flex-row items-center gap-10">
                <div className="absolute top-0 right-0 p-12 opacity-5 pointer-events-none">
                    <User className="w-64 h-64 text-foreground" />
                </div>

                <div className="relative z-10 w-32 h-32 rounded-[2rem] bg-gradient-to-br from-purple-500 via-pink-500 to-orange-400 flex items-center justify-center text-white text-4xl font-black shadow-2xl">
                    {userInitial}
                </div>

                <div className="relative z-10 flex-1 text-center md:text-left space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/20 border border-primary/30 text-[10px] font-bold text-primary uppercase tracking-widest">
                        <Crown className="w-3 h-3" /> Elite Operator Account
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-foreground tracking-tight">
                        <DecryptedText text={userName} />
                    </h1>
                    <p className="text-muted-foreground font-medium">{user?.email || 'Loading account...'}</p>
                    <div className="flex flex-wrap justify-center md:justify-start gap-4 pt-4">
                        <Button className="bg-foreground text-background hover:bg-foreground/90 font-bold rounded-xl h-11 px-6 transition-all">
                            Edit Profile
                        </Button>
                        <Button variant="outline" className="font-bold rounded-xl h-11 px-6 transition-all">
                            Manage Security
                        </Button>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Main Content */}
                <div className="lg:col-span-8 space-y-8">
                    <SpotlightCard className="p-0 border-border bg-card/50 shadow-xl overflow-hidden" spotlightColor="rgba(139, 92, 246, 0.1)">
                        <div className="p-6 border-b border-border bg-accent/30">
                            <h3 className="text-sm font-bold text-foreground uppercase tracking-wider flex items-center gap-2">
                                <Shield className="w-4 h-4 text-purple-600 dark:text-purple-400" /> Account Security
                            </h3>
                        </div>
                        <div className="divide-y divide-border">
                            {[
                                { label: 'Two-Factor Authentication', status: 'Enabled', icon: Shield, color: 'text-emerald-600 dark:text-emerald-400' },
                                { label: 'Login Notifications', status: 'Active', icon: Bell, color: 'text-purple-600 dark:text-purple-400' },
                                { label: 'Data Encryption', status: 'Enterprise-Grade', icon: Lock, color: 'text-orange-600 dark:text-orange-400' },
                            ].map((item, i) => (
                                <div key={i} className="flex items-center justify-between p-6 hover:bg-accent transition-colors group">
                                    <div className="flex items-center gap-4">
                                        <div className={cn("w-10 h-10 rounded-xl bg-accent flex items-center justify-center", item.color)}>
                                            <item.icon className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-foreground tracking-tight">{item.label}</p>
                                            <p className="text-[10px] font-medium text-muted-foreground uppercase tracking-widest">Advanced Protection</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <span className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded border border-emerald-500/20 uppercase">{item.status}</span>
                                        <ChevronRight className="w-4 h-4 text-muted-foreground/30 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </SpotlightCard>

                    <SpotlightCard className="p-0 border-border bg-card/50 shadow-xl overflow-hidden" spotlightColor="rgba(236, 72, 153, 0.1)">
                        <div className="p-6 border-b border-border bg-accent/30">
                            <h3 className="text-sm font-bold text-foreground uppercase tracking-wider flex items-center gap-2">
                                <CreditCard className="w-4 h-4 text-pink-600 dark:text-pink-400" /> Subscription & Billing
                            </h3>
                        </div>
                        <div className="p-8 space-y-6">
                            <div className="p-8 rounded-[2rem] bg-gradient-to-br from-purple-600/10 to-pink-600/10 border border-purple-500/20 relative overflow-hidden">
                                <div className="absolute top-0 right-0 p-8 opacity-10">
                                    <Zap className="w-24 h-24 text-purple-600 dark:text-purple-400 fill-purple-600 dark:fill-purple-400" />
                                </div>
                                <div className="relative z-10 space-y-6">
                                    <div>
                                        <p className="text-[10px] font-bold text-purple-600 dark:text-purple-400 uppercase tracking-widest mb-2">Current Plan</p>
                                        <h3 className="text-2xl md:text-3xl font-bold text-foreground mt-2">BIZ MENTOR ELITE</h3>
                                    </div>
                                    <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                                        <p className="text-sm text-muted-foreground">$199 / Month (Yearly)</p>
                                        <div className="hidden sm:block w-px h-4 bg-border" />
                                        <div className="flex items-center gap-2">
                                            <div className="w-2 h-2 rounded-full bg-emerald-500" />
                                            <p className="text-sm text-emerald-600 dark:text-emerald-400 font-bold">Renewal Active</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <Button className="flex-1 bg-primary hover:bg-primary/90 text-white font-bold h-12 rounded-xl transition-all">
                                    Upgrade Plan
                                </Button>
                                <Button variant="outline" className="flex-1 font-bold h-12 rounded-xl transition-all">
                                    View Receipts
                                </Button>
                            </div>
                        </div>
                    </SpotlightCard>
                </div>

                {/* Sidebar Mini */}
                <div className="lg:col-span-4 space-y-6">
                    <SpotlightCard className="p-8 text-center border-border bg-card/50 shadow-xl" spotlightColor="rgba(139, 92, 246, 0.05)">
                        <h4 className="text-sm font-bold text-foreground uppercase tracking-wider">Integrations</h4>
                        <p className="text-xs text-muted-foreground mt-2 leading-relaxed">Connect your business ecosystem.</p>
                        <div className="grid grid-cols-3 gap-3 py-6">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="w-14 h-14 rounded-2xl bg-accent border border-border flex items-center justify-center mx-auto hover:bg-accent/80 transition-all cursor-pointer">
                                    <div className="w-7 h-7 bg-primary/10 rounded-lg animate-pulse" />
                                </div>
                            ))}
                        </div>
                        <Button variant="ghost" className="w-full text-[10px] font-bold text-primary uppercase tracking-widest hover:bg-primary/10 h-10">
                            Manage API Keys <ExternalLink className="w-3 h-3 ml-2" />
                        </Button>
                    </SpotlightCard>

                    <SpotlightCard className="p-8 bg-gradient-to-br from-indigo-600/5 to-purple-600/5 border-indigo-500/20 shadow-xl" spotlightColor="rgba(99, 102, 241, 0.1)">
                        <div className="space-y-4">
                            <h4 className="text-sm font-bold text-foreground uppercase tracking-wider">Usage Status</h4>
                            <div className="space-y-2">
                                <div className="flex justify-between text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                                    <span>AI Credits</span>
                                    <span>8,450 / 10,000</span>
                                </div>
                                <div className="h-1.5 w-full bg-accent rounded-full overflow-hidden">
                                    <div className="h-full bg-gradient-to-r from-purple-500 to-pink-500 w-[84%]" />
                                </div>
                            </div>
                        </div>
                    </SpotlightCard>
                </div>
            </div>
        </div>
    );
}
