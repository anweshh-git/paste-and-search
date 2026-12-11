import { ChatMessage, ChatRequest, Role } from "@/lib/types";
import { buildSystemPrompt } from "@/lib/prompt";

const MAX_CONTEXT_CHARS = 50_000;
const VALID_ROLES = new Set<Role>(["user", "assistant"]);

interface OllamaChatChunk {
  message?: {
    role?: string;
    content?: string;
  };
  done?: boolean;
  error?: string;
}

function jsonError(error: string, status: number): Response {
  return new Response(JSON.stringify({ error }), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function validateChatRequest(
  body: unknown
): { ok: true; data: ChatRequest } | { ok: false; error: string } {
  if (!body || typeof body !== "object") {
    return { ok: false, error: "Request body must be a JSON object." };
  }

  const record = body as Record<string, unknown>;
  const { context, messages } = record;

  if (typeof context !== "string" || context.trim().length === 0) {
    return { ok: false, error: "Context must be a non-empty string." };
  }

  if (context.length > MAX_CONTEXT_CHARS) {
    return {
      ok: false,
      error: `Context exceeds maximum length of ${MAX_CONTEXT_CHARS.toLocaleString()} characters.`,
    };
  }

  if (!Array.isArray(messages) || messages.length === 0) {
    return { ok: false, error: "Messages must be a non-empty array." };
  }

  const validatedMessages: ChatMessage[] = [];
  for (const item of messages) {
    if (!item || typeof item !== "object") {
      return { ok: false, error: "Each message must be an object." };
    }
    const msg = item as Record<string, unknown>;
    if (typeof msg.role !== "string" || !VALID_ROLES.has(msg.role as Role)) {
      return { ok: false, error: "Each message must have role 'user' or 'assistant'." };
    }
    if (typeof msg.content !== "string" || msg.content.trim().length === 0) {
      return { ok: false, error: "Each message must have non-empty string content." };
    }
    validatedMessages.push({
      role: msg.role as Role,
      content: msg.content,
    });
  }

  const lastMessage = validatedMessages[validatedMessages.length - 1];
  if (lastMessage.role !== "user") {
    return { ok: false, error: "Last message must have role 'user'." };
  }

  return {
    ok: true,
    data: {
      context,
      messages: validatedMessages,
    },
  };
}

function forwardNdjsonLine(
  rawLine: string,
  controller: ReadableStreamDefaultController<Uint8Array>,
  encoder: TextEncoder
): void {
  const line = rawLine.trim();
  if (!line) return;

  const parsed = JSON.parse(line) as OllamaChatChunk;
  if (parsed.error) {
    throw new Error(parsed.error);
  }

  const content = parsed.message?.content;
  if (typeof content === "string" && content.length > 0) {
    controller.enqueue(encoder.encode(content));
  }
}

export async function POST(req: Request): Promise<Response> {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return jsonError("Invalid JSON request body.", 400);
  }

  const validation = validateChatRequest(body);
  if (!validation.ok) {
    return jsonError(validation.error, 400);
  }

  const ollamaUrl = process.env.OLLAMA_URL?.trim();
  const ollamaModel = process.env.OLLAMA_MODEL?.trim();

  if (!ollamaUrl || !ollamaModel) {
    console.error("Missing OLLAMA_URL or OLLAMA_MODEL environment variable.");
    return jsonError("Chat provider is not configured.", 500);
  }

  const endpoint = `${ollamaUrl.replace(/\/+$/, "")}/api/chat`;
  const { context, messages } = validation.data;

  let ollamaResponse: Response;
  try {
    ollamaResponse = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: req.signal,
      body: JSON.stringify({
        model: ollamaModel,
        stream: true,
        think: false,
        options: { num_ctx: 8192 },
        messages: [
          { role: "system", content: buildSystemPrompt(context) },
          ...messages,
        ],
      }),
    });
  } catch (err) {
    console.error("Failed to connect to Ollama:", err);
    return jsonError("Failed to reach the language model provider.", 500);
  }

  if (!ollamaResponse.ok || !ollamaResponse.body) {
    const errorDetail = await ollamaResponse.text().catch(() => "");
    console.error(
      "Ollama returned an error response:",
      ollamaResponse.status,
      errorDetail
    );
    return jsonError("Language model provider returned an error.", 500);
  }

  const reader = ollamaResponse.body.getReader();
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      let buffer = "";
      try {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;

          buffer += decoder.decode(value, { stream: true });
          const lines = buffer.split("\n");
          buffer = lines.pop() ?? "";

          for (const line of lines) {
            forwardNdjsonLine(line, controller, encoder);
          }
        }

        buffer += decoder.decode();
        forwardNdjsonLine(buffer, controller, encoder);
        controller.close();
      } catch (err) {
        console.error("Error streaming Ollama response:", err);
        controller.error(err);
      }
    },
    cancel() {
      void reader.cancel().catch(() => {});
    },
  });

  return new Response(stream, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache, no-transform",
    },
  });
}
