// ============================================
// WEBMUSE - Preview Panel Component
// ============================================

"use client";

import { useWebMuseStore } from "@/lib/store";

const TABS: { key: "brand" | "audience" | "sitemap" | "page_content" | "checklist"; label: string; icon: string }[] = [
  { key: "brand", label: "Brand", icon: "🎭" },
  { key: "audience", label: "Audience", icon: "👥" },
  { key: "sitemap", label: "Sitemap", icon: "🗺️" },
  { key: "page_content", label: "Content", icon: "📝" },
  { key: "checklist", label: "Checklist", icon: "✅" },
];

export function PreviewPanel() {
  const { project, selectedPreview, setSelectedPreview, toggleChecklistItem } = useWebMuseStore();
  const activeTab = selectedPreview;

  const renderContent = () => {
    switch (activeTab) {
      case "brand":
        return (
          <div className="space-y-4">
            {project.brandCore ? (
              <>
                <div>
                  <h4 className="text-xs font-semibold text-gray-500 uppercase mb-1">Purpose</h4>
                  <p className="text-sm text-gray-800 dark:text-gray-200">{project.brandCore.purpose}</p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-gray-500 uppercase mb-1">Mission</h4>
                  <p className="text-sm text-gray-800 dark:text-gray-200">{project.brandCore.mission}</p>
                </div>
                {project.brandCore.vision && (
                  <div>
                    <h4 className="text-xs font-semibold text-gray-500 uppercase mb-1">Vision</h4>
                    <p className="text-sm text-gray-800 dark:text-gray-200">{project.brandCore.vision}</p>
                  </div>
                )}
                <div>
                  <h4 className="text-xs font-semibold text-gray-500 uppercase mb-1">Values</h4>
                  <div className="flex flex-wrap gap-1">
                    {project.brandCore.values.map((value, idx) => (
                      <span
                        key={idx}
                        className="text-xs bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 px-2 py-1 rounded-full"
                      >
                        {value}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-gray-500 uppercase mb-1">Story</h4>
                  <p className="text-sm text-gray-800 dark:text-gray-200">{project.brandCore.story}</p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-gray-500 uppercase mb-1">Personality</h4>
                  <p className="text-sm text-gray-800 dark:text-gray-200">{project.brandCore.personality}</p>
                </div>
              </>
            ) : (
              <p className="text-sm text-gray-500 italic">No brand core defined yet.</p>
            )}
          </div>
        );

      case "audience":
        return (
          <div className="space-y-4">
            {project.audience ? (
              <>
                <div>
                  <h4 className="text-xs font-semibold text-gray-500 uppercase mb-1">Name</h4>
                  <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{project.audience.name}</p>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-gray-500 uppercase mb-1">Goals</h4>
                  <ul className="text-sm text-gray-800 dark:text-gray-200 space-y-1">
                    {project.audience.goals.map((goal, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-green-500 mt-0.5">•</span>
                        <span>{goal}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-gray-500 uppercase mb-1">Pain Points</h4>
                  <ul className="text-sm text-gray-800 dark:text-gray-200 space-y-1">
                    {project.audience.painPoints.map((pain, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="text-red-500 mt-0.5">•</span>
                        <span>{pain}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {project.audience.motivations && project.audience.motivations.length > 0 && (
                  <div>
                    <h4 className="text-xs font-semibold text-gray-500 uppercase mb-1">Motivations</h4>
                    <ul className="text-sm text-gray-800 dark:text-gray-200 space-y-1">
                      {project.audience.motivations.map((motivation, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-yellow-500 mt-0.5">•</span>
                          <span>{motivation}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </>
            ) : (
              <p className="text-sm text-gray-500 italic">No audience defined yet.</p>
            )}
          </div>
        );

      case "sitemap":
        return (
          <div className="space-y-4">
            {project.sitemap ? (
              <>
                <div className="flex gap-4">
                  <div className="flex-1">
                    <h4 className="text-xs font-semibold text-gray-500 uppercase mb-1">Site Type</h4>
                    <p className="text-sm text-gray-800 dark:text-gray-200 capitalize">{project.sitemap.siteType}</p>
                  </div>
                  <div className="flex-1">
                    <h4 className="text-xs font-semibold text-gray-500 uppercase mb-1">Goal</h4>
                    <p className="text-sm text-gray-800 dark:text-gray-200">{project.sitemap.primaryGoal}</p>
                  </div>
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-gray-500 uppercase mb-2">Pages</h4>
                  <div className="space-y-2">
                    {project.pages.map((page, idx) => (
                      <div
                        key={page.id}
                        className="flex items-center gap-3 p-2 bg-gray-50 dark:bg-gray-800 rounded-lg"
                      >
                        <span className="w-6 h-6 rounded-full bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300 text-xs flex items-center justify-center font-medium">
                          {idx + 1}
                        </span>
                        <div className="flex-1">
                          <p className="text-sm font-medium text-gray-800 dark:text-gray-200">{page.name}</p>
                          <p className="text-xs text-gray-500">{page.slug}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                {project.sitemap.userFlow && project.sitemap.userFlow.length > 0 && (
                  <div>
                    <h4 className="text-xs font-semibold text-gray-500 uppercase mb-1">User Flow</h4>
                    <p className="text-sm text-gray-800 dark:text-gray-200">{project.sitemap.userFlow.join(" → ")}</p>
                  </div>
                )}
              </>
            ) : (
              <p className="text-sm text-gray-500 italic">No sitemap created yet.</p>
            )}
          </div>
        );

      case "page_content":
        return (
          <div className="space-y-4">
            {project.pageContent.length > 0 ? (
              project.pageContent.map((content) => (
                <div key={content.id} className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-medium text-gray-800 dark:text-gray-200">
                      {project.pages.find((p) => p.id === content.pageId)?.name || "Untitled Page"}
                    </h4>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${
                        content.status === "approved"
                          ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                          : "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400"
                      }`}
                    >
                      {content.status}
                    </span>
                  </div>
                  <p className="text-sm font-semibold text-gray-800 dark:text-gray-200 mb-1">{content.headline}</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">{content.subheadline}</p>
                </div>
              ))
            ) : (
              <p className="text-sm text-gray-500 italic">No content generated yet.</p>
            )}
          </div>
        );

      case "checklist":
        return (
          <div className="space-y-2">
            {project.launchChecklist.length > 0 ? (
              project.launchChecklist.map((item) => (
                <label
                  key={item.id}
                  className="flex items-start gap-3 p-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={() => toggleChecklistItem(item.id)}
                    className="mt-0.5 w-4 h-4 rounded border-gray-300 text-purple-600 focus:ring-purple-500"
                  />
                  <div className="flex-1">
                    <p
                      className={`text-sm ${
                        item.completed
                          ? "text-gray-400 line-through"
                          : "text-gray-800 dark:text-gray-200"
                      }`}
                    >
                      {item.task}
                    </p>
                    <p className="text-xs text-gray-500 capitalize">{item.category}</p>
                  </div>
                </label>
              ))
            ) : (
              <p className="text-sm text-gray-500 italic">No checklist created yet.</p>
            )}
          </div>
        );
    }
  };

  return (
    <div className="bg-white dark:bg-gray-900 flex-1 flex flex-col">
      {/* Tabs */}
      <div className="flex border-b border-gray-200 dark:border-gray-800 overflow-x-auto">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setSelectedPreview(tab.key)}
            className={`flex items-center gap-2 px-4 py-3 text-sm font-medium whitespace-nowrap transition-colors ${
              activeTab === tab.key
                ? "text-purple-600 border-b-2 border-purple-600"
                : "text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
            }`}
          >
            <span>{tab.icon}</span>
            <span>{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-4">
          {TABS.find((t) => t.key === activeTab)?.label} Preview
        </h3>
        {renderContent()}
      </div>
    </div>
  );
}
