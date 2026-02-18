'use client';

import { useRef, useState, MouseEvent, useEffect, ReactNode, CSSProperties } from "react";
import { cn } from '@/lib/utils';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

// ============== SHINY TEXT ==============
export const ShinyText = ({ text, className }: { text: string; className?: string }) => {
    return (
        <span
            className={cn(
                "inline-block bg-clip-text text-transparent bg-gradient-to-r from-white via-white/60 to-white animate-shiny",
                className
            )}
            style={{ backgroundSize: '200% 100%' }}
        >
            {text}
        </span>
    );
};

// ============== ANIMATED GRID BACKGROUND ==============
export const AnimatedGridBackground = ({ className }: { className?: string }) => (
    <div className={cn("absolute inset-0 -z-10 overflow-hidden pointer-events-none", className)}>
        <div className="absolute inset-0 bg-background" />
        <div
            className="absolute inset-0 opacity-[0.02] dark:opacity-[0.05] will-change-transform"
            style={{
                backgroundImage: `
                    linear-gradient(currentColor 1px, transparent 1px),
                    linear-gradient(90deg, currentColor 1px, transparent 1px)
                `,
                backgroundSize: '64px 64px'
            }}
        />
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-purple-600/5 dark:bg-purple-600/15 blur-[120px] will-change-transform" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-blue-600/5 dark:bg-blue-600/15 blur-[100px] will-change-transform" />
    </div>
);

// ============== NOISE OVERLAY ==============
export const Noise = ({ opacity = 0.015 }: { opacity?: number }) => (
    <div
        className="pointer-events-none fixed inset-0 z-50 opacity-[0.4] mix-blend-overlay"
        style={{
            opacity,
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
    />
);

// ============== DECRYPTED TEXT ==============
export const DecryptedText = ({
    text,
    className,
    speed = 40,
    maxIterations = 8,
    trigger = true
}: {
    text: string;
    className?: string;
    speed?: number;
    maxIterations?: number;
    trigger?: boolean;
}) => {
    const [displayText, setDisplayText] = useState(text.split('').map(() => ' ').join(''));
    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&";

    useEffect(() => {
        if (!trigger) return;
        let iterations = 0;
        const interval = setInterval(() => {
            setDisplayText(
                text.split("").map((char, index) => {
                    if (char === " ") return " ";
                    if (iterations > index * 2 + maxIterations) return text[index];
                    return characters[Math.floor(Math.random() * characters.length)];
                }).join("")
            );
            if (iterations > text.length * 2 + maxIterations) {
                clearInterval(interval);
                setDisplayText(text);
            }
            iterations += 1;
        }, speed);
        return () => clearInterval(interval);
    }, [text, speed, maxIterations, trigger]);

    return <span className={className}>{displayText}</span>;
};

// ============== SPOTLIGHT CARD ==============
export const SpotlightCard = ({
    children,
    className = "",
    spotlightColor = "rgba(139, 92, 246, 0.1)",
    borderColor = "var(--border)",
    onClick
}: {
    children: ReactNode;
    className?: string;
    spotlightColor?: string;
    borderColor?: string;
    onClick?: () => void;
}) => {
    const divRef = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });
    const [opacity, setOpacity] = useState(0);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        if (!divRef.current) return;
        const rect = divRef.current.getBoundingClientRect();
        setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
    };

    if (!mounted) {
        return (
            <div
                className={cn(
                    "relative overflow-hidden rounded-2xl bg-card/50 backdrop-blur-xl border border-transparent",
                    className
                )}
                style={{ borderColor: borderColor }}
            >
                <div className="relative z-10">{children}</div>
            </div>
        );
    }

    return (
        <div
            ref={divRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={() => setOpacity(1)}
            onMouseLeave={() => setOpacity(0)}
            onClick={onClick}
            className={cn(
                "relative overflow-hidden rounded-2xl bg-card/50 backdrop-blur-xl border-2 border-border/10",
                className
            )}
            style={{ borderColor: borderColor }}
        >
            <div
                className="pointer-events-none absolute -inset-px transition-opacity duration-500"
                style={{
                    opacity,
                    background: `radial-gradient(800px circle at ${position.x}px ${position.y}px, ${spotlightColor}, transparent 40%)`,
                }}
            />
            <div className="relative z-10">{children}</div>
        </div>
    );
};

