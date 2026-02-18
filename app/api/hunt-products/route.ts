import { generateAnalysis } from '@/lib/ai-helper';
import { AGENT_PROMPTS } from '@/lib/prompts';
import { performLightSearch, performDeepSearch } from '@/lib/search-helper';
import { validateHuntProductsRequest } from '@/lib/api-types';

export async function POST(req: Request) {
    try {
        const body = await req.json();

        if (!validateHuntProductsRequest(body)) {
            console.warn('[API] Hunt Products - Invalid request schema:', body);
            return new Response(JSON.stringify({
                error: true,
                message: "Invalid Request",
                details: "The request data is missing required fields or has an invalid format."
            }), {
                status: 400,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        const { text, type } = body;
        console.log(`[API] Hunt Products request: type=${type}, textLength=${text?.length}`);

        let prompt = AGENT_PROMPTS.productHunter; // Default
        let enhancedText = text;

        if (type === 'projectIdeas') {
            prompt = AGENT_PROMPTS.projectIdeas;
        } else if (type === 'scriptLab') {
            prompt = AGENT_PROMPTS.scriptLab;
        } else if (type === 'brandArchitect') {
            prompt = AGENT_PROMPTS.brandArchitect;
        } else if (type === 'adArchitect') {
            prompt = AGENT_PROMPTS.adArchitect;
        } else if (type === 'emailCampaign') {
            prompt = AGENT_PROMPTS.emailCampaign;
        } else if (type === 'contentCalendar') {
            prompt = AGENT_PROMPTS.contentCalendar;
        } else if (type === 'competitorTactics') {
            prompt = AGENT_PROMPTS.competitorTactics;
        } else if (type === 'market') {
            prompt = AGENT_PROMPTS.market_intel;
        } else if (type === 'freelancer') {
            prompt = AGENT_PROMPTS.freelancer;
        } else if (type === 'marketingAudit') {
            prompt = AGENT_PROMPTS.competitorTactics;
        }

        // --- INTELLIGENCE ORCHESTRATION ---
        try {
            let searchQuery = body.directQuery || text;
            const isDeepJob = type === 'productHunter' || type === 'market' || type === 'competitorTactics' || type === 'marketingAudit';

            // Template Replacement
            const targetCurrency = body.currency || 'USD';
            const targetRegion = body.region || 'Global';

            prompt = prompt
                .replace(/{{query}}/g, searchQuery || '')
                .replace(/{{currency}}/g, targetCurrency)
                .replace(/{{region}}/g, targetRegion);

            let enhancedQuery = searchQuery;

            // Specialized Search Vector Mapping
            const searchVectors: Record<string, string> = {
                'productHunter': `"${searchQuery}" winning product trends 2025..2026`,
                'market': `"${searchQuery}" market size statistics 2025`,
                'competitorTactics': `"${searchQuery}" marketing strategy "active ads" hooks`,
                'projectIdeas': `"${searchQuery}" high-impact github project ideas 2025`,
                'brandArchitect': `"${searchQuery}" modern brand trends 2026`,
                'adArchitect': `"${searchQuery}" high converting ad copy examples 2025`,
                'scriptLab': `"${searchQuery}" viral video hook ideas 2026`,
                'freelancer': `"${searchQuery}" project scope deliverables milestones 2025`,
                'emailCampaign': `"${searchQuery}" high-CTR email subjects sequences`,
                'contentCalendar': `"${searchQuery}" content pillars social media engagement 2026`
            };

            enhancedQuery = searchVectors[type] || `"${searchQuery}" 2025 trends insights`;

            console.log(`[Orchestrator] Running ${isDeepJob ? 'DEEP' : 'LIGHT'} search: "${enhancedQuery}"`);

            const searchContext = isDeepJob
                ? await performDeepSearch(enhancedQuery)
                : await performLightSearch(enhancedQuery);

            enhancedText = `${text}\n\n=== INTELLIGENCE HUB CONTEXT ===\n${searchContext}\n\n=== SYSTEM INSTRUCTION ===\nYou are now synchronized with live web intel. Use the data above (competitors, prices, trends) to provide precise, high-fidelity answers. If web data is missing, use your internal 2026-calibrated base model.`;
        } catch (searchError) {
            console.error('[Orchestrator] Intelligence failed:', searchError);
        }

        console.log(`[API] Calling generateAnalysis...`);
        const result = await generateAnalysis(prompt, enhancedText, body.traceId);
        console.log(`[API] generateAnalysis completed with status: ${result.status}`);
        return result;

    } catch (error: any) {
        console.error('[API] Critical failure in hunt-products route:', error);
        return new Response(JSON.stringify({
            error: true,
            message: "Something went wrong",
            details: "The system is having trouble processing this request. Please try again in a moment."
        }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}
