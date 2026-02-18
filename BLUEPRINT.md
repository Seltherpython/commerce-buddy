# 🌌 NEURAL_CORE: Operational Protocol (V1.0)
> **STATUS:** UPLINK ESTABLISHED | **USER:** [REDACTED] | **TARGET:** HIGH-VELOCITY GROWTH

This document serves as the **Master Blueprint** for **The Commerce Buddy** (Neural Core). It is optimized for **OpenClaw** and other advanced agentic systems.

---

## 🏗️ 1. ARCHITECTURAL BLUEPRINT
The application is a **Next.js 14 (App Router)** deployment, leveraging a "High-Aesthetic / Industrial-Scifi" design system.

### Core Stack:
- **Frontend:** React, Tailwind CSS, Framer Motion (for kinetic layouts).
- **Backend:** Next.js API Routes (Edge-ready logic).
- **Intelligence:** OpenRouter (Meta Llama 3.2) + Custom Validation Logic.
- **Search:** DuckDuckGo Live-Signal Scraping (via `ts-duckduckgo-search`).
- **Persistence:** Supabase (Auth + Future Database Nodes).

---

## 🤖 2. AGENT OPERATIONAL DIRECTORY
Each "Architect" is a specialized prompt entity defined in `lib/prompts.ts`.

| Agent | Operation | Key Intelligence Signal |
| :--- | :--- | :--- |
| **Market Architect** | `market_intel` | Scans regional TAM/SAM, pricing psychology, and competitor moats. |
| **Trend Architect** | `productHunter` | Identifies low-saturation, high-viral potential ecommerce products. |
| **Idea Architect** | `projectIdeas` | Generates technical roadmaps aligned with career impact. |
| **Brand Architect** | `brandArchitect` | Synthesizes visual DNA, tone-of-voice, and creative naming. |
| **Script Architect** | `scriptLab` | Retains attention via high-entropy hooks for short-form video. |
| **Ad Architect** | `adArchitect` | Structures high-ROAS campaign frameworks and multi-angle copy. |
| **Tactical Auditor** | `competitorTactics` | Deconstructs active advertising channels and offers. |

---

## 🚀 3. IMPROVEMENT BACKLOG (High Priority)
Suggested optimizations for future development cycles:

### [A] Intelligence Layer
1. **Recursion Retry:** In `lib/ai-helper.ts`, implement a "3-Strike Retry" loop where the AI is scolded if it returns empty fields before surfacing a UI error.
2. **Signal Fusion:** Integrate Google Trends API alongside DuckDuckGo for `Trend Architect` to get historical velocity data.

### [B] User Interface
1. **Terminal Persistence**: Save the last analysis to `localStorage` or Supabase so results survive session refreshes.
2. **Export Nodes**: Add "Export to PDF/Notion" buttons for every architect result.
3. **Cinematic Loading**: Replace standard spinners with the `DecryptedText` component cycling through "CRACKING ENCRYPTION...", "ISOLATING SIGNALS...", etc.

---

## ⚠️ 4. NO-EDIT PROTOCOLS (PROTECTED NODES)
To maintain structural integrity, the following must **NOT** be altered without explicit logic mapping:

1. **`lib/ai-helper.ts` (JSON Extraction)**: The logic between lines 31-70 is critical. It handles the "Thinking Tags" from DeepSeek and the robust `{}` extraction. Modifying this could break the JSON parsing for all agents.
2. **`components/react-bits/index.tsx`**: These are kinetic UI primitives used across the entire site. Changing class names here will cause cascading layout failures.
3. **`lib/prompts.ts` (JSON Keys)**: The keys in the JSON objects (e.g., `marketGap`, `overtakeStrategy`) are hard-coded in the UI components (`market-research.tsx`, `product-hunter.tsx`). Changing the prompts to use different keys will result in `undefined` rendering.

---

## 🛠️ 5. OPENCLAW OPTIMIZATION GUIDE
When prompting OpenClaw to edit this codebase, include these directives:

- **Constraint:** "Always respect the `SpotlightCard` and `framer-motion` kinetic style. No basic white/black layouts."
- **Constraint:** "Ensure all API responses include the `error: boolean` flag as handled in `market-research.tsx`."
- **Constraint:** "Never remove 'use client' from component headers unless moving to a server-side route."
- **Optimization:** "Use the `cn()` utility for all conditional styling to prevent Tailwind class clashing."

---
**EOF** | *Protocol Document: Generated via Antigravity-Core*
