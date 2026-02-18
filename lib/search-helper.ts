import { searchDuckDuckGo } from 'ts-duckduckgo-search';

/**
 * LIGHT SEARCH: Uses the official Intelligent Answer API.
 * Extremely fast and provides high-level context.
 */
export async function performLightSearch(query: string) {
    try {
        console.log(`[Search-Light] Core Intelligence API for: ${query}`);

        const response = await fetch(`https://api.duckduckgo.com/?q=${encodeURIComponent(query)}&format=json&no_html=1&skip_disambig=1`);
        const data = await response.json();

        let context = "";
        if (data.AbstractText) {
            context += `Summary: ${data.AbstractText}\nSource: ${data.AbstractSource}\n\n`;
        }

        if (data.RelatedTopics && data.RelatedTopics.length > 0) {
            context += "Related Insights:\n";
            data.RelatedTopics.slice(0, 3).forEach((topic: any, i: number) => {
                if (topic.Text) context += `- ${topic.Text}\n`;
            });
        }

        if (!context && data.Definition) {
            context = `Definition: ${data.Definition}\nSource: ${data.DefinitionSource}`;
        }

        return context || "No instant answer available. Using base intelligence model.";
    } catch (error) {
        console.error('[Search-Light] API Error:', error);
        return '';
    }
}

/**
 * DEEP SEARCH: High-fidelity intelligence with more sources and longer timeout.
 * Used for Market Intel and Competitor Audits.
 */
export async function performDeepSearch(query: string) {
    try {
        console.log(`[Search-Deep] Performing heavy-duty intelligence sweep for: ${query}`);

        const searchPromise = searchDuckDuckGo(query, {
            maxResults: 8,
            safeSearch: 'moderate'
        });

        const timeoutPromise = new Promise((_, reject) =>
            setTimeout(() => reject(new Error('Deep Search timeout')), 5000)
        );

        const results = await Promise.race([searchPromise, timeoutPromise]) as any;

        if (!Array.isArray(results) || results.length === 0) return '';

        const formattedResults = results.map((res: any, index: number) =>
            `[INTEL SOURCE ${index + 1}]
Title: ${res.title}
URL: ${res.url}
Context: ${res.description}
---`
        ).join('\n\n');

        return `
=== DEEP WEB INTELLIGENCE ===
Query: "${query}"
Count: ${results.length} Sources Analyzed

${formattedResults}

INSTRUCTIONS: Use this raw intelligence to identify market gaps, pricing strategies, and competitor vulnerabilities.
`;
    } catch (error) {
        console.error('[Search-Deep] Error:', error);
        return '';
    }
}

// Deprecated: keeping for compatibility during transition
export async function performLiveSearch(query: string) {
    return performLightSearch(query);
}
