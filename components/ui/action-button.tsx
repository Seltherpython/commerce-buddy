'use client';

import { Button } from '@/components/ui/button';
import { MagneticButton, DecryptedText } from '@/components/react-bits';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

interface ActionButtonProps {
    onClick: () => void;
    disabled?: boolean;
    loading?: boolean;
    loadingText?: string;
    children: React.ReactNode;
    icon?: LucideIcon;
    className?: string;
    variant?: 'primary' | 'secondary';
}

export function ActionButton({
    onClick,
    disabled = false,
    loading = false,
    loadingText = 'PROCESSING...',
    children,
    icon: Icon,
    className,
    variant = 'primary'
}: ActionButtonProps) {
    return (
        <MagneticButton className="w-full">
            <Button
                onClick={onClick}
                disabled={disabled || loading}
                className={cn(
                    'w-full font-black uppercase tracking-widest h-16 rounded-2xl shadow-2xl group active:scale-95 transition-all text-xs border-b-4',
                    variant === 'primary'
                        ? 'bg-primary hover:bg-primary/90 text-white shadow-primary/30 border-primary/50'
                        : 'bg-accent hover:bg-accent/80 text-foreground shadow-accent/30 border-accent/50',
                    className
                )}
            >
                {loading ? (
                    <span className="flex items-center justify-center gap-3">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <DecryptedText text={loadingText} speed={30} className="font-mono" />
                    </span>
                ) : (
                    <span className="flex items-center justify-center gap-2">
                        {children}
                        {Icon && <Icon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
                    </span>
                )}
            </Button>
        </MagneticButton>
    );
}
