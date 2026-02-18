import { generateAnalysis } from '@/lib/ai-helper';
import { AGENT_PROMPTS } from '@/lib/prompts';

import { performLiveSearch } from '@/lib/search-helper';

export async function POST(req: Request) {
    const { text } = await req.json();

    // 1. Perform Live Search to get real-time context
    const searchContext = await performLiveSearch(text);

    // 2. Append search results to the prompt (System prompt expects context or we just append to user text)
    // We'll append it to the user text so the AI "sees" it as provided research notes.
    const enhancedQuery = `${text}\n\n${searchContext}`;

    return generateAnalysis(AGENT_PROMPTS.market_intel, enhancedQuery);
}
