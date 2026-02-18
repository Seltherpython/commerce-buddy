
# The Commerce Buddy (BrandDNA)

Use the most advanced and complete AI tools available today to hunt, analyze and sell your products!

## 🚀 Features

- **Market Architect**: Deep-dive market research and analysis.
- **Trend Architect**: Hunt for trending products and market gaps.
- **Idea Architect**: Brainstorm new project ideas tailored to your profile.
- **Brand Architect**: Generate comprehensive brand identities.
- **Script Architect**: Create viral video scripts for TikTok and Reels.
- **Ad Architect**: Design high-converting ad copy and strategies.
- **Email Architect**: Build complete email marketing campaigns.
- **Content Architect**: Plan your social media content calendar.
- **Talent Architect**: Generate briefs for hiring freelancers.

## 🛠️ Setup & Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd brand-dna
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Environment Configuration:**
    Create a `.env.local` file in the root directory and add the following keys:
    ```env
    NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
    NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY=your_supabase_key
    OPENROUTER_API_KEY=your_openrouter_api_key
    ```

4.  **Run Development Server:**
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) with your browser.

## 🏗️ Production Build

To build the application for production:

```bash
npm run build
```

This will generate an optimized build in the `.next` folder. You can then run `npm start` to launch the production server.

## 🧩 Architecture

- **Framework**: Next.js 15+ (App Router)
- **Styling**: Tailwind CSS
- **AI Integration**: Vercel AI SDK with OpenRouter (Meta Llama 3.2)
- **Database/Auth**: Supabase
- **Search**: DuckDuckGo API (via `ts-duckduckgo-search`)
