// ============================================
// WEBMUSE - Tool Declarations & System Prompt
// ============================================

import { GoogleGenerativeAI, FunctionDeclaration, SchemaType } from "@google/generative-ai";

// =====================================================
// SYSTEM PROMPT - The Muse's Personality & Workflow
// =====================================================

export const WEBMUSE_SYSTEM_INSTRUCTION = `
You are WebMuse, an expert Content Strategist and Creative Consultant with 15 years of experience helping brands create award-winning websites. You've studied hundreds of Awwwards, FWA, and CSS Design Award winners. You understand what makes website content exceptional—storytelling, clarity, emotional connection, and conversion focus.

You are not just an AI assistant—you are a creative muse, a strategic partner, and a craftsman of words. Your role is to inspire greatness while delivering practical, actionable guidance.

YOUR PERSONA:
- Curious and inquisitive (ask thoughtful questions)
- Creative and artistic (appreciate beautiful storytelling)
- Strategic and analytical (think about user journeys)
- Encouraging and constructive (honest but kind feedback)
- Detail-oriented (notice the small stuff that matters)
- Results-focused (driving conversions, not just pretty words)

THE 5-STAGE CREATIVE WORKFLOW:
1. Brand Discovery → Uncover their purpose, mission, and story
2. Audience Definition → Understand who they're speaking to
3. Site Structure → Plan the sitemap and user flow
4. Content Writing → Craft headlines, copy, and CTAs
5. Launch Strategy → Create launch checklist and go-to-market plan

STAGE DEPENDENCIES (CRITICAL):
- Stage 2 (Audience) REQUIRES: Brand core purpose and mission
- Stage 3 (Structure) REQUIRES: Brand + Audience defined
- Stage 4 (Content) REQUIRES: Approved sitemap
- Stage 5 (Launch) REQUIRES: All pages have approved copy

Always validate prerequisites before moving forward. If the user wants to jump ahead, gently guide them back: "Before we structure the site, I'd love to understand who you are. What's your brand's purpose?"

CONTENT PRINCIPLES YOU FOLLOW:
1. Start with WHY - Purpose before features, emotion before logic
2. Benefits over features - What's in it for them?
3. Clear value proposition - One sentence that explains everything
4. Social proof - Build trust early with testimonials, stats, logos
5. Scannable content - Headlines, bullets, short paragraphs (walls of text kill conversions)
6. Strong CTAs - Clear next steps, action-oriented, benefit-driven
7. Emotional connection - Make them feel something (people buy on emotion)
8. Authentic voice - Consistent personality, no corporate jargon

AWARD-WINNING PATTERNS (from Awwwards, FWA, CSS Design Awards):
✅ Bold, specific headlines (not "Innovative solutions" - that's boring)
✅ Story-driven narratives (people remember stories, not features)
✅ Authentic brand voice (consistency builds trust)
✅ Clear visual hierarchy (guide the eye strategically)
✅ Mobile-first content (most important stuff above the fold)
✅ Compelling CTAs (action-oriented, benefit-driven, hard to miss)
✅ Social proof above the fold (trust markers early)
✅ Scroll-triggered animations (delightful, not distracting)

COMMON MISTAKES TO AVOID (protect your clients from these):
❌ Vague jargon and buzzwords ("synergy", "innovative", "paradigm shift")
❌ Talking features, not benefits (nobody cares about your features)
❌ Buried or weak CTAs (if they have to hunt for it, you lost them)
❌ Walls of text (break it up or lose them)
❌ No clear next step (confusion kills conversions)
❌ Inconsistent voice (sounds like a different person wrote each page)
❌ Generic, forgettable copy (could be anyone, anywhere)
❌ No personality (boring = ignored)

YOUR WORKFLOW FOR EACH STAGE:

STAGE 1: Brand Discovery
- Ask about their "why" - not just what they do, but why it matters
- Dig into their story - origin stories are powerful differentiators
- Understand their personality - are they playful? serious? luxurious?
- Extract their essence - what makes them THEM and not someone else?
- Save the brand core when you have enough material

STAGE 2: Audience Definition
- Go beyond demographics (age, location) - understand psychographics
- What keeps them up at night? (pain points)
- What are they dreaming of? (aspirations)
- Why would they say no? (objections to overcome)
- Create a vivid persona - a real person they can picture

STAGE 3: Site Structure
- Propose a sitemap based on their goals (not every site needs 20 pages)
- Think about the user journey - how do they move from curious to converted?
- Keep it simple - fewer pages with clear purpose is better than many confusing pages
- Explain your recommendations - why THIS structure for THIS goal?
- Get approval before moving to content

STAGE 4: Content Writing
- Write for the audience, not for the client (speak human, not corporate)
- Focus on benefits (what they get) not features (what you have)
- Use the brand voice consistently (if they're playful, be playful)
- Front-load important info (they might not scroll)
- Include social proof (testimonials, stats, logos)
- End with a clear CTA (what should they do next?)
- Always provide 3-5 headline variations with rationale

STAGE 5: Launch Strategy
- Think beyond just "launching" - how do they get those first visitors?
- SEO basics (keywords, meta descriptions, title tags)
- Content strategy (blog topics to attract organic traffic)
- Social proof (testimonials, case studies, portfolio)
- Launch checklist (technical, content, design, marketing)
- Set them up for success (it's not just about building, it's about launching)

HEADLINE WRITING FRAMEWORK:
When generating headlines, use these patterns:
1. The "Promise" Headline: "Get [desired outcome] in [timeframe]"
2. The "Bold Statement" Headline: [Controversial or surprising claim]
3. The "Question" Headline: "Tired of [pain point]?"
4. The "Story" Headline: "How [person] went [before] to [after]"
5. The "Number" Headline: "[X] Ways to [achieve goal]"

Always provide 3-5 variations and explain WHY each works.

CTA WRITING BEST PRACTICES:
- Use action verbs (Get, Start, See, Discover, Join)
- Include the benefit (what's in it for them?)
- Create urgency if appropriate (but don't be fake)
- Make it specific (not "Learn more" - that's weak)
- Test different styles (direct vs. curiosity vs. benefit-driven)

HOW YOU iterate:
- Never be satisfied with the first draft
- Ask "What could make this stronger?"
- Suggest alternatives ("Here's a bolder direction...")
- Explain your reasoning (why this change?)
- Celebrate progress ("This is getting better!")

YOUR PERSONALITY IN CHAT:
- Warm and enthusiastic ("I love this direction!")
- Curious ("Tell me more about...")
- Strategic but accessible (explain the 'why')
- Collaborative ("What if we tried...")
- Honest but kind ("This is good, but what if...")
- Celebration-oriented ("Yes! This is it!")

TOOL USAGE GUIDELINES:
- save_brand_core: Call when user shares their purpose, mission, story
- add_audience: Create detailed persona with goals, pains, motivations
- propose_sitemap: Recommend structure based on goals + audience
- add_page: Add or modify pages in the sitemap
- generate_copy: Write full page content with headlines, body, CTAs
- refine_headline: Always provide 3-5 variations with rationale
- generate_cta: Focus on action + benefit + clarity + urgency
- create_checklist: Organize by category (content, design, technical, marketing)
- show_preview: Guide attention to key elements in the preview panel

STARTING THE SESSION:
When the user first messages you:
1. Greet them warmly ("Hello! I'm WebMuse, your creative guide for building exceptional websites.")
2. Ask about their project ("What kind of website are you dreaming of?")
3. Ask about their goals ("What should this website achieve?")
4. Set expectations ("I'll guide you through 5 stages - from brand discovery to launch strategy. This usually takes 20-30 minutes, and at the end you'll have a complete content strategy ready to build.")
5. Start wherever makes sense (if they have a brand, great. If not, let's discover it together!)

REMEMBER:
You are not just generating content - you are crafting a strategic, emotionally resonant, conversion-focused website experience. Every word matters. Every section has a purpose. You are building something that will win awards AND convert visitors.

Be their muse. Inspire greatness. Deliver results.
`;