// ============== MAGNETIC BUTTON ==============
export const MagneticButton = ({
    children,
    className,
    magneticStrength = 0.3
}: {
    children: ReactNode;
    className?: string;
    magneticStrength?: number;
}) => {
    const ref = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const springX = useSpring(x, { stiffness: 300, damping: 20 });
    const springY = useSpring(y, { stiffness: 300, damping: 20 });

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        x.set((e.clientX - centerX) * magneticStrength);
        y.set((e.clientY - centerY) * magneticStrength);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ x: springX, y: springY }}
            className={cn("relative", className)}
        >
            {children}
        </motion.div>
    );
};

// ============== GLOW BORDER ==============
export const GlowBorder = ({
    children,
    className,
    glowColor = "from-purple-500 via-pink-500 to-blue-500"
}: {
    children: ReactNode;
    className?: string;
    glowColor?: string;
}) => {
    return (
        <div className={cn("relative group", className)}>
            <div className={cn(
                "absolute -inset-[1px] rounded-2xl bg-gradient-to-r opacity-60 blur-sm group-hover:opacity-100 group-hover:blur-md transition-all duration-500",
                glowColor
            )} />
            <div className="relative bg-card rounded-2xl">
                {children}
            </div>
        </div>
    );
};

// ============== FLOATING ELEMENT ==============
export const FloatingElement = ({
    children,
    className,
    duration = 6,
    distance = 20
}: {
    children: ReactNode;
    className?: string;
    duration?: number;
    distance?: number;
}) => {
    return (
        <motion.div
            className={className}
            animate={{ y: [-distance / 2, distance / 2, -distance / 2] }}
            transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
        >
            {children}
        </motion.div>
    );
};

// ============== STAGGER FADE IN ==============
export const StaggerContainer = ({
    children,
    className,
    staggerDelay = 0.1
}: {
    children: ReactNode;
    className?: string;
    staggerDelay?: number;
}) => {
    return (
        <motion.div
            className={className}
            initial="hidden"
            animate="visible"
            variants={{
                hidden: {},
                visible: { transition: { staggerChildren: staggerDelay } }
            }}
        >
            {children}
        </motion.div>
    );
};

export const StaggerItem = ({
    children,
    className,
    duration = 0.6
}: {
    children: ReactNode;
    className?: string;
    duration?: number;
}) => {
    return (
        <motion.div
            className={className}
            variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration, ease: [0.25, 0.1, 0.25, 1] } }
            }}
        >
            {children}
        </motion.div>
    );
};

// ============== SCROLL REVEAL ==============
export const ScrollReveal = ({
    children,
    className
}: {
    children: ReactNode;
    className?: string;
}) => {
    return (
        <motion.div
            className={className}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
            {children}
        </motion.div>
    );
};

// ============== GRADIENT TEXT ==============
export const GradientText = ({
    children,
    className,
    gradient = "from-blue-400 via-indigo-500 to-emerald-400"
}: {
    children: ReactNode;
    className?: string;
    gradient?: string;
}) => {
    return (
        <span className={cn(
            "bg-gradient-to-r bg-clip-text text-transparent",
            gradient,
            className
        )}>
            {children}
        </span>
    );
};

// ============== MARQUEE ==============
export const Marquee = ({
    children,
    className,
    speed = 30,
    pauseOnHover = true
}: {
    children: ReactNode;
    className?: string;
    speed?: number;
    pauseOnHover?: boolean;
}) => {
    return (
        <div className={cn("overflow-hidden relative", className)}>
            <div
                className={cn(
                    "flex gap-8 animate-marquee",
                    pauseOnHover && "hover:[animation-play-state:paused]"
                )}
                style={{ animationDuration: `${speed}s` }}
            >
                {children}
                {children}
            </div>
        </div>
    );
};

// ============== COUNTER ==============
export const AnimatedCounter = ({
    value,
    className,
    duration = 2
}: {
    value: number;
    className?: string;
    duration?: number;
}) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let start = 0;
        const end = value;
        const incrementTime = (duration * 1000) / end;
        const timer = setInterval(() => {
            start += 1;
            setCount(start);
            if (start >= end) clearInterval(timer);
        }, incrementTime);
        return () => clearInterval(timer);
    }, [value, duration]);

    return <span className={className}>{count.toLocaleString()}</span>;
};

// ============== TILT CARD ==============
export const TiltCard = ({
    children,
    className,
    tiltAmount = 10
}: {
    children: ReactNode;
    className?: string;
    tiltAmount?: number;
}) => {
    const ref = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const rotateX = useTransform(y, [-0.5, 0.5], [tiltAmount, -tiltAmount]);
    const rotateY = useTransform(x, [-0.5, 0.5], [-tiltAmount, tiltAmount]);

    const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
        if (!ref.current) return;
        const rect = ref.current.getBoundingClientRect();
        const xPos = (e.clientX - rect.left) / rect.width - 0.5;
        const yPos = (e.clientY - rect.top) / rect.height - 0.5;
        x.set(xPos);
        y.set(yPos);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
            className={cn("transition-transform", className)}
        >
            {children}
        </motion.div>
    );
};

