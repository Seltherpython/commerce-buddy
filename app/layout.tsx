import type { Metadata } from "next";
import { Outfit, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  display: 'swap',
  variable: '--font-outfit'
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: 'swap',
  variable: '--font-plus-jakarta'
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  display: 'swap',
  variable: '--font-mono'
});

export const metadata: Metadata = {
  metadataBase: new URL('https://commerce-final-elite-v7.vercel.app'),
  title: {
    default: "Biz Mentor | Elite AI Business Scaling & Market Intelligence",
    template: "%s | Biz Mentor"
  },
  description: "Biz Mentor is the ultimate AI-powered business architect. It leverages high-velocity intelligence to audit markets, detect trends, and mentor your path to a digital empire.",
  keywords: ["biz mentor", "ai business mentor", "business scaling ai", "market intelligence tool", "strategic business architect", "startup coaching ai", "ecommerce growth engine"],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://commerce-final-elite-v7.vercel.app',
    title: "Biz Mentor | AI Business Intelligence & Scaling Node",
    description: "Architect your business empire with Biz Mentor. High-velocity market analysis, recursive trend detection, and strategic execution.",
    siteName: "Biz Mentor",
  },
  twitter: {
    card: 'summary_large_image',
    title: "Biz Mentor | AI Business Architect",
    description: "The elite AI mentor for global commerce. Analyze markets, scale operations, and dominate your niche.",
  },
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/favicon.png',
  },
  robots: {
    index: true,
    follow: true,
  }
};

import { ThemeProvider } from "@/components/shared/theme-provider";
import { NotificationProvider } from "@/components/shared/notification-provider";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${outfit.variable} ${plusJakartaSans.variable} ${jetbrains.variable} font-outfit min-h-screen bg-background text-foreground antialiased relative tracking-tight`}>
        <ThemeProvider>
          <NotificationProvider>
            {children}
          </NotificationProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
