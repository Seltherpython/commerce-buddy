import { generateAnalysis } from '@/lib/ai-helper';
import { AGENT_PROMPTS } from '@/lib/prompts';

export async function POST(req: Request) {
    const { text } = await req.json();
    return generateAnalysis(AGENT_PROMPTS.freelancer, text);
}
