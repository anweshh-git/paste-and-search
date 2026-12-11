import { useCallback, useState } from "react";
import { PdfStatus } from "@/components/SourcePane";

interface PdfExtractResponse {
  text?: string;
  pages?: number;
  fileName?: string;
  totalChars?: number;
  truncated?: boolean;
  error?: string;
}

export function usePdfUpload() {
  const [isUploadingPdf, setIsUploadingPdf] = useState(false);
  const [pdfStatus, setPdfStatus] = useState<PdfStatus | null>(null);
  const [pdfError, setPdfError] = useState<string | null>(null);

  const uploadPdf = useCallback(async (file: File): Promise<string | null> => {
    setIsUploadingPdf(true);
    setPdfError(null);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/pdf", {
        method: "POST",
        body: formData,
      });

      const data = (await res.json()) as PdfExtractResponse;
      if (!res.ok || typeof data.text !== "string") {
        throw new Error(data.error || "Could not extract text from PDF.");
      }

      setPdfStatus({
        fileName: data.fileName ?? file.name,
        pages: data.pages ?? 1,
        truncated: Boolean(data.truncated),
        totalChars: data.totalChars ?? data.text.length,
      });

      return data.text;
    } catch (err) {
      setPdfError(
        err instanceof Error ? err.message : "Could not read PDF file."
      );
      return null;
    } finally {
      setIsUploadingPdf(false);
    }
  }, []);

  const clearPdfStatus = useCallback(() => {
    setPdfStatus(null);
    setPdfError(null);
  }, []);

  const clearPdfError = useCallback(() => {
    setPdfError(null);
  }, []);

  return {
    isUploadingPdf,
    pdfStatus,
    pdfError,
    uploadPdf,
    clearPdfStatus,
    clearPdfError,
  };
}
