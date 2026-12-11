import { extractText } from "unpdf";

const MAX_FILE_BYTES = 10 * 1024 * 1024; // 10 MB
const MAX_CONTEXT_CHARS = 50_000;

function jsonError(error: string, status: number): Response {
  return new Response(JSON.stringify({ error }), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

function hasPdfMagicHeader(bytes: Uint8Array): boolean {
  return (
    bytes.length >= 5 &&
    bytes[0] === 0x25 && // %
    bytes[1] === 0x50 && // P
    bytes[2] === 0x44 && // D
    bytes[3] === 0x46 && // F
    bytes[4] === 0x2d // -
  );
}

function formatExtractedPages(pages: string[], totalPages: number): string {
  const cleaned = pages
    .map((pageText, index) => ({
      pageNumber: index + 1,
      content: pageText.trim(),
    }))
    .filter((p) => p.content.length > 0);

  if (cleaned.length === 0) {
    return "";
  }

  if (totalPages <= 1) {
    return cleaned[0].content;
  }

  return cleaned
    .map((p) => `[Page ${p.pageNumber}]\n${p.content}`)
    .join("\n\n");
}

export async function POST(req: Request): Promise<Response> {
  let formData: FormData;
  try {
    formData = await req.formData();
  } catch {
    return jsonError("Invalid multipart form data.", 400);
  }

  const file = formData.get("file");
  if (!(file instanceof File)) {
    return jsonError("Please attach a PDF file.", 400);
  }

  const isPdfType =
    file.type === "application/pdf" ||
    file.name.toLowerCase().endsWith(".pdf");
  if (!isPdfType) {
    return jsonError("Only PDF files (.pdf) are supported.", 400);
  }

  if (file.size === 0) {
    return jsonError("The uploaded PDF file is empty.", 400);
  }

  if (file.size > MAX_FILE_BYTES) {
    return jsonError("PDF file exceeds the 10 MB size limit.", 400);
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  if (!hasPdfMagicHeader(bytes)) {
    return jsonError("The uploaded file is not a valid PDF document.", 400);
  }

  try {
    const { totalPages, text: pageTexts } = await extractText(bytes, {
      mergePages: false,
    });

    const formatted = formatExtractedPages(pageTexts, totalPages);
    if (!formatted) {
      return jsonError(
        "No selectable text found in this PDF (it may be a scanned image).",
        422
      );
    }

    const totalChars = formatted.length;
    const truncated = totalChars > MAX_CONTEXT_CHARS;
    const text = truncated ? formatted.slice(0, MAX_CONTEXT_CHARS) : formatted;

    return new Response(
      JSON.stringify({
        text,
        pages: totalPages,
        fileName: file.name,
        totalChars,
        truncated,
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (err) {
    console.error("Failed to extract text from PDF:", err);
    return jsonError("Could not read text from this PDF file.", 500);
  }
}
