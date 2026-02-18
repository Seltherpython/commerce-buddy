import {
    LayoutDashboard,
    TrendingUp,
    ShoppingBag,
    PenTool,
    GraduationCap,
    Lightbulb,
    Settings,
    User,
    Target,
    Zap,
    HelpCircle,
    Menu,
    ChevronLeft,
    CreditCard,
    BarChart3,
    Users,
    Megaphone,
    Brush,
    LogOut,
    Video,
    Mail,
    Calendar,
    ChevronRight,
    Search,
    Notebook
} from 'lucide-react';

export const SIDEBAR_NAV_ITEMS = [
    {
        group: '1. Research & Ideas', items: [
            { id: 'dashboard', label: 'Home', icon: LayoutDashboard, href: '/dashboard' },
            { id: 'market', label: 'Research Market', icon: BarChart3, href: '/dashboard?tab=market', phase: 1 },
            { id: 'products', label: 'Find Winning Product', icon: TrendingUp, href: '/dashboard?tab=products', phase: 1 },
            { id: 'projects', label: 'Get Ideas', icon: Lightbulb, href: '/dashboard?tab=projects', phase: 1 },
        ]
    },
    {
        group: '2. Identity & Content', items: [
            { id: 'branding', label: 'Make Brand', icon: Brush, href: '/dashboard?tab=branding', phase: 2 },
            { id: 'script', label: 'Write Scripts', icon: Video, href: '/dashboard?tab=script', phase: 2 },
            { id: 'ads', label: 'Make Ads', icon: Megaphone, href: '/dashboard?tab=ads', phase: 2 },
        ]
    },
    {
        group: '3. Marketing & Sales', items: [
            { id: 'email', label: 'Write Emails', icon: Mail, href: '/dashboard?tab=email', phase: 3 },
            { id: 'calendar', label: 'Post Planner', icon: Calendar, href: '/dashboard?tab=calendar', phase: 3 },
        ]
    },
    {
        group: '4. Resources', items: [
            { id: 'playbooks', label: 'Guides', icon: Notebook, href: '/dashboard?tab=playbooks' }
        ]
    }
];
