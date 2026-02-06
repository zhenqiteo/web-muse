// ============================================
// WEBMUSE - Progress Panel Component
// ============================================

"use client";

import { useWebMuseStore } from "@/lib/store";
import { CheckCircle2, Circle, ChevronRight } from "lucide-react";

const STAGES = [
  { key: "discovering_brand", label: "Brand Discovery", description: "Purpose, mission, story" },
  { key: "defining_audience", label: "Audience Definition", description: "Who are you speaking to?" },
  { key: "structuring_site", label: "Site Structure", description: "Sitemap & user flow" },
  { key: "writing_content", label: "Content Writing", description: "Headlines, copy, CTAs" },
  { key: "planning_launch", label: "Launch Strategy", description: "SEO & checklist" },
];

export function ProgressPanel() {
  const { project } = useWebMuseStore();
  const currentStatus = project.status;

  const getStageStatus = (stageKey: string) => {
    const stageOrder = [
      "discovering_brand",
      "defining_audience",
      "structuring_site",
      "writing_content",
      "planning_launch",
      "ready",
    ];
    const currentIndex = stageOrder.indexOf(currentStatus);
    const stageIndex = stageOrder.indexOf(stageKey);

    if (stageIndex < currentIndex) return "completed";
    if (stageIndex === currentIndex) return "current";
    return "pending";
  };

  const hasBrand = !!project.brandCore;
  const hasAudience = !!project.audience;
  const hasSitemap = !!project.sitemap;
  const hasContent = project.pageContent.length > 0;
  const hasChecklist = project.launchChecklist.length > 0;

  return (
    <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 p-6">
      <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-4">
        Your Journey
      </h3>

      <div className="space-y-1">
        {STAGES.map((stage, idx) => {
          const status = getStageStatus(stage.key);
          const isCompleted = status === "completed" ||
            (stage.key === "discovering_brand" && hasBrand) ||
            (stage.key === "defining_audience" && hasAudience) ||
            (stage.key === "structuring_site" && hasSitemap) ||
            (stage.key === "writing_content" && hasContent) ||
            (stage.key === "planning_launch" && hasChecklist);

          return (
            <div
              key={stage.key}
              className={`flex items-center gap-3 py-2 px-3 rounded-lg transition-colors ${
                status === "current"
                  ? "bg-purple-50 dark:bg-purple-900/20"
                  : "hover:bg-gray-50 dark:hover:bg-gray-800/50"
              }`}
            >
              {isCompleted ? (
                <CheckCircle2 className="w-5 h-5 text-green-500 flex-shrink-0" />
              ) : status === "current" ? (
                <div className="w-5 h-5 rounded-full border-2 border-purple-500 border-t-transparent animate-spin flex-shrink-0" />
              ) : (
                <Circle className="w-5 h-5 text-gray-300 dark:text-gray-700 flex-shrink-0" />
              )}

              <div className="flex-1 min-w-0">
                <p
                  className={`text-sm font-medium ${
                    isCompleted
                      ? "text-green-700 dark:text-green-400"
                      : status === "current"
                        ? "text-purple-700 dark:text-purple-400"
                        : "text-gray-500 dark:text-gray-500"
                  }`}
                >
                  {stage.label}
                </p>
                <p className="text-xs text-gray-400 dark:text-gray-500 truncate">
                  {stage.description}
                </p>
              </div>

              {status === "current" && (
                <ChevronRight className="w-4 h-4 text-purple-500 animate-pulse" />
              )}
            </div>
          );
        })}
      </div>

      {currentStatus === "ready" && (
        <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg text-center">
          <span className="text-green-700 dark:text-green-400 text-sm font-medium">
            🎉 Ready to launch!
          </span>
        </div>
      )}
    </div>
  );
}
