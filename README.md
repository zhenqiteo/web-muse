# WebMuse – AI-Powered Creative Website Consultant

> **Built for creative professionals who need strategic website content**

Creating website content is hard. Agencies are expensive ($5K-$50K), freelancers are hit-or-miss, and DIY tools lack strategic depth.

**That's why we built WebMuse.** An AI-powered creative consultant that guides you through a proven 5-stage workflow to craft strategic, award-winning website content—from brand discovery to launch strategy.

---

## Table of Contents

- [Features](#features)
- [The 5-Stage Workflow](#the-5-stage-workflow)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Known Issues](#known-issues)

---

## Features

- **Chat-based Interface** – Natural conversation with your AI muse
- **5-Stage Creative Workflow** – Guided progression with clear stage dependencies
- **10 Built-in Tools** – For brand core, audience, sitemap, copy generation, CTAs, and more
- **State Persistence** – Progress saved automatically in localStorage
- **Progress Tracking** – Visual checklist showing your journey
- **Preview Panel** – See your brand profile, sitemap, and copy come to life
- **Award-Winning Patterns** – Muse knows what wins on Awwwards, FWA, and CSS Design Awards

---

## The 5-Stage Workflow

WebMuse follows a proven creative workflow with clear stage dependencies:

| Stage | Description | Dependencies |
|-------|-------------|--------------|
| **1. Brand Discovery** | Uncover purpose, mission, story, and personality | — |
| **2. Audience Definition** | Understand goals, pain points, motivations | Brand core |
| **3. Site Structure** | Plan sitemap and user flow | Brand + Audience |
| **4. Content Writing** | Craft headlines, copy, and CTAs that convert | Approved sitemap |
| **5. Launch Strategy** | Create launch checklist and go-to-market plan | All pages have copy |

---

## Tech Stack

| Technology | Use Case |
|------------|----------|
| **Next.js 16** | App Router framework |
| **TypeScript** | Type-safe development |
| **Google Gemini 2.5 Flash** | AI agent with function calling |
| **Zustand** | State management with persistence |
| **Tailwind CSS 4** | Utility-first styling |
| **Lucide React** | Icon library |

---

## Getting Started

### Prerequisites

- Node.js 18+
- Google AI API Key ([Get one free](https://aistudio.google.com/app/apikey))

### Quick Start

```bash
# Clone the repository
git clone <your-repo-url>
cd web-muse

# Install dependencies
npm install

# Copy environment file and add your API key
cp .env.local.example .env.local
# Edit .env.local and add your GEMINI_API_KEY

# Run development server (runs on port 3001)
npm run dev
```

Visit `http://localhost:3001` to start your journey with WebMuse.

### Environment Variables

```bash
# Required: Google Gemini API Key
GEMINI_API_KEY=your_gemini_api_key_here
```

---

## Project Structure

```
web-muse/
├── app/
│   ├── api/
│   │   ├── chat/route.ts           # Main agent endpoint (Gemini)
│   │   └── execute-tool/route.ts   # Tool execution & state updates
│   ├── layout.tsx                  # Root layout
│   └── page.tsx                    # Main UI (3-panel layout)
├── components/
│   ├── chat/
│   │   ├── chat-interface.tsx     # Chat input + messages display
│   │   └── message-bubble.tsx     # Individual message component
│   └── panel/
│       ├── progress-panel.tsx     # Stage progress tracking
│       └── preview-panel.tsx      # Brand, sitemap, copy preview
├── lib/
│   ├── types.ts                   # TypeScript types
│   ├── store.ts                   # Zustand store with persist
│   └── webmuse-tools.ts          # Tool declarations + system prompt
├── docs/
│   └── PRD.md                     # Product Requirements Document
├── .env.local.example             # Environment template
└── README.md                      # This file
```

---

## Tool Reference

| Tool | Description |
|------|-------------|
| `save_brand_core` | Capture purpose, mission, vision, values, story, personality |
| `add_audience` | Define target audience with goals, pain points, motivations |
| `propose_sitemap` | Generate recommended sitemap based on goals and audience |
| `add_page` | Add or modify pages in the sitemap |
| `generate_copy` | Write page content with headlines, body, CTAs |
| `refine_headline` | Get 3-5 headline variations with rationale |
| `generate_cta` | Create conversion-focused call-to-action copy |
| `create_checklist` | Generate pre-launch checklist by category |
| `update_checklist` | Mark checklist items as completed |
| `show_preview` | Display specific item in preview panel |

---

## Known Issues

- **Content Writing Stage**: The `generate_copy` tool currently saves only the `keyMessage` field. The full content fields (`headline`, `subheadline`, `body`, `cta`) are placeholder values. This will be addressed in an upcoming update.

---

## License

This project is licensed under the MIT License.

---

## Acknowledgments

- Inspired by the **Neuroflix AI Video Director** framework
- Content patterns from **Awwwards**, **FWA**, and **CSS Design Awards** winners
- Built with **Google Gemini** API

---

<p align="center">
  <b>WebMuse</b> – Be their muse. Inspire greatness. Deliver results.
</p>
