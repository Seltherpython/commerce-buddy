export type ModuleType = 'productHunter' | 'projectIdeas' | 'scriptLab' | 'brandArchitect' | 'adArchitect' | 'emailCampaign' | 'contentCalendar' | 'competitorTactics' | 'market' | 'freelancer' | 'marketingAudit';

export interface HuntProductsRequest {
    text: string;
    type: ModuleType;
    directQuery?: string;
    currency?: string;
    region?: string;
    traceId?: string;
}

export function validateHuntProductsRequest(body: any): body is HuntProductsRequest {
    if (!body || typeof body !== 'object') return false;
    if (typeof body.text !== 'string' || body.text.trim().length === 0) return false;
    if (typeof body.type !== 'string') return false;

    const validTypes: ModuleType[] = [
        'productHunter', 'projectIdeas', 'scriptLab', 'brandArchitect',
        'adArchitect', 'emailCampaign', 'contentCalendar',
        'competitorTactics', 'market', 'freelancer', 'marketingAudit'
    ];

    if (!validTypes.includes(body.type)) return false;

    return true;
}
