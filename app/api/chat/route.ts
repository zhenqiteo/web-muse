// ============================================
// WEBMUSE - Chat API Route
// ============================================

import { NextRequest, NextResponse } from "next/server";
import { getModel } from "@/lib/webmuse-tools";
import { WEBMUSE_TOOLS } from "@/lib/webmuse-tools";

// export const runtime = "edge";

interface ChatMessage {
  role: "user" | "assistant" | "system";
  content: string;
}

interface ToolCall {
  name: string;
  args: Record<string, unknown>;
  stateUpdate?: Record<string, unknown>;
}

interface ToolResult {
  toolName: string;
  success: boolean;
  stateUpdate?: Record<string, unknown>;
  message?: string | null;
  data?: Record<string, unknown>;
}

interface ChatRequest {
  messages: ChatMessage[];
  projectContext?: {
    brandCore?: unknown;
    audience?: unknown;
    sitemap?: unknown;
    pages?: unknown;
    pageContent?: unknown;
    status?: string;
  };
}

// =====================================================
// TOOL EXECUTION (moved inline to avoid edge runtime issues)
// =====================================================

async function executeToolInline(
  toolName: string,
  args: Record<string, unknown>
): Promise<ToolResult> {
  switch (toolName) {
    case "save_brand_core": {
      const { purpose, mission, vision, values, story, personality } = args;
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
        message: "Brand core saved successfully.",
      };
    }

    case "add_audience": {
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
        message: `Audience "${name}" defined successfully.`,
      };
    }

    case "propose_sitemap": {
      const { siteType, primaryGoal, complexity = "simple" } = args;
      if (!siteType || !primaryGoal) {
        throw new Error("Missing required fields for sitemap");
      }
      return {
        toolName: "propose_sitemap",
        success: true,
        stateUpdate: {
          sitemap: {
            siteType: String(siteType),
            primaryGoal: String(primaryGoal),
          },
          nextStage: "writing_content",
        },
        message: `Sitemap proposed for ${siteType} site.`,
      };
    }

    case "add_page": {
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
        message: `Page "${name}" added to sitemap.`,
      };
    }

    case "generate_copy": {
      const { pageId, keyMessage } = args;
      if (!pageId || !keyMessage) {
        throw new Error("Missing required fields for copy generation");
      }
      return {
        toolName: "generate_copy",
        success: true,
        stateUpdate: {
          pageContentToAdd: {
            id: crypto.randomUUID(),
            pageId: String(pageId),
            keyMessage: String(keyMessage),
            status: "draft",
          },
        },
        message: "Copy draft generated.",
      };
    }

    case "refine_headline": {
      const { currentHeadline } = args;
      if (!currentHeadline) {
        throw new Error("Missing current headline");
      }
      return {
        toolName: "refine_headline",
        success: true,
        message: "Headline variations generated.",
      };
    }

    case "generate_cta": {
      const { action, benefit } = args;
      if (!action || !benefit) {
        throw new Error("Missing required fields for CTA");
      }
      return {
        toolName: "generate_cta",
        success: true,
        message: "CTA options generated.",
      };
    }

    case "create_checklist": {
      return {
        toolName: "create_checklist",
        success: true,
        stateUpdate: {
          nextStage: "ready",
        },
        message: "Launch checklist created.",
      };
    }

    case "update_checklist": {
      const { itemId, status } = args;
      if (!itemId || !status) {
        throw new Error("Missing required fields for checklist update");
      }
      return {
        toolName: "update_checklist",
        success: true,
        message: "Checklist item updated.",
      };
    }

    case "show_preview": {
      const { itemType, itemId } = args;
      return {
        toolName: "show_preview",
        success: true,
        stateUpdate: {
          selectedPreview: itemType ? String(itemType) : undefined,
          selectedItemId: itemId ? String(itemId) : null,
        },
        message: null,
      };
    }

    default:
      throw new Error(`Unknown tool: ${toolName}`);
  }
}