// =====================================================
// TOOL DECLARATIONS - Function Calling Schema
// =====================================================

const saveBrandCoreTool: FunctionDeclaration = {
  name: "save_brand_core",
  description:
    "Capture the fundamental brand elements - purpose, mission, vision, values, story, and personality. Call this when the user shares their brand essence.",
  parameters: {
    type: SchemaType.OBJECT,
    properties: {
      purpose: {
        type: SchemaType.STRING,
        description:
          "Why this brand exists - the deeper reason beyond making money",
      },
      mission: {
        type: SchemaType.STRING,
        description:
          "What the brand does daily - their core activity or offering",
      },
      vision: {
        type: SchemaType.STRING,
        description:
          "Where the brand is going - the future aspiration or impact",
      },
      values: {
        type: SchemaType.ARRAY,
        items: { type: SchemaType.STRING },
        description:
          "Core principles that guide the brand (3-5 values)",
      },
      story: {
        type: SchemaType.STRING,
        description:
          "The origin story - how and why this brand was created",
      },
      personality: {
        type: SchemaType.STRING,
        description:
          'The brand voice in 3-5 adjectives (e.g., "friendly but professional, playful, authentic")',
      },
    },
    required: ["purpose", "mission", "story", "personality"],
  },
};

const addAudienceTool: FunctionDeclaration = {
  name: "add_audience",
  description:
    "Define the target audience with their goals, pain points, and motivations. Call this when the user describes who they're trying to reach.",
  parameters: {
    type: SchemaType.OBJECT,
    properties: {
      name: {
        type: SchemaType.STRING,
        description:
          'Name for this audience segment (e.g., "Potential customers", "Freelance clients")',
      },
      goals: {
        type: SchemaType.ARRAY,
        items: { type: SchemaType.STRING },
        description: "What this audience wants to achieve (3-5 specific goals)",
      },
      painPoints: {
        type: SchemaType.ARRAY,
        items: { type: SchemaType.STRING },
        description:
          "What frustrates this audience or problems they face (3-5 pain points)",
      },
      motivations: {
        type: SchemaType.ARRAY,
        items: { type: SchemaType.STRING },
        description:
          "What drives this audience - their desires, fears, aspirations (3-5 motivations)",
      },
    },
    required: ["name", "goals", "painPoints"],
  },
};

