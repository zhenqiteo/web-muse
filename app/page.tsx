// ============================================
// WEBMUSE - Main Page
// ============================================

"use client";

import { ChatInterface } from "@/components/chat/chat-interface";
import { ProgressPanel } from "@/components/panel/progress-panel";
import { PreviewPanel } from "@/components/panel/preview-panel";
import { Sparkles, RotateCcw } from "lucide-react";
import { useWebMuseStore } from "@/lib/store";

export default function Home() {
  const { resetProject } = useWebMuseStore();
  return (
    <div className="flex flex-col h-screen bg-gray-50 dark:bg-gray-950">
      {/* Header */}
      <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-semibold text-gray-900 dark:text-gray-100">WebMuse</h1>
            <p className="text-xs text-gray-500">Your creative website consultant</p>
          </div>
        </div>
        <button
          onClick={() => {
            resetProject();
          }}
          className="flex items-center gap-2 px-3 py-1.5 text-sm text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
          title="Reset project"
        >
          <RotateCcw className="w-4 h-4" />
          <span className="hidden sm:inline">Reset</span>
        </button>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Panel - Chat (60%) */}
        <div className="w-full lg:w-[60%] flex flex-col">
          <ChatInterface />
        </div>

        {/* Right Panel - Progress & Preview (40%) */}
        <div className="hidden lg:flex lg:w-[40%] flex-col border-l border-gray-200 dark:border-gray-800">
          <ProgressPanel />
          <PreviewPanel />
        </div>
      </div>
    </div>
  );
}
