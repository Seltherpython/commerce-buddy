export const SessionManager = {
    setContext: (key: string, value: any) => {
        if (typeof window === 'undefined') return;
        const session = JSON.parse(localStorage.getItem('ai_session_context') || '{}');
        session[key] = value;
        localStorage.setItem('ai_session_context', JSON.stringify(session));
        // Trigger a custom event so other components can react
        window.dispatchEvent(new CustomEvent('ai_session_update', { detail: session }));
    },
    getContext: () => {
        if (typeof window === 'undefined') return {};
        return JSON.parse(localStorage.getItem('ai_session_context') || '{}');
    },
    clearContext: () => {
        if (typeof window === 'undefined') return;
        localStorage.removeItem('ai_session_context');
        window.dispatchEvent(new CustomEvent('ai_session_update', { detail: {} }));
    }
};
