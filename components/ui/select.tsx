'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

interface SelectOption {
    value: string;
    label: string;
}

interface SelectProps {
    options: SelectOption[];
    value: string;
    onChange: (value: string) => void;
    placeholder?: string;
    className?: string;
    triggerClassName?: string;
}

export function CustomSelect({
    options,
    value,
    onChange,
    placeholder = 'SELECT_SEQUENCE',
    className,
    triggerClassName,
}: SelectProps) {
    const [isOpen, setIsOpen] = React.useState(false);
    const containerRef = React.useRef<HTMLDivElement>(null);

    const selectedOption = options.find((opt) => opt.value === value);

    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    return (
        <div className={cn('relative w-full', className)} ref={containerRef}>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                className={cn(
                    'group flex h-14 w-full items-center justify-between rounded-xl border bg-black/40 backdrop-blur-3xl px-6 text-[10px] md:text-[11px] font-mono font-black text-white/90 transition-all duration-500 shadow-2xl',
                    'border-white/10 hover:border-primary/40 hover:bg-white/5',
                    'focus:outline-none focus:ring-2 focus:ring-primary/20',
                    'disabled:cursor-not-allowed disabled:opacity-50',
                    isOpen && 'border-primary/60 bg-white/10 ring-2 ring-primary/20 shadow-[0_0_30px_rgba(255,215,0,0.1)]',
                    triggerClassName
                )}
            >
                <div className="flex items-center gap-4 truncate">
                    <div className={cn(
                        "w-1.5 h-1.5 rounded-full transition-all duration-700 shrink-0",
                        selectedOption ? "bg-primary shadow-[0_0_15px_rgba(255,215,0,0.8)]" : "bg-white/10"
                    )} />
                    <span className={cn(
                        "truncate transition-colors uppercase tracking-[0.2em]",
                        selectedOption ? "text-white" : "text-white/20 italic"
                    )}>
                        {selectedOption ? selectedOption.label : placeholder}
                    </span>
                </div>
                <ChevronDown
                    className={cn(
                        'h-4 w-4 text-white/20 transition-all duration-500 group-hover:text-primary group-hover:scale-110',
                        isOpen && 'rotate-180 text-primary'
                    )}
                />
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 10, scale: 0.98, filter: 'blur(10px)' }}
                        animate={{ opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, y: 10, scale: 0.98, filter: 'blur(10px)' }}
                        transition={{
                            duration: 0.25,
                            ease: [0.16, 1, 0.3, 1]
                        }}
                        className="absolute z-[100] mt-3 w-full overflow-hidden rounded-2xl border border-white/10 bg-[#080808]/90 backdrop-blur-3xl shadow-[0_40px_80px_rgba(0,0,0,0.9)] ring-1 ring-white/5"
                    >
                        <div className="max-h-[300px] overflow-y-auto p-2 space-y-1.5 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                            {options.map((option, index) => (
                                <motion.button
                                    key={option.value}
                                    type="button"
                                    initial={{ opacity: 0, x: -15 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.03, duration: 0.4 }}
                                    onClick={() => {
                                        onChange(option.value);
                                        setIsOpen(false);
                                    }}
                                    className={cn(
                                        'group relative flex w-full cursor-pointer select-none items-center gap-4 rounded-xl px-4 py-3.5 text-[10px] md:text-[11px] font-mono font-black uppercase tracking-[0.15em] outline-none transition-all duration-300',
                                        value === option.value
                                            ? 'bg-primary/10 text-primary border border-primary/20 shadow-[inset_0_0_20px_rgba(255,215,0,0.05)]'
                                            : 'text-white/40 hover:bg-white/5 hover:text-white active:scale-[0.97]'
                                    )}
                                >
                                    <div className={cn(
                                        "w-1.5 h-1.5 rounded-full transition-all duration-500 shrink-0",
                                        value === option.value
                                            ? "bg-primary shadow-[0_0_12px_rgba(255,215,0,0.8)]"
                                            : "bg-white/10 group-hover:bg-primary/40"
                                    )} />
                                    <span className="flex-1 text-left whitespace-normal leading-relaxed">{option.label}</span>
                                    {value === option.value && (
                                        <div className="relative flex h-2 w-2">
                                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-40"></span>
                                            <Check className="relative h-3.5 w-3.5 text-primary animate-in zoom-in duration-500 shrink-0" strokeWidth={4} />
                                        </div>
                                    )}
                                </motion.button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