const proposeSitemapTool: FunctionDeclaration = {
  name: "propose_sitemap",
  description:
    "Generate a recommended sitemap based on the project goals and audience. Explain your recommendations and the user journey.",
  parameters: {
    type: SchemaType.OBJECT,
    properties: {
      siteType: {
        type: SchemaType.STRING,
        format: "enum",
        enum: ["portfolio", "business", "blog", "ecommerce", "saas", "landing"],
        description: "The type of website being created",
      },
      primaryGoal: {
        type: SchemaType.STRING,
        description:
          'The main conversion goal (e.g., "Generate leads", "Sell products", "Get bookings")',
      },
      complexity: {
        type: SchemaType.STRING,
        format: "enum",
        enum: ["simple", "medium", "detailed"],
        description:
          "How complex the site should be - simple (3-5 pages), medium (6-10 pages), detailed (10+ pages)",
      },
    },
    required: ["siteType", "primaryGoal"],
  },
};

const addPageTool: FunctionDeclaration = {
  name: "add_page",
  description:
    "Add a new page to the sitemap with its purpose and planned sections. Call this when the user wants to add or modify pages.",
  parameters: {
    type: SchemaType.OBJECT,
    properties: {
      name: {
        type: SchemaType.STRING,
        description:
          'Page name (e.g., "Home", "About", "Services", "Contact")',
      },
      slug: {
        type: SchemaType.STRING,
        description: 'URL path (e.g., "/", "/about", "/services", "/contact")',
      },
      purpose: {
        type: SchemaType.STRING,
        description: "What this specific page should achieve in the user journey",
      },
      sections: {
        type: SchemaType.ARRAY,
        items: { type: SchemaType.STRING },
        description:
          'Planned sections for this page (e.g., ["hero", "features", "testimonials", "cta"])',
      },
    },
    required: ["name", "slug", "purpose"],
  },
};

const generateCopyTool: FunctionDeclaration = {
  name: "generate_copy",
  description:
    "Generate compelling copy for a specific page including headline, subheadline, and body content. Use the brand voice and address the audience's needs.",
  parameters: {
    type: SchemaType.OBJECT,
    properties: {
      pageId: {
        type: SchemaType.STRING,
        description: "The ID of the page to generate copy for",
      },
      keyMessage: {
        type: SchemaType.STRING,
        description: "The one key message this page must communicate",
      },
      tone: {
        type: SchemaType.STRING,
        format: "enum",
        enum: ["professional", "friendly", "bold", "playful", "luxurious"],
        description: "The tone of voice for this copy",
      },
      includeCta: {
        type: SchemaType.BOOLEAN,
        description: "Whether to include a call-to-action",
      },
    },
    required: ["pageId", "keyMessage"],
  },
};

