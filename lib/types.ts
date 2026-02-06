// ============================================
// WEBMUSE - Core Types
// ============================================

// Project Status - tracks the 5-stage workflow
export type ProjectStatus =
  | "discovering_brand" // Stage 1: Who are you?
  | "defining_audience" // Stage 2: Who are you talking to?
  | "structuring_site" // Stage 3: How should it flow?
  | "writing_content" // Stage 4: What should we say?
  | "planning_launch" // Stage 5: Ready to go live?
  | "ready"; // All set!

// Main Project Entity
export type Project = {
  id: string;
  name: string;
  createdAt: number;
  updatedAt: number;

  // Stage 1: Brand Discovery
  brandCore: BrandCore | null;

  // Stage 2: Audience Definition
  audience: Audience | null;

  // Stage 3: Site Structure
  sitemap: Sitemap | null;
  pages: SitemapPage[];

  // Stage 4: Content Writing
  pageContent: PageContent[];

  // Stage 5: Launch Strategy
  launchChecklist: LaunchChecklistItem[];

  status: ProjectStatus;
};

// Stage 1: Brand Core
export type BrandCore = {
  purpose: string; // Why you exist
  mission: string; // What you do daily
  vision?: string; // Where you're going
  values: string[]; // Core principles
  story: string; // Your origin story
  personality: string; // Your brand voice
};

// Stage 2: Audience
export type Audience = {
  id: string;
  name: string; // "Potential customers"
  demographics?: {
    age_range?: string;
    role?: string;
    industry?: string;
  };
  goals: string[]; // What they want to achieve
  painPoints: string[]; // What frustrates them
  motivations: string[]; // What drives them
};

// Stage 3: Sitemap
export type Sitemap = {
  siteType: "portfolio" | "business" | "blog" | "ecommerce" | "saas" | "landing";
  primaryGoal: string; // "Generate leads"
  userFlow: string[]; // ["Home → About → Contact"]
};

export type SitemapPage = {
  id: string;
  name: string; // "Home", "About"
  slug: string; // "/", "/about"
  purpose: string; // What this page achieves
  sections: string[]; // ["hero", "features", "cta"]
};

// Stage 4: Page Content
export type PageContent = {
  id: string;
  pageId: string; // References SitemapPage.id
  headline: string;
  subheadline: string;
  body: string;
  cta: CTA;
  status: "draft" | "approved";
};

export type CTA = {
  text: string; // "Get Started"
  style: "primary" | "secondary";
  destination: string; // Where it goes
};

// Stage 5: Launch Checklist
export type LaunchChecklistItem = {
  id: string;
  task: string;
  category: "content" | "design" | "technical" | "marketing";
  completed: boolean;
};

// Chat Message Types
export type ChatMessage = {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  timestamp: number;
  toolCalls?: ToolCall[];
};

export type ToolCall = {
  id: string;
  name: string;
  args: Record<string, unknown>;
  status: "pending" | "executed" | "failed";
  result?: unknown;
};

// Stage Progress for UI
export type StageProgress = {
  stage: string;
  label: string;
  status: "pending" | "in_progress" | "completed";
  icon: string;
};

// Store State
export type WebMuseState = {
  // Project state
  project: Project;

  // Chat messages
  messages: ChatMessage[];

  // UI state
  selectedPreview: "brand" | "audience" | "sitemap" | "page_content" | "checklist";
  selectedItemId: string | null;

  // Loading states
  isProcessing: boolean;
};

// Store Actions
export type WebMuseActions = {
  // Project actions
  setProject: (project: Project) => void;
  updateProject: (updates: Partial<Project>) => void;

  // Brand actions
  setBrandCore: (brandCore: BrandCore) => void;

  // Audience actions
  setAudience: (audience: Audience) => void;

  // Sitemap actions
  setSitemap: (sitemap: Sitemap) => void;
  addPage: (page: SitemapPage) => void;
  updatePage: (pageId: string, updates: Partial<SitemapPage>) => void;
  removePage: (pageId: string) => void;

  // Content actions
  setPageContent: (content: PageContent) => void;
  updatePageContent: (contentId: string, updates: Partial<PageContent>) => void;

  // Checklist actions
  setLaunchChecklist: (items: LaunchChecklistItem[]) => void;
  toggleChecklistItem: (itemId: string) => void;

  // Chat actions
  addMessage: (message: ChatMessage) => void;
  updateMessage: (messageId: string, updates: Partial<ChatMessage>) => void;
  clearMessages: () => void;

  // UI actions
  setSelectedPreview: (preview: WebMuseState["selectedPreview"]) => void;
  setSelectedItemId: (itemId: string | null) => void;
  setProcessing: (isProcessing: boolean) => void;

  // Stage progression
  advanceStage: () => void;

  // Reset
  resetProject: () => void;
};

// Helper: Create default project
export const createDefaultProject = (): Project => ({
  id: crypto.randomUUID(),
  name: "My Website",
  createdAt: Date.now(),
  updatedAt: Date.now(),
  brandCore: null,
  audience: null,
  sitemap: null,
  pages: [],
  pageContent: [],
  launchChecklist: [],
  status: "discovering_brand",
});

// Helper: Get stage from project status
export const getStageNumber = (status: ProjectStatus): number => {
  const stages: Record<ProjectStatus, number> = {
    discovering_brand: 1,
    defining_audience: 2,
    structuring_site: 3,
    writing_content: 4,
    planning_launch: 5,
    ready: 6,
  };
  return stages[status];
};
