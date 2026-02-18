'use client';

export type UserTier = 'free' | 'pro' | 'admin';

export interface UserCredits {
    totalRequests: number;
    dailyRequests: number;
    lastResetDate: string;
    tier: UserTier;
}

const STORAGE_KEY = 'biz_mentor_account';

export const getAccountStatus = (): UserCredits => {
    if (typeof window === 'undefined') return { totalRequests: 0, dailyRequests: 0, lastResetDate: '', tier: 'free' };

    const stored = localStorage.getItem(STORAGE_KEY);
    const today = new Date().toISOString().split('T')[0];

    if (!stored) {
        const initial: UserCredits = {
            totalRequests: 0,
            dailyRequests: 0,
            lastResetDate: today,
            tier: 'free'
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(initial));
        return initial;
    }

    let data: UserCredits = JSON.parse(stored);

    // Reset daily requests if it's a new day
    if (data.lastResetDate !== today) {
        data.dailyRequests = 0;
        data.lastResetDate = today;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }

    return data;
};

export const updateAccountStatus = (updates: Partial<UserCredits>) => {
    const current = getAccountStatus();
    const updated = { ...current, ...updates };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    // Also sync with legacy 'user_plan' for backward compatibility if needed
    if (updates.tier) {
        localStorage.setItem('user_plan', updates.tier === 'free' ? 'starter' : 'pro');
    }
    // Dispatch event for cross-component sync
    if (typeof window !== 'undefined') {
        window.dispatchEvent(new Event('accountStatusUpdated'));
    }
    return updated;
};

export const checkRequestStatus = (): { canRequest: boolean; message?: string } => {
    const data = getAccountStatus();

    if (data.tier === 'admin') return { canRequest: true };

    if (data.tier === 'pro') {
        if (data.totalRequests >= 50) {
            return { canRequest: false, message: 'Monthly request limit (50) reached for Pro plan.' };
        }
    } else {
        // Free tier
        if (data.dailyRequests >= 10) {
            return { canRequest: false, message: 'Daily request limit (10) reached for Free plan. Upgrade to Pro for more!' };
        }
    }

    return { canRequest: true };
};

export const incrementRequests = () => {
    const data = getAccountStatus();
    updateAccountStatus({
        totalRequests: data.totalRequests + 1,
        dailyRequests: data.dailyRequests + 1
    });
};

export const validatePromoCode = (code: string): UserTier | null => {
    const upperCode = code.toUpperCase();
    if (upperCode === 'BIZ-ADMIN-ACCESS') return 'admin';
    if (upperCode === 'BIZ-PRO-2026') return 'pro';
    return null;
};
