import React, { Suspense } from "react";
import type { Metadata } from "next";
// import { Inter } from "next/font/google";
import { Sidebar } from "@/components/shared/sidebar";
import { Header } from "@/components/shared/header";
import { Noise, AnimatedGridBackground } from "@/components/react-bits";

// const inter = Inter({ subsets: ["latin"] });
const inter = { className: "font-sans" };

export const metadata: Metadata = {
    title: "Dashboard | Biz Mentor",
    description: "The elite AI mentor for global commerce intelligence.",
};

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className={`${inter.className} min-h-screen bg-[#030303] text-foreground relative overflow-hidden`}>
            {/* Global Background Systems */}
            <Noise opacity={0.015} />
            <AnimatedGridBackground />

            {/* Decorative Glows */}
            <div className="fixed top-[-20%] left-[-10%] w-[60%] h-[60%] bg-primary/15 blur-[120px] rounded-full -z-10 animate-pulse transition-all duration-1000" />
            <div className="fixed bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-blue-500/10 blur-[120px] rounded-full -z-10 animate-pulse transition-all duration-1000 delay-700" />
            <div className="fixed top-[20%] right-[-10%] w-[40%] h-[40%] bg-accent/10 blur-[100px] rounded-full -z-10 animate-pulse transition-all duration-1000 delay-300" />
            <div className="fixed bottom-[20%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/5 blur-[100px] rounded-full -z-10 animate-pulse transition-all duration-1000 delay-500" />

            <div className="flex h-screen overflow-hidden relative z-10">
                <Suspense fallback={<div className="w-80 bg-card/50" />}>
                    <Sidebar />
                </Suspense>
                <div className="flex-1 flex flex-col min-w-0 h-full">
                    <Header />
                    <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-10 scroll-smooth no-scrollbar">
                        <div className="max-w-[1600px] mx-auto w-full">
                            {children}
                        </div>
                    </main>
                </div>
            </div>
        </div>
    );
}
