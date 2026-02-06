// ============================================
// WEBMUSE - Zustand Store with Persistence
// ============================================

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  Project,
  ChatMessage,
  BrandCore,
  Audience,
  Sitemap,
  SitemapPage,
  PageContent,
  LaunchChecklistItem,
} from "./types";
import { createDefaultProject } from "./types";

type WebMuseStore = {
  // State
  project: Project;
  messages: ChatMessage[];
  selectedPreview: "brand" | "audience" | "sitemap" | "page_content" | "checklist";
  selectedItemId: string | null;
  isProcessing: boolean;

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
  setSelectedPreview: (
    preview: "brand" | "audience" | "sitemap" | "page_content" | "checklist"
  ) => void;
  setSelectedItemId: (itemId: string | null) => void;
  setProcessing: (isProcessing: boolean) => void;

  // Stage progression
  advanceStage: () => void;

  // Reset
  resetProject: () => void;
};

export const useWebMuseStore = create<WebMuseStore>()(
  persist(
    (set, get) => ({
      // Initial state
      project: createDefaultProject(),
      messages: [],
      selectedPreview: "brand",
      selectedItemId: null,
      isProcessing: false,

      // Project actions
      setProject: (project) => set({ project }),

      updateProject: (updates) =>
        set((state) => ({
          project: { ...state.project, ...updates, updatedAt: Date.now() },
        })),

      // Brand actions
      setBrandCore: (brandCore) =>
        set((state) => ({
          project: {
            ...state.project,
            brandCore,
            updatedAt: Date.now(),
            status: state.project.audience
              ? state.project.status
              : "defining_audience",
          },
        })),

      // Audience actions
      setAudience: (audience) =>
        set((state) => ({
          project: {
            ...state.project,
            audience,
            updatedAt: Date.now(),
            status: state.project.sitemap
              ? state.project.status
              : "structuring_site",
          },
        })),

      // Sitemap actions
      setSitemap: (sitemap) =>
        set((state) => ({
          project: {
            ...state.project,
            sitemap,
            updatedAt: Date.now(),
            status: "writing_content",
          },
        })),

      addPage: (page) =>
        set((state) => ({
          project: {
            ...state.project,
            pages: [...state.project.pages, page],
            updatedAt: Date.now(),
          },
        })),

      updatePage: (pageId, updates) =>
        set((state) => ({
          project: {
            ...state.project,
            pages: state.project.pages.map((p) =>
              p.id === pageId ? { ...p, ...updates } : p
            ),
            updatedAt: Date.now(),
          },
        })),

      removePage: (pageId) =>
        set((state) => ({
          project: {
            ...state.project,
            pages: state.project.pages.filter((p) => p.id !== pageId),
            updatedAt: Date.now(),
          },
        })),

      // Content actions
      setPageContent: (content) =>
        set((state) => ({
          project: {
            ...state.project,
            pageContent: [...state.project.pageContent, content],
            updatedAt: Date.now(),
          },
        })),

      updatePageContent: (contentId, updates) =>
        set((state) => ({
          project: {
            ...state.project,
            pageContent: state.project.pageContent.map((c) =>
              c.id === contentId ? { ...c, ...updates } : c
            ),
            updatedAt: Date.now(),
          },
        })),

      // Checklist actions
      setLaunchChecklist: (items) =>
        set((state) => ({
          project: {
            ...state.project,
            launchChecklist: items,
            updatedAt: Date.now(),
          },
        })),

      toggleChecklistItem: (itemId) =>
        set((state) => ({
          project: {
            ...state.project,
            launchChecklist: state.project.launchChecklist.map((item) =>
              item.id === itemId
                ? { ...item, completed: !item.completed }
                : item
            ),
            updatedAt: Date.now(),
          },
        })),

      // Chat actions
      addMessage: (message) =>
        set((state) => ({
          messages: [...state.messages, message],
        })),

      updateMessage: (messageId, updates) =>
        set((state) => ({
          messages: state.messages.map((m) =>
            m.id === messageId ? { ...m, ...updates } : m
          ),
        })),

      clearMessages: () => set({ messages: [] }),

      // UI actions
      setSelectedPreview: (preview) => set({ selectedPreview: preview }),
      setSelectedItemId: (itemId) => set({ selectedItemId: itemId }),
      setProcessing: (isProcessing) => set({ isProcessing }),

      // Stage progression
      advanceStage: () =>
        set((state) => {
          const stages: Array<Project["status"]> = [
            "discovering_brand",
            "defining_audience",
            "structuring_site",
            "writing_content",
            "planning_launch",
            "ready",
          ];
          const currentIndex = stages.indexOf(state.project.status);
          if (currentIndex < stages.length - 1) {
            return {
              project: {
                ...state.project,
                status: stages[currentIndex + 1],
                updatedAt: Date.now(),
              },
            };
          }
          return state;
        }),

      // Reset
      resetProject: () =>
        set({
          project: createDefaultProject(),
          messages: [],
          selectedPreview: "brand",
          selectedItemId: null,
        }),
    }),
    {
      name: "webmuse-storage",
      partialize: (state) => ({
        project: state.project,
        messages: state.messages,
      }),
    }
  )
);
