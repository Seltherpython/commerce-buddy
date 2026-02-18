'use client';

import {
    Activity,
    ArrowUpRight,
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
    Check,
    Lock,
    Notebook
} from 'lucide-react';
import { useState, useEffect, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams, useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import {
    TiltCard
} from '@/components/react-bits';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';


// Module Components
import { ProductHunter } from '../../components/modules/product-hunter';
import { MarketResearch } from '../../components/modules/market-research';
import { ProjectBrainstorm } from '../../components/modules/project-brainstorm';
import { BrandBuilder } from '../../components/modules/brand-builder';
import { AdCreator } from '../../components/modules/ad-creator';
import { EmailCampaign } from '../../components/modules/email-campaign';
import { ContentCalendar } from '../../components/modules/content-calendar';
import { ScriptGenerator } from '../../components/modules/script-generator';
import { Playbooks } from '../../components/modules/playbooks';
import { useNotifications } from '@/components/shared/notification-provider';
import { supabase } from '@/lib/supabase';

import { DashboardOverview, ModuleType, modules } from '../../components/modules/dashboard-overview';

import { getAccountStatus, updateAccountStatus, validatePromoCode, UserTier } from '@/lib/credits';

function DashboardContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const { addNotification } = useNotifications();
    const [activeModule, setActiveModule] = useState<ModuleType>('overview');

    // --- CHAOS INDUCTION (RESILIENCE TESTING) ---
    if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('chaos') === 'true') {
        throw new Error('CHAOS_INDUCTION: Manual kernel failure triggered for reliability audit.');
    }

    // Account Logic
    const [showUpgradeModal, setShowUpgradeModal] = useState(false);
    const [tier, setTier] = useState<UserTier>('free');
    const [promoCode, setPromoCode] = useState('');
    const [promoError, setPromoError] = useState('');
    const [isProceesing, setIsProcessing] = useState(false);

    const [isChecking, setIsChecking] = useState(true);

    useEffect(() => {
        const checkUser = async () => {
            const { data: { session } } = await supabase.auth.getSession();
            if (!session) {
                router.push('/login');
            } else {
                setIsChecking(false);
            }
        };
        checkUser();
    }, [router]);

    useEffect(() => {
        const tab = searchParams.get('tab') as ModuleType;
        const status = getAccountStatus();
        setTier(status.tier);

        if (tab && modules.some(m => m.id === tab)) {
            const module = modules.find(m => m.id === tab);
            const isLocked = status.tier === 'free' && module?.limit && !module.freeAccess;

            if (isLocked) {
                setShowUpgradeModal(true);
                setActiveModule('overview');
                router.push('/dashboard');
            } else {
                setActiveModule(tab);
            }
        } else if (!tab) {
            setActiveModule('overview');
        }
    }, [searchParams]);

    const handleModuleChange = (id: ModuleType) => {
        const module = modules.find(m => m.id === id);
        const isLocked = tier === 'free' && module?.limit && !module?.freeAccess;

        if (isLocked) {
            setShowUpgradeModal(true);
            return;
        }

        const params = new URLSearchParams(searchParams);
        if (id === 'overview') {
            params.delete('tab');
        } else {
            params.set('tab', id);
        }
        router.push(`/dashboard?${params.toString()}`);
    };

    const handleUpgrade = () => {
        setIsProcessing(true);
        setTimeout(() => {
            const validatedTier = validatePromoCode(promoCode);
            if (validatedTier) {
                updateAccountStatus({ tier: validatedTier });
                setTier(validatedTier);
                setShowUpgradeModal(false);
                addNotification('Access Granted', `Identity verification successful. ${validatedTier.toUpperCase()} protocols active.`, 'success');
            } else {
                setPromoError('Invalid security bypass code.');
            }
            setIsProcessing(false);
        }, 1200);
    };

    const renderModule = () => {
        switch (activeModule) {
            case 'products': return <ProductHunter />;
            case 'market': return <MarketResearch />;
            case 'projects': return <ProjectBrainstorm />;
            case 'branding': return <BrandBuilder />;
            case 'ads': return <AdCreator />;
            case 'email': return <EmailCampaign />;
            case 'calendar': return <ContentCalendar />;
            case 'script': return <ScriptGenerator />;
            case 'playbooks': return <Playbooks />;
            default: return <DashboardOverview onSelectModule={handleModuleChange} tier={tier} onUpgrade={() => setShowUpgradeModal(true)} />;
        }
    };

    if (isChecking) return null;

    return (
        <div className="min-h-fit relative text-foreground">
            <div className="relative z-10 w-full px-4 md:px-0">
                {/* Back Navigation */}
                {activeModule !== 'overview' && (
                    <div className="mb-6 flex items-center justify-between">
                        <button
                            onClick={() => handleModuleChange('overview')}
                            className="group flex items-center gap-2 px-4 py-2 rounded-xl bg-secondary/5 border border-secondary/20 shadow-sm hover:shadow-md transition-all hover:-translate-y-0.5"
                        >
                            <div className="w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center group-hover:bg-secondary group-hover:text-white transition-all">
                                <ArrowRight className="w-3 h-3 rotate-180" />
                            </div>
                            <span className="text-[10px] font-extrabold text-white uppercase tracking-widest font-plus">Dashboard</span>
                        </button>
                        <div className="text-right hidden sm:block">
                            <span className="text-[9px] font-extrabold text-secondary/40 uppercase tracking-[0.3em] font-plus">{activeModule}_PROTOCOL_ACTIVE</span>
                        </div>
                    </div>
                )}

                {/* Content Area */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeModule}
                        initial={{ opacity: 0, y: 20, scale: 0.98, filter: 'blur(8px)' }}
                        animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, y: -20, scale: 0.98, filter: 'blur(8px)' }}
                        transition={{
                            type: "spring",
                            stiffness: 350,
                            damping: 30,
                            mass: 0.8,
                            opacity: { duration: 0.2 },
                            filter: { duration: 0.15 }
                        }}
                    >
                        {renderModule()}
                    </motion.div>
                </AnimatePresence>

                {/* Upgrade Modal */}
                <Dialog open={showUpgradeModal} onOpenChange={setShowUpgradeModal}>
                    <DialogContent className="bg-[#0c0c0c] border border-white/5 sm:max-w-md rounded-[2rem] shadow-2xl">
                        <DialogHeader>
                            <DialogTitle className="flex items-center gap-2 text-foreground font-plus uppercase tracking-widest text-lg font-extrabold">
                                <Crown className="w-5 h-5 text-secondary shadow-[0_0_15px_rgba(14,165,233,0.3)]" /> Upgrade to <span className="text-secondary italic">Pro</span>
                            </DialogTitle>
                            <DialogDescription className="text-muted-foreground font-outfit">
                                This module is locked. Upgrade to unlock all advanced AI tools.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="p-5 rounded-2xl bg-secondary/5 border border-secondary/20 relative overflow-hidden group">
                                <div className="absolute top-0 left-0 w-1.5 h-1.5 border-t border-l border-secondary/60" />
                                <div className="flex justify-between items-center mb-4 relative z-10">
                                    <span className="font-plus text-sm text-secondary uppercase tracking-widest italic font-extrabold">SYS_PRO_TIER</span>
                                    <span className="font-plus text-2xl text-white font-extrabold">$49<span className="text-[10px] font-normal text-muted-foreground ml-1">USD/MO</span></span>
                                </div>
                                <ul className="space-y-2">
                                    <li className="flex gap-2 text-sm text-muted-foreground font-medium"><Check className="w-4 h-4 text-emerald-500" /> Unlock Brand, Ads, & Content Tools</li>
                                    <li className="flex gap-2 text-sm text-muted-foreground font-medium"><Check className="w-4 h-4 text-emerald-500" /> Unlimited AI Generations</li>
                                    <li className="flex gap-2 text-sm text-muted-foreground font-medium"><Check className="w-4 h-4 text-emerald-500" /> Priority Support</li>
                                </ul>
                            </div>
                            <div className="space-y-3">
                                <label className="text-[9px] font-extrabold uppercase text-secondary/60 tracking-[0.3em] ml-1 font-plus">SECURE_LINK_PROMO</label>
                                <Input
                                    placeholder="Enter encrypted code..."
                                    value={promoCode}
                                    onChange={(e) => { setPromoCode(e.target.value); setPromoError(''); }}
                                    className="bg-black/40 border-secondary/10 h-14 rounded-2xl font-extrabold text-xs focus-visible:ring-secondary/40 focus-visible:border-secondary/40 font-plus"
                                />
                                {promoError && <p className="text-[9px] text-red-500 font-extrabold uppercase tracking-widest font-plus mt-1 ml-1">{promoError}</p>}
                            </div>
                        </div>
                        <DialogFooter className="flex-col sm:flex-row gap-4 pt-4 border-t border-white/5">
                            <Button variant="ghost" onClick={() => setShowUpgradeModal(false)} className="font-plus text-[10px] font-extrabold uppercase tracking-widest text-muted-foreground hover:text-white transition-colors">Abort_Session</Button>
                            <Button onClick={handleUpgrade} disabled={isProceesing} className="bg-secondary hover:bg-secondary/90 text-white font-plus font-extrabold text-xs h-12 px-8 rounded-xl shadow-[0_0_20px_rgba(14,165,233,0.2)]">
                                {isProceesing ? 'SYS_VERIFYING...' : 'INITIALIZE_PRO_LINK'}
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>
        </div>
    );
}

export default function DashboardPage() {
    return (
        <Suspense fallback={<div className="h-screen flex flex-col items-center justify-center bg-background text-secondary space-y-8">
            <div className="w-16 h-16 border-4 border-secondary/20 border-t-secondary rounded-full animate-spin shadow-[0_0_15px_rgba(14,165,233,0.1)]" />
            <span className="text-[10px] font-extrabold uppercase tracking-[0.6em] animate-pulse font-plus">B_MENTOR_INITIALIZING...</span>
        </div>}>
            <DashboardContent />
        </Suspense>
    );
}
