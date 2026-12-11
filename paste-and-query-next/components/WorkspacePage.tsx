import React, { useEffect } from "react";
import { PdfStatus, SourcePane } from "@/components/SourcePane";
import { Divider } from "@/components/Divider";
import { ConversationPane } from "@/components/ConversationPane";
import { Message } from "@/lib/types";
import { useChat } from "@/hooks/useChat";

interface WorkspacePageProps {
  sourceText: string;
  onSourceChange: (text: string) => void;
  onPasteClip: () => void;
  onUploadPdf?: (file: File) => void;
  isUploadingPdf?: boolean;
  pdfStatus?: PdfStatus | null;
  pdfError?: string | null;
  highlightRange: { start: number; end: number } | null;
  initialMessages: Message[];
  onMessagesChange: (messages: Message[]) => void;
  onCitationClick: (citation: string) => void;
}

export function WorkspacePage({
  sourceText,
  onSourceChange,
  onPasteClip,
  onUploadPdf,
  isUploadingPdf = false,
  pdfStatus = null,
  pdfError = null,
  highlightRange,
  initialMessages,
  onMessagesChange,
  onCitationClick,
}: WorkspacePageProps) {
  const { messages, isLoading, error, sendMessage } = useChat({
    initialMessages,
  });

  useEffect(() => {
    if (!isLoading && messages.length > 0) {
      onMessagesChange(messages);
    }
  }, [isLoading, messages, onMessagesChange]);

  const handleSend = (content: string) => {
    void sendMessage(content, sourceText);
  };

  return (
    <div className="flex-1 flex flex-row overflow-hidden min-h-0 bg-[#FAF8FF]">
      {/* Left Pane: Source Text Buffer */}
      <SourcePane
        sourceText={sourceText}
        onSourceChange={onSourceChange}
        onPasteClip={onPasteClip}
        onUploadPdf={onUploadPdf}
        isUploadingPdf={isUploadingPdf}
        pdfStatus={pdfStatus}
        pdfError={pdfError}
        highlightRange={highlightRange}
      />

      {/* Vertical Resize / Split Divider Handle */}
      <Divider />

      {/* Right Pane: Query & Active Conversation Workbench */}
      <ConversationPane
        messages={messages}
        hasSource={sourceText.trim().length > 0}
        isLoading={isLoading}
        error={error}
        onSendMessage={handleSend}
        onSelectSuggestion={handleSend}
        onCitationClick={onCitationClick}
      />
    </div>
  );
}
