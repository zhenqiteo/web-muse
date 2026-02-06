// ============================================
// WEBMUSE - Execute Tool API Route
// ============================================

import { NextRequest, NextResponse } from "next/server";

export const runtime = "edge";

interface ExecuteToolRequest {
  toolName: string;
  args: Record<string, unknown>;
  projectState: {
    brandCore?: unknown;
    audience?: unknown;
    sitemap?: unknown;
    pages?: unknown[];
    pageContent?: unknown[];
    launchChecklist?: unknown[];
    status?: string;
  };
}

export async function POST(req: NextRequest) {
  try {
    const { toolName, args, projectState }: ExecuteToolRequest = await req.json();

    // Execute the tool and return state updates
    const result = await executeTool(toolName, args, projectState);

    return NextResponse.json(result);
  } catch (error) {
    console.error("Execute tool error:", error);
    return NextResponse.json(
      {
        error: "Failed to execute tool",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}

// =====================================================
// TOOL EXECUTORS
// =====================================================

async function executeTool(
  toolName: string,
  args: Record<string, unknown>,
  projectState: ExecuteToolRequest["projectState"]
) {
  switch (toolName) {
    case "save_brand_core":
      return executeSaveBrandCore(args);

    case "add_audience":
      return executeAddAudience(args);

    case "propose_sitemap":
      return executeProposeSitemap(args);

    case "add_page":
      return executeAddPage(args);

    case "generate_copy":
      return executeGenerateCopy(args, projectState);

    case "refine_headline":
      return executeRefineHeadline(args);

    case "generate_cta":
      return executeGenerateCta(args);

    case "create_checklist":
      return executeCreateChecklist(args);

    case "update_checklist":
      return executeUpdateChecklist(args, projectState);

    case "show_preview":
      return executeShowPreview(args);

    default:
      throw new Error(`Unknown tool: ${toolName}`);
  }
}

// -----------------------------------------------------
// Tool 1: Save Brand Core
// -----------------------------------------------------

function executeSaveBrandCore(args: Record<string, unknown>) {
  const { purpose, mission, vision, values, story, personality } = args;

  // Validate required fields
  if (!purpose || !mission || !story || !personality) {
    throw new Error("Missing required fields for brand core");
  }

  return {
    toolName: "save_brand_core",
    success: true,
    stateUpdate: {
      brandCore: {
        purpose: String(purpose),
        mission: String(mission),
        vision: vision ? String(vision) : undefined,
        values: values ? (Array.isArray(values) ? values.map(String) : []) : [],
        story: String(story),
        personality: String(personality),
      },
      nextStage: "defining_audience",
    },
    message: "✅ Brand core saved! Your brand essence is captured.",
  };
}

// -----------------------------------------------------
// Tool 2: Add Audience
// -----------------------------------------------------

function executeAddAudience(args: Record<string, unknown>) {
  const { name, goals, painPoints, motivations } = args;

  if (!name || !goals || !painPoints) {
    throw new Error("Missing required fields for audience");
  }

  return {
    toolName: "add_audience",
    success: true,
    stateUpdate: {
      audience: {
        id: crypto.randomUUID(),
        name: String(name),
        goals: Array.isArray(goals) ? goals.map(String) : [],
        painPoints: Array.isArray(painPoints) ? painPoints.map(String) : [],
        motivations: motivations ? (Array.isArray(motivations) ? motivations.map(String) : []) : [],
      },
      nextStage: "structuring_site",
    },
    message: `✅ Audience "${name}" defined! I now understand who you're speaking to.`,
  };
}

// -----------------------------------------------------
// Tool 3: Propose Sitemap
// -----------------------------------------------------

function executeProposeSitemap(args: Record<string, unknown>) {
  const { siteType, primaryGoal, complexity = "simple" } = args;

  if (!siteType || !primaryGoal) {
    throw new Error("Missing required fields for sitemap");
  }

  // Generate default sitemap based on site type
  const defaultPages = generateDefaultPages(String(siteType), String(complexity));

  return {
    toolName: "propose_sitemap",
    success: true,
    stateUpdate: {
      sitemap: {
        siteType: String(siteType),
        primaryGoal: String(primaryGoal),
        userFlow: defaultPages.slice(0, 3).map((p) => p.name),
      },
      pages: defaultPages,
      nextStage: "writing_content",
    },
    message: `✅ Sitemap proposed! Here's your site structure for a ${siteType} site.`,
  };
}

function generateDefaultPages(
  siteType: string,
  complexity: string
): Array<{ id: string; name: string; slug: string; purpose: string; sections: string[] }> {
  const pagesMap: Record<string, unknown[]> = {
    portfolio: [
      {
        id: crypto.randomUUID(),
        name: "Home",
        slug: "/",
        purpose: "Introduce your brand and showcase your best work",
        sections: ["hero", "featured-work", "about-preview", "contact"],
      },
      {
        id: crypto.randomUUID(),
        name: "Work",
        slug: "/work",
        purpose: "Display detailed case studies of your projects",
        sections: ["project-grid", "case-studies", "testimonials"],
      },
      {
        id: crypto.randomUUID(),
        name: "About",
        slug: "/about",
        purpose: "Share your story, process, and values",
        sections: ["bio", "philosophy", "process", "values"],
      },
      {
        id: crypto.randomUUID(),
        name: "Services",
        slug: "/services",
        purpose: "Explain what you offer and how you work",
        sections: ["services-list", "process", "pricing"],
      },
      {
        id: crypto.randomUUID(),
        name: "Contact",
        slug: "/contact",
        purpose: "Make it easy for potential clients to reach you",
        sections: ["contact-form", "email", "social-links"],
      },
    ],
    business: [
      {
        id: crypto.randomUUID(),
        name: "Home",
        slug: "/",
        purpose: "Communicate your value proposition immediately",
        sections: ["hero", "benefits", "social-proof", "cta"],
      },
      {
        id: crypto.randomUUID(),
        name: "About",
        slug: "/about",
        purpose: "Build trust with your company story",
        sections: ["company-story", "team", "values"],
      },
      {
        id: crypto.randomUUID(),
        name: "Services",
        slug: "/services",
        purpose: "Detail your offerings",
        sections: ["services-overview", "service-detail", "pricing"],
      },
      {
        id: crypto.randomUUID(),
        name: "Contact",
        slug: "/contact",
        purpose: "Convert visitors into leads",
        sections: ["contact-form", "location", "hours"],
      },
    ],
    saas: [
      {
        id: crypto.randomUUID(),
        name: "Home",
        slug: "/",
        purpose: "Explain your product and drive signups",
        sections: ["hero", "features", "pricing", "cta"],
      },
      {
        id: crypto.randomUUID(),
        name: "Features",
        slug: "/features",
        purpose: "Deep dive into product capabilities",
        sections: ["feature-grid", "use-cases", "demo-cta"],
      },
      {
        id: crypto.randomUUID(),
        name: "Pricing",
        slug: "/pricing",
        purpose: "Clear pricing to drive conversions",
        sections: ["plans", "faq", "comparison"],
      },
      {
        id: crypto.randomUUID(),
        name: "Contact",
        slug: "/contact",
        purpose: "Support and sales inquiries",
        sections: ["contact-form", "support-links"],
      },
    ],
    landing: [
      {
        id: crypto.randomUUID(),
        name: "Home",
        slug: "/",
        purpose: "Single page with all key information",
        sections: ["hero", "problem", "solution", "features", "testimonials", "pricing", "cta"],
      },
    ],
    blog: [
      {
        id: crypto.randomUUID(),
        name: "Home",
        slug: "/",
        purpose: "Welcome visitors and highlight latest content",
        sections: ["hero", "featured-posts", "about", "newsletter"],
      },
      {
        id: crypto.randomUUID(),
        name: "Blog",
        slug: "/blog",
        purpose: "Display all blog posts",
        sections: ["post-grid", "categories", "newsletter"],
      },
      {
        id: crypto.randomUUID(),
        name: "About",
        slug: "/about",
        purpose: "Author bio and blog mission",
        sections: ["bio", "topics", "contact"],
      },
    ],
    ecommerce: [
      {
        id: crypto.randomUUID(),
        name: "Home",
        slug: "/",
        purpose: "Showcase products and drive sales",
        sections: ["hero", "featured-products", "categories", "testimonials"],
      },
      {
        id: crypto.randomUUID(),
        name: "Shop",
        slug: "/shop",
        purpose: "Display all products",
        sections: ["product-grid", "filters", "sort"],
      },
      {
        id: crypto.randomUUID(),
        name: "About",
        slug: "/about",
        purpose: "Brand story and values",
        sections: ["story", "values", "team"],
      },
      {
        id: crypto.randomUUID(),
        name: "Contact",
        slug: "/contact",
        purpose: "Customer service and inquiries",
        sections: ["contact-form", "faq", "policies"],
      },
    ],
  };

  return (pagesMap[siteType] || pagesMap.business).map((p: unknown) => {
    const page = p as { id: string; name: string; slug: string; purpose: string; sections: string[] };
    return {
      ...page,
      id: crypto.randomUUID(),
    };
  });
}

// -----------------------------------------------------
// Tool 4: Add Page
// -----------------------------------------------------

function executeAddPage(args: Record<string, unknown>) {
  const { name, slug, purpose, sections } = args;

  if (!name || !slug || !purpose) {
    throw new Error("Missing required fields for page");
  }

  return {
    toolName: "add_page",
    success: true,
    stateUpdate: {
      pageToAdd: {
        id: crypto.randomUUID(),
        name: String(name),
        slug: String(slug),
        purpose: String(purpose),
        sections: sections ? (Array.isArray(sections) ? sections.map(String) : []) : [],
      },
    },
    message: `✅ Page "${name}" added to your sitemap!`,
  };
}

// -----------------------------------------------------
// Tool 5: Generate Copy
// -----------------------------------------------------

function executeGenerateCopy(args: Record<string, unknown>, projectState: ExecuteToolRequest["projectState"]) {
  const { pageId, keyMessage, tone = "professional", includeCta = true } = args;

  if (!pageId || !keyMessage) {
    throw new Error("Missing required fields for copy generation");
  }

  // Find the page
  const page = projectState.pages?.find((p: unknown) => (p as { id: string }).id === pageId);
  const pageName = page ? (page as { name: string }).name : "Page";

  return {
    toolName: "generate_copy",
    success: true,
    stateUpdate: {
      pageContentToAdd: {
        id: crypto.randomUUID(),
        pageId: String(pageId),
        headline: `[Headline for ${pageName}]`,
        subheadline: String(keyMessage),
        body: `[Body copy for ${pageName} will be generated here based on brand voice and audience needs...]`,
        cta: includeCta ? {
          text: "Learn More",
          style: "primary",
          destination: "#",
        } : undefined,
        status: "draft",
      },
    },
    message: `✅ Copy draft generated for "${pageName}"! Review and let me know if you'd like any refinements.`,
  };
}

// -----------------------------------------------------
// Tool 6: Refine Headline
// -----------------------------------------------------

function executeRefineHeadline(args: Record<string, unknown>) {
  const { currentHeadline, goal = "more_compelling", context } = args;

  if (!currentHeadline) {
    throw new Error("Missing current headline");
  }

  // Generate variations (in real implementation, AI would generate these)
  const variations: string[] = [
    `"${currentHeadline}" - refined for ${goal}`,
    `Alternative 1: More ${goal} version`,
    `Alternative 2: Another approach`,
  ];

  return {
    toolName: "refine_headline",
    success: true,
    data: {
      variations,
      currentHeadline: String(currentHeadline),
      goal: String(goal),
    },
    message: `✅ Here are ${variations.length} headline variations with different approaches. Which resonates with you?`,
  };
}

// -----------------------------------------------------
// Tool 7: Generate CTA
// -----------------------------------------------------

function executeGenerateCta(args: Record<string, unknown>) {
  const { action, benefit, urgency = "mild", style = "benefit_driven" } = args;

  if (!action || !benefit) {
    throw new Error("Missing required fields for CTA");
  }

  const ctaTexts: string[] = [
    `${String(action)} - ${String(benefit)}`,
    `${String(action)} now to ${String(benefit).toLowerCase()}`,
    `Ready to ${String(action).toLowerCase()}? ${String(benefit)}`,
  ];

  return {
    toolName: "generate_cta",
    success: true,
    data: {
      ctas: ctaTexts,
      recommended: ctaTexts[0],
      action: String(action),
      benefit: String(benefit),
    },
    message: `✅ Generated ${ctaTexts.length} CTA options! Pick the one that feels right for your brand.`,
  };
}

// -----------------------------------------------------
// Tool 8: Create Checklist
// -----------------------------------------------------

function executeCreateChecklist(args: Record<string, unknown>) {
  const { siteType = "website", launchGoals = [] } = args;

  const baseChecklist = [
    { id: crypto.randomUUID(), task: "Define meta titles and descriptions", category: "technical", completed: false },
    { id: crypto.randomUUID(), task: "Set up Google Analytics", category: "technical", completed: false },
    { id: crypto.randomUUID(), task: "Test all forms and CTAs", category: "technical", completed: false },
    { id: crypto.randomUUID(), task: "Check mobile responsiveness", category: "design", completed: false },
    { id: crypto.randomUUID(), task: "Proofread all content", category: "content", completed: false },
    { id: crypto.randomUUID(), task: "Add social media links", category: "marketing", completed: false },
    { id: crypto.randomUUID(), task: "Create favicon", category: "design", completed: false },
    { id: crypto.randomUUID(), task: "Set up 404 page", category: "technical", completed: false },
    { id: crypto.randomUUID(), task: "Test cross-browser compatibility", category: "technical", completed: false },
    { id: crypto.randomUUID(), task: "Prepare launch announcement", category: "marketing", completed: false },
  ];

  return {
    toolName: "create_checklist",
    success: true,
    stateUpdate: {
      launchChecklist: baseChecklist,
      nextStage: "ready",
    },
    message: `✅ Launch checklist created! ${baseChecklist.length} items to complete before going live.`,
  };
}

// -----------------------------------------------------
// Tool 9: Update Checklist
// -----------------------------------------------------

function executeUpdateChecklist(args: Record<string, unknown>, projectState: ExecuteToolRequest["projectState"]) {
  const { itemId, status } = args;

  if (!itemId || !status) {
    throw new Error("Missing required fields for checklist update");
  }

  return {
    toolName: "update_checklist",
    success: true,
    stateUpdate: {
      checklistItemUpdate: {
        itemId: String(itemId),
        completed: status === "completed",
      },
    },
    message: `✅ Checklist item updated to ${status}!`,
  };
}

// -----------------------------------------------------
// Tool 10: Show Preview
// -----------------------------------------------------

function executeShowPreview(args: Record<string, unknown>) {
  const { itemType, itemId } = args;

  if (!itemType) {
    throw new Error("Missing item type for preview");
  }

  return {
    toolName: "show_preview",
    success: true,
    stateUpdate: {
      selectedPreview: String(itemType),
      selectedItemId: itemId ? String(itemId) : null,
    },
    message: null, // Silent update, no message needed
  };
}