// =====================================================
// MAIN CHAT HANDLER WITH MULTI-TURN FUNCTION CALLING
// =====================================================

export async function POST(req: NextRequest) {
  try {
    const { messages, projectContext }: ChatRequest = await req.json();

    if (!messages || messages.length === 0) {
      return NextResponse.json(
        { error: "Messages are required" },
        { status: 400 }
      );
    }

    const model = getModel();

    // Build conversation history
    const conversation = messages.map((msg) => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.role === "system" ? `[SYSTEM]\n${msg.content}` : msg.content }],
    }));

    // Add project context as system message if available
    if (projectContext) {
      const contextMsg = `
Current Project Context:
- Status: ${projectContext.status || "discovering_brand"}
- Brand Core: ${projectContext.brandCore ? "Defined" : "Not defined"}
- Audience: ${projectContext.audience ? "Defined" : "Not defined"}
- Sitemap: ${projectContext.sitemap ? "Defined" : "Not defined"}
- Pages: ${projectContext.pages ? JSON.stringify(projectContext.pages) : "None"}
- Page Content: ${projectContext.pageContent ? JSON.stringify(projectContext.pageContent) : "None"}
      `.trim();

      conversation.unshift({
        role: "user",
        parts: [{ text: `[PROJECT CONTEXT - Updated State]\n${contextMsg}` }],
      });
    }

    // Multi-turn conversation for function calling
    let currentConversation = [...conversation];
    let maxTurns = 5; // Prevent infinite loops
    let finalText = "";
    const allToolCalls: ToolCall[] = [];

    for (let turn = 0; turn < maxTurns; turn++) {
      const result = await model.generateContent({
        contents: currentConversation,
        tools: [{ functionDeclarations: WEBMUSE_TOOLS }],
      });

      const response = result.response;
      const turnToolCalls: ToolCall[] = [];
      let turnText = "";

      // Extract function calls and text from this turn
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if ("functionCall" in part && part.functionCall) {
          turnToolCalls.push({
            name: part.functionCall.name,
            args: (part.functionCall.args || {}) as Record<string, unknown>,
          });
        } else if ("text" in part && part.text) {
          turnText += part.text;
        }
      }

      console.log(`Turn ${turn + 1}: toolCalls=${turnToolCalls.length}, text="${turnText.slice(0, 100)}"`);

      // Collect all tool calls to return to client
      allToolCalls.push(...turnToolCalls);

      // If no tool calls, this is the final response
      if (turnToolCalls.length === 0) {
        finalText = turnText || response.text();
        break;
      }

      // Execute tools and build function response parts
      const functionResponseParts: Array<{ functionResponse: { name: string; response: unknown } }> = [];

      for (const toolCall of turnToolCalls) {
        try {
          const toolResult = await executeToolInline(toolCall.name, toolCall.args);
          // Attach stateUpdate to the tool call for the client
          toolCall.stateUpdate = toolResult.stateUpdate;
          functionResponseParts.push({
            functionResponse: {
              name: toolCall.name,
              response: { success: toolResult.success, message: toolResult.message },
            },
          });
        } catch (error) {
          functionResponseParts.push({
            functionResponse: {
              name: toolCall.name,
              response: { success: false, error: error instanceof Error ? error.message : String(error) },
            },
          });
        }
      }

      // Add the model's response (with tool calls) and our function responses to conversation
      const modelResponseParts = response.candidates?.[0]?.content?.parts || [];
      currentConversation = [
        ...currentConversation,
        { role: "model" as const, parts: modelResponseParts },
        { role: "user" as const, parts: functionResponseParts },
      ];
    }

    return NextResponse.json({
      text: finalText,
      toolCalls: allToolCalls,
      usage: {
        promptTokens: 0,
        completionTokens: 0,
        totalTokens: 0,
      },
    });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      {
        error: "Failed to process chat request",
        details: error instanceof Error ? error.message : String(error),
      },
      { status: 500 }
    );
  }
}
