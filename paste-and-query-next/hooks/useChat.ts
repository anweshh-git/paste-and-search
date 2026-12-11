import { useCallback, useState } from "react";
import { ChatMessage, ChatRequest, Message } from "@/lib/types";

interface UseChatOptions {
  initialMessages?: Message[];
}

function formatTimestamp(): string {
  return new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function useChat(options?: UseChatOptions) {
  const [messages, setMessages] = useState<Message[]>(
    options?.initialMessages ?? []
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = useCallback(
    async (input: string, context: string) => {
      const trimmedInput = input.trim();
      if (!trimmedInput || context.trim().length === 0 || isLoading) {
        return;
      }

      const timestamp = formatTimestamp();
      const newUserMessage: Message = {
        id: `usr_${Date.now()}`,
        role: "user",
        content: trimmedInput,
        timestamp,
      };

      const historyToSend: ChatMessage[] = [...messages, newUserMessage].map(
        ({ role, content }) => ({ role, content })
      );

      const placeholderId = `ai_${Date.now() + 1}`;
      const placeholder: Message = {
        id: placeholderId,
        role: "assistant",
        content: "",
        timestamp,
      };

      setError(null);
      setIsLoading(true);
      setMessages((prev) => [...prev, newUserMessage, placeholder]);

      try {
        const payload: ChatRequest = {
          context,
          messages: historyToSend,
        };

        const res = await fetch("/api/chat", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        if (!res.ok) {
          let message = `Request failed with status ${res.status}`;
          try {
            const errJson = (await res.json()) as { error?: string };
            if (errJson?.error) message = errJson.error;
          } catch {
            // Keep fallback status error message
          }
          throw new Error(message);
        }

        if (!res.body) {
          throw new Error("Response stream is unavailable.");
        }

        const reader = res.body.getReader();
        const decoder = new TextDecoder();

        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          const chunk = decoder.decode(value, { stream: true });
          if (chunk) {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === placeholderId ? { ...m, content: m.content + chunk } : m
              )
            );
          }
        }

        const trailing = decoder.decode();
        if (trailing) {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === placeholderId ? { ...m, content: m.content + trailing } : m
            )
          );
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to send message.");
        setMessages((prev) => prev.filter((m) => m.id !== placeholderId));
      } finally {
        setIsLoading(false);
      }
    },
    [isLoading, messages]
  );

  const clearMessages = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  return {
    messages,
    setMessages,
    isLoading,
    error,
    sendMessage,
    clearMessages,
  };
}
