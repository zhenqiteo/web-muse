// ============================================
// WEBMUSE - Chat Interface Component
// ============================================

"use client";

import { useState, useRef, useEffect } from "react";
import { Send } from "lucide-react";
import { MessageBubble } from "./message-bubble";
import { useWebMuseStore } from "@/lib/store";
import type { ChatMessage } from "@/lib/types";

export function ChatInterface() {
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const {
    messages,
    isProcessing,
    addMessage,
    setProcessing,
    setBrandCore,
    setAudience,
    setSitemap,
    addPage,
    setPageContent,
    updateProject,
    setSelectedPreview,
    setSelectedItemId,
    project,
  } = useWebMuseStore();

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Apply state updates from tool calls
  const applyStateUpdate = (stateUpdate: Record<string, unknown>) => {
    if (stateUpdate.brandCore) {
      setBrandCore(stateUpdate.brandCore as Parameters<typeof setBrandCore>[0]);
    }
    if (stateUpdate.audience) {
      setAudience(stateUpdate.audience as Parameters<typeof setAudience>[0]);
    }
    if (stateUpdate.sitemap) {
      setSitemap(stateUpdate.sitemap as Parameters<typeof setSitemap>[0]);
    }
    if (stateUpdate.pageToAdd) {
      addPage(stateUpdate.pageToAdd as Parameters<typeof addPage>[0]);
    }
    if (stateUpdate.pageContentToAdd) {
      setPageContent(stateUpdate.pageContentToAdd as Parameters<typeof setPageContent>[0]);
    }
    if (stateUpdate.nextStage) {
      updateProject({ status: stateUpdate.nextStage as "discovering_brand" | "defining_audience" | "structuring_site" | "writing_content" | "planning_launch" | "ready" });
    }
    if (stateUpdate.selectedPreview) {
      setSelectedPreview(stateUpdate.selectedPreview as "brand" | "audience" | "sitemap" | "page_content" | "checklist");
    }
    if (stateUpdate.selectedItemId !== undefined) {
      setSelectedItemId(stateUpdate.selectedItemId as string | null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isProcessing) return;

    const userMessage: ChatMessage = {
      id: crypto.randomUUID(),
      role: "user",
      content: input.trim(),
      timestamp: Date.now(),
    };

    addMessage(userMessage);
    setInput("");
    setProcessing(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMessage],
          projectContext: {
            brandCore: project.brandCore,
            audience: project.audience,
            sitemap: project.sitemap,
            pages: project.pages,
            pageContent: project.pageContent,
            status: project.status,
          },
        }),
      });

      console.log("Response status:", response.status);
      const data = await response.json();
      console.log("API Response:", data);

      if (data.error) {
        console.error("API Error details:", data.details);
        throw new Error(data.error);
      }

      // Add assistant message
      const assistantMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: data.text || "Processing your request...",
        timestamp: Date.now(),
        toolCalls: data.toolCalls?.map((tc: { name: string; args: Record<string, unknown>; stateUpdate?: Record<string, unknown> }) => ({
          name: tc.name,
          args: tc.args,
          status: "executed" as const,
        })),
      };

      console.log("Assistant message:", assistantMessage);

      // Only add message if there's content or tool calls
      if (data.text || (data.toolCalls && data.toolCalls.length > 0)) {
        addMessage(assistantMessage);
      } else {
        console.warn("No text or tool calls in response");
      }

      // Apply state updates from tool calls
      if (data.toolCalls && data.toolCalls.length > 0) {
        for (const toolCall of data.toolCalls) {
          if (toolCall.stateUpdate) {
            applyStateUpdate(toolCall.stateUpdate);
          }
        }
      }
    } catch (error) {
      console.error("Chat error:", error);
      const errorMessage: ChatMessage = {
        id: crypto.randomUUID(),
        role: "assistant",
        content: `Sorry, something went wrong. Please try again.`,
        timestamp: Date.now(),
      };
      addMessage(errorMessage);
    } finally {
      setProcessing(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-900">
      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-6">
        {messages.length === 0 ? (
          <div className="h-full flex items-center justify-center">
            <div className="text-center max-w-md">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                <span className="text-2xl">🎭</span>
              </div>
              <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2">
                Welcome to WebMuse
              </h2>
              <p className="text-gray-600 dark:text-gray-400">
                Your creative guide for building exceptional websites. Tell me about your project!
              </p>
            </div>
          </div>
        ) : (
          messages.map((message) => (
            <MessageBubble
              key={message.id}
              role={message.role}
              content={message.content}
              toolCalls={message.toolCalls}
              timestamp={message.timestamp}
            />
          ))
        )}
        {isProcessing && (
          <div className="flex gap-3 mb-6">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
              <span className="text-lg">🎭</span>
            </div>
            <div className="bg-gray-100 dark:bg-gray-800 rounded-2xl rounded-bl-sm px-4 py-3">
              <div className="flex gap-1">
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="border-t border-gray-200 dark:border-gray-800 p-4">
        <form onSubmit={handleSubmit} className="flex gap-3">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Tell me about your website project..."
            className="flex-1 resize-none rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            rows={1}
            disabled={isProcessing}
          />
          <button
            type="submit"
            disabled={!input.trim() || isProcessing}
            className="px-4 py-3 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-300 dark:disabled:bg-gray-700 text-white rounded-xl transition-colors flex items-center justify-center"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
