// ============================================
// WEBMUSE - Message Bubble Component
// ============================================

import { User, Sparkles, CheckCircle2 } from "lucide-react";

interface ToolCall {
  name: string;
  args: Record<string, unknown>;
  status?: "pending" | "executed" | "failed";
}

interface MessageBubbleProps {
  role: "user" | "assistant" | "system";
  content: string;
  toolCalls?: ToolCall[];
  timestamp?: number;
}

export function MessageBubble({ role, content, toolCalls, timestamp }: MessageBubbleProps) {
  const isUser = role === "user";
  const isSystem = role === "system";

  // Don't render system messages
  if (isSystem) {
    return null;
  }

  return (
    <div className={`flex gap-3 mb-6 ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
          <Sparkles className="w-4 h-4 text-white" />
        </div>
      )}

      <div className={`max-w-[80%] ${isUser ? "order-2" : ""}`}>
        <div
          className={`rounded-2xl px-4 py-3 ${
            isUser
              ? "bg-purple-600 text-white rounded-br-sm"
              : "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-bl-sm"
          }`}
        >
          <p className="whitespace-pre-wrap text-sm leading-relaxed">{content}</p>
        </div>

        {toolCalls && toolCalls.length > 0 && (
          <div className="mt-2 space-y-1">
            {toolCalls.map((call, idx) => (
              <div
                key={idx}
                className="text-xs text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800/50 rounded-lg px-2 py-1 flex items-center gap-2"
              >
                {call.status === "executed" ? (
                  <CheckCircle2 className="w-3 h-3 text-green-500 flex-shrink-0" />
                ) : (
                  <span className="w-3 h-3 rounded-full border-2 border-purple-500 border-t-transparent animate-spin flex-shrink-0" />
                )}
                <span className="font-mono text-purple-600 dark:text-purple-400">
                  {call.name}
                </span>
                <span className="text-gray-400">→</span>
                <span className="truncate">
                  {JSON.stringify(call.args).slice(0, 50)}...
                </span>
              </div>
            ))}
          </div>
        )}

        {timestamp && (
          <div className={`text-xs text-gray-400 mt-1 ${isUser ? "text-right" : ""}`}>
            {new Date(timestamp).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </div>
        )}
      </div>

      {isUser && (
        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gray-300 dark:bg-gray-700 flex items-center justify-center">
          <User className="w-4 h-4 text-gray-600 dark:text-gray-300" />
        </div>
      )}
    </div>
  );
}
