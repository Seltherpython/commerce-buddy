async function callOpenRouterAPI(key: string, systemPrompt: string, userText: string) {
    const apiUrl = "https://openrouter.ai/api/v1/chat/completions";
    try {
        const response = await fetch(apiUrl, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${key}`,
                "HTTP-Referer": "https://bizmentor.vercel.app",
                "X-Title": "BizMentor"
            },
            body: JSON.stringify({
                model: "google/gemini-2.0-flash-001", // Using Gemini via OpenRouter for consistency
                messages: [
                    { role: "system", content: systemPrompt },
                    { role: "user", content: userText }
                ],
                response_format: { type: "json_object" }
            })
        });

        if (!response.ok) {
            const error = await response.json();
            return { ok: false, status: response.status, message: error?.error?.message || "OpenRouter Error" };
        }

        const data = await response.json();
        return { ok: true, status: 200, text: data.choices?.[0]?.message?.content || "" };
    } catch (e: any) {
        return { ok: false, status: 0, message: e.message };
    }
}

async function callGeminiAPI(key: string, systemPrompt: string, userText: string) {
    // Reverting to the most stable and performant model for 'normal' use
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${key}`;

    let response;
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 15000); // 15s timeout

    try {
        response = await fetch(apiUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                system_instruction: { parts: [{ text: systemPrompt }] },
                contents: [{ role: "user", parts: [{ text: userText }] }],
                generationConfig: {
                    temperature: 0.7,
                    maxOutputTokens: 4096,
                    responseMimeType: "application/json"
                }
            }),
            signal: controller.signal
        });
        clearTimeout(timeoutId);
    } catch (networkError: any) {
        clearTimeout(timeoutId);
        console.error("[AI-Helper] Gemini Fetch Error:", networkError.message);
        return {
            ok: false,
            status: 0,
            message: networkError.name === 'AbortError' ? "AI Timeout (15s)" : networkError.message
        };
    }

    if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        return {
            ok: false,
            status: response.status,
            message: errorData?.error?.message || `Status ${response.status}`
        };
    }

    const data = await response.json();
    return {
        ok: true,
        status: 200,
        text: (data.candidates?.[0]?.content?.parts?.[0]?.text || "").trim()
    };
}

