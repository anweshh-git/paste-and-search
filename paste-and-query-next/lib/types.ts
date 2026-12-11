export type Role = "user" | "assistant";

export interface ChatMessage {
  role: Role;
  content: string;
}

export interface Message extends ChatMessage {
  id: string;
  timestamp?: string;
}

export interface ChatRequest {
  context: string;
  messages: ChatMessage[];
}
