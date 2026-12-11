import { Message } from "@/lib/types";

export interface SessionRecord {
  id: string;
  createdAt: string;
  updatedAt: string;
  sourcePreview: string;
  sourceText: string;
  charCount: number;
  queryCount: number;
  messages: Message[];
}