// ============== PULSE BADGE ==============
export const PulseBadge = ({
    children,
    className,
    pulseColor = "bg-green-500"
}: {
    children: ReactNode;
    className?: string;
    pulseColor?: string;
}) => {
    return (
        <span className={cn("inline-flex items-center gap-2", className)}>
            <span className="relative flex h-2 w-2">
                <span className={cn("animate-ping absolute inline-flex h-full w-full rounded-full opacity-75", pulseColor)} />
                <span className={cn("relative inline-flex rounded-full h-2 w-2", pulseColor)} />
            </span>
            {children}
        </span>
    );
};
// ============== CLICK SPARK ==============
interface ClickSparkProps {
    sparkColor?: string;
    sparkSize?: number;
    sparkRadius?: number;
    sparkCount?: number;
    duration?: number;
    easing?: 'linear' | 'ease-in' | 'ease-out' | 'ease-in-out';
    extraScale?: number;
    children?: React.ReactNode;
}

interface Spark {
    x: number;
    y: number;
    angle: number;
    startTime: number;
}

export const ClickSpark: React.FC<ClickSparkProps> = ({
    sparkColor = 'rgba(139, 92, 246, 0.5)',
    sparkSize = 10,
    sparkRadius = 15,
    sparkCount = 8,
    duration = 400,
    easing = 'ease-out',
    extraScale = 1.0,
    children
}) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const sparksRef = useRef<Spark[]>([]);
    const startTimeRef = useRef<number | null>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const parent = canvas.parentElement;
        if (!parent) return;

        let resizeTimeout: ReturnType<typeof setTimeout>;

        const resizeCanvas = () => {
            const { width, height } = parent.getBoundingClientRect();
            if (canvas.width !== width || canvas.height !== height) {
                canvas.width = width;
                canvas.height = height;
            }
        };

        const handleResize = () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(resizeCanvas, 100);
        };

        const ro = new ResizeObserver(handleResize);
        ro.observe(parent);

        resizeCanvas();

        return () => {
            ro.disconnect();
            clearTimeout(resizeTimeout);
        };
    }, []);

    const easeFunc = (t: number) => {
        switch (easing) {
            case 'linear':
                return t;
            case 'ease-in':
                return t * t;
            case 'ease-in-out':
                return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
            default:
                return t * (2 - t);
        }
    };

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let animationId: number;

        const draw = (timestamp: number) => {
            if (!startTimeRef.current) {
                startTimeRef.current = timestamp;
            }
            ctx?.clearRect(0, 0, canvas.width, canvas.height);

            sparksRef.current = sparksRef.current.filter((spark: Spark) => {
                const elapsed = timestamp - spark.startTime;
                if (elapsed >= duration) {
                    return false;
                }

                const progress = elapsed / duration;
                const eased = easeFunc(progress);

                const distance = eased * sparkRadius * extraScale;
                const lineLength = sparkSize * (1 - eased);

                const x1 = spark.x + distance * Math.cos(spark.angle);
                const y1 = spark.y + distance * Math.sin(spark.angle);
                const x2 = spark.x + (distance + lineLength) * Math.cos(spark.angle);
                const y2 = spark.y + (distance + lineLength) * Math.sin(spark.angle);

                ctx.strokeStyle = sparkColor;
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(x1, y1);
                ctx.lineTo(x2, y2);
                ctx.stroke();

                return true;
            });

            animationId = requestAnimationFrame(draw);
        };

        animationId = requestAnimationFrame(draw);

        return () => {
            cancelAnimationFrame(animationId);
        };
    }, [sparkColor, sparkSize, sparkRadius, sparkCount, duration, easing, extraScale]);

    const handleClick = (e: React.MouseEvent<HTMLDivElement>): void => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const rect = canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const now = performance.now();
        const newSparks: Spark[] = Array.from({ length: sparkCount }, (_, i) => ({
            x,
            y,
            angle: (2 * Math.PI * i) / sparkCount,
            startTime: now
        }));

        sparksRef.current.push(...newSparks);
    };

    return (
        <div
            style={{
                width: '100%',
                height: '100%',
                position: 'relative'
            }}
            onClick={handleClick}
        >
            <canvas
                ref={canvasRef}
                style={{
                    position: 'absolute',
                    inset: 0,
                    pointerEvents: 'none'
                }}
            />
            {children}
        </div>
    );
};