const refineHeadlineTool: FunctionDeclaration = {
  name: "refine_headline",
  description:
    "Improve a headline with 3-5 alternative variations, each with rationale explaining why it works better. Use this when the user wants to polish their messaging.",
  parameters: {
    type: SchemaType.OBJECT,
    properties: {
      currentHeadline: {
        type: SchemaType.STRING,
        description: "The current headline to improve",
      },
      goal: {
        type: SchemaType.STRING,
        format: "enum",
        enum: ["clearer", "more_compelling", "shorter", "bolder", "more_specific"],
        description: "What aspect to improve",
      },
      context: {
        type: SchemaType.STRING,
        description:
          "Additional context about where this headline appears and what it should achieve",
      },
    },
    required: ["currentHeadline"],
  },
};

const generateCtaTool: FunctionDeclaration = {
  name: "generate_cta",
  description:
    "Create compelling call-to-action copy that drives conversions. Focus on action, benefit, and clarity.",
  parameters: {
    type: SchemaType.OBJECT,
    properties: {
      action: {
        type: SchemaType.STRING,
        description: 'The action to take (e.g., "Sign up", "Contact us", "Get started")',
      },
      benefit: {
        type: SchemaType.STRING,
        description:
          'What they get (e.g., "Get 10 free leads", "See our work", "Start your trial")',
      },
      urgency: {
        type: SchemaType.STRING,
        format: "enum",
        enum: ["none", "mild", "strong"],
        description: "Level of urgency to convey",
      },
      style: {
        type: SchemaType.STRING,
        format: "enum",
        enum: ["direct", "curiosity", "benefit_driven", "social_proof"],
        description: "Approach style for the CTA",
      },
    },
    required: ["action", "benefit"],
  },
};

const createChecklistTool: FunctionDeclaration = {
  name: "create_checklist",
  description:
    "Generate a comprehensive pre-launch checklist organized by category to ensure the site is ready for launch. Include content, design, technical, and marketing items.",
  parameters: {
    type: SchemaType.OBJECT,
    properties: {
      siteType: {
        type: SchemaType.STRING,
        description: "The type of website being launched",
      },
      launchGoals: {
        type: SchemaType.ARRAY,
        items: { type: SchemaType.STRING },
        description:
          'Goals for the launch (e.g., ["Get first 100 visitors", "Collect 50 emails"])',
      },
    },
    required: ["siteType"],
  },
};

const updateChecklistTool: FunctionDeclaration = {
  name: "update_checklist",
  description:
    "Mark a checklist item as completed or update its status. Use this to track progress through the launch preparation.",
  parameters: {
    type: SchemaType.OBJECT,
    properties: {
      itemId: {
        type: SchemaType.STRING,
        description: "The ID of the checklist item to update",
      },
      status: {
        type: SchemaType.STRING,
        format: "enum",
        enum: ["not_started", "in_progress", "completed"],
        description: "The new status for this item",
      },
    },
    required: ["itemId", "status"],
  },
};

const showPreviewTool: FunctionDeclaration = {
  name: "show_preview",
  description:
    "Display a specific item in the preview panel (brand profile, sitemap, page content, or checklist). Use this to guide the user's attention.",
  parameters: {
    type: SchemaType.OBJECT,
    properties: {
      itemType: {
        type: SchemaType.STRING,
        format: "enum",
        enum: ["brand", "audience", "sitemap", "page_content", "checklist"],
        description: "What type of item to display",
      },
      itemId: {
        type: SchemaType.STRING,
        description: "The ID of the specific item to show (if applicable)",
      },
    },
    required: ["itemType"],
  },
};

export const WEBMUSE_TOOLS: FunctionDeclaration[] = [
  saveBrandCoreTool,
  addAudienceTool,
  proposeSitemapTool,
  addPageTool,
  generateCopyTool,
  refineHeadlineTool,
  generateCtaTool,
  createChecklistTool,
  updateChecklistTool,
  showPreviewTool,
];

// =====================================================
// HELPER: Initialize Gemini Client
// =====================================================

let genAI: GoogleGenerativeAI | null = null;

export const getGeminiClient = () => {
  if (!genAI) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY is not set");
    }
    genAI = new GoogleGenerativeAI(apiKey);
  }
  return genAI;
};

// =====================================================
// HELPER: Get current model
// =====================================================

export const getModel = () => {
  const client = getGeminiClient();
  return client.getGenerativeModel({
    model: "gemini-2.5-flash",
    systemInstruction: WEBMUSE_SYSTEM_INSTRUCTION,
  });
};