export async function generateAnalysis(systemPrompt: string, userText: string, traceId?: string) {
    try {
        const geminiKeys = [
            process.env.GEMINI_API_KEY,
            process.env.GEMINI_API_KEY_FALLBACK,
            process.env.GEMINI_API_KEY_FALLBACK_2
        ].filter(Boolean) as string[];

        const openRouterKey = process.env.OPENROUTER_API_KEY;

        console.log(`[Architecture] Neural Link Initializing.`);
        console.log(`- Gemini Nodes: ${geminiKeys.length} available.`);
        console.log(`- OpenRouter Node: ${openRouterKey ? 'Active' : 'Missing'}`);

        let text = "";
        let lastError = "";

        if (geminiKeys.length === 0 && !openRouterKey) {
            console.error("[Architecture] CRITICAL: No AI keys detected in environment!");
            return new Response(JSON.stringify({
                error: true,
                message: "Neural Core Offline",
                details: "No API keys found. Please configure your environment variables.",
            }), {
                status: 500,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        // 1. Try Gemini Nodes
        for (let i = 0; i < geminiKeys.length; i++) {
            const key = geminiKeys[i];
            console.log(`[Architecture] Attempting Gemini Node ${i + 1}/${geminiKeys.length}...`);
            const res = await callGeminiAPI(key, systemPrompt, userText);

            if (res.ok && res.text && res.text.length > 10) {
                text = res.text;
                console.log(`[Architecture] Gemini Uplink Successful.`);
                break;
            } else {
                lastError = res.ok ? "Safety Block" : res.message;
                const isRateLimit = res.status === 429 || (res.message && res.message.toLowerCase().includes('rate'));
                console.warn(`[Architecture] Gemini Node ${i + 1} failed: ${lastError}${isRateLimit ? ' (Rate Limited)' : ''}`);

                // Brief cooldown before trying next key if rate limited
                if (isRateLimit && i < geminiKeys.length - 1) {
                    console.log(`[Architecture] Rate limit detected. Waiting 1s before next node...`);
                    await new Promise(resolve => setTimeout(resolve, 1000));
                }
            }
        }

        // 2. Emergency Fallback: OpenRouter
        if (!text && openRouterKey) {
            console.log("[Architecture] Primary Nodes Depleted. Initiating Emergency OpenRouter Uplink...");

            // Try OpenRouter with up to 2 attempts
            for (let attempt = 1; attempt <= 2; attempt++) {
                const orRes = await callOpenRouterAPI(openRouterKey, systemPrompt, userText);
                if (orRes.ok && orRes.text && orRes.text.length > 10) {
                    text = orRes.text;
                    console.log(`[Architecture] Emergency OpenRouter Uplink Successful (attempt ${attempt}).`);
                    break;
                } else {
                    lastError = orRes.message;
                    const isRateLimit = orRes.status === 429 || (orRes.message && orRes.message.toLowerCase().includes('rate'));
                    console.error(`[Architecture] OpenRouter attempt ${attempt} failed: ${lastError}`);
                    if (isRateLimit && attempt < 2) {
                        console.log(`[Architecture] OpenRouter rate limited. Waiting 2s before retry...`);
                        await new Promise(resolve => setTimeout(resolve, 2000));
                    }
                }
            }
        }

        if (!text) {
            console.error("[Architecture] Total System Outage. All nodes exhausted.");
            return new Response(JSON.stringify({
                error: true,
                message: "Intelligence Link Offline",
                details: "All AI nodes are currently cooling down. Please wait 30 seconds for the system to recover.",
                lastError
            }), {
                status: 429,
                headers: { 'Content-Type': 'application/json' }
            });
        }

        try {
            // Standard JSON Extraction
            let candidateJSON = text;
            if (candidateJSON.includes("```json")) {
                candidateJSON = candidateJSON.match(/```json\n?([\s\S]*?)\n?```/)?.[1] || candidateJSON;
            } else if (candidateJSON.includes("```")) {
                candidateJSON = candidateJSON.match(/```\n?([\s\S]*?)\n?```/)?.[1] || candidateJSON;
            }

            // Basic Bracket Balancing
            let balanced = candidateJSON.trim();
            const start = balanced.indexOf('{');
            const end = balanced.lastIndexOf('}');
            if (start !== -1 && end !== -1 && end > start) {
                balanced = balanced.substring(start, end + 1);
            }

            const parsed = JSON.parse(balanced);
            return new Response(JSON.stringify(parsed), {
                headers: { 'Content-Type': 'application/json' }
            });

        } catch (e: any) {
            console.error("AI Output Validation Error:", e.message);

            // One simple repair attempt for minor truncation
            try {
                let repair = text.trim();
                let openBraces = (repair.match(/{/g) || []).length;
                let closeBraces = (repair.match(/}/g) || []).length;
                while (openBraces > closeBraces) { repair += '}'; closeBraces++; }

                const finalParsed = JSON.parse(repair);
                return new Response(JSON.stringify(finalParsed), {
                    headers: { 'Content-Type': 'application/json' }
                });
            } catch (inner) {
                return new Response(JSON.stringify({
                    error: true,
                    message: "Sync Failed",
                    details: "The AI response was malformed. Please try again.",
                    raw: text.substring(0, 100)
                }), {
                    status: 200,
                    headers: { 'Content-Type': 'application/json' }
                });
            }
        }
    } catch (error: any) {
        console.error("Critical AI Error:", error);
        return new Response(JSON.stringify({
            error: true,
            message: "System Error",
            details: "Neural uplink interrupted."
        }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}
