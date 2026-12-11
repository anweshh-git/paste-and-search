// lib/extractive.ts
// Deterministic extractive retrieval over the pasted source envelope.
// No network, no model — scoring is reproducible for identical (source, query) pairs.

export interface SourceLine {
    num: number;   // 1-based line number, matches the left-pane gutter
    text: string;
}

export interface Citation {
    start: number;
    end: number;
    quote: string;  // verbatim excerpt from the source
    score: number;
}

export interface ExtractiveResult {
    ok: boolean;
    citations: Citation[];
    summary: string;
}

const STOPWORDS = new Set([
    "a", "an", "the", "and", "or", "but", "if", "then", "else", "of", "to",
    "in", "on", "at", "for", "with", "by", "is", "are", "was", "were", "be",
    "been", "it", "its", "this", "that", "these", "those", "as", "from",
    "we", "you", "i", "they", "he", "she", "not", "no", "so", "than", "too",
]);

function tokenize(text: string): string[] {
    return text
        .toLowerCase()
        .replace(/[^\p{L}\p{N}'-]+/gu, " ")
        .split(/\s+/)
        .filter((t) => t.length > 1 && !STOPWORDS.has(t));
}

export function splitLines(sourceText: string): SourceLine[] {
    return sourceText
        .split(/\r?\n/)
        .map((text, i) => ({ num: i + 1, text }));
}

// Weight query tokens by inverse frequency across the source —
// rare terms discriminate better than common ones.
function buildIdf(lines: SourceLine[], queryTokens: string[]): Map<string, number> {
    const df = new Map<string, number>();
    for (const t of queryTokens) {
        const count = lines.filter((l) => tokenize(l.text).includes(t)).length;
        df.set(t, count);
    }
    const idf = new Map<string, number>();
    for (const [t, c] of df) {
        idf.set(t, c === 0 ? 0 : Math.log(1 + lines.length / c));
    }
    return idf;
}

const MIN_SCORE = 0.35;
const CONTEXT_PAD = 1; // lines of neighbor context merged into a citation range

export function answerQuery(sourceText: string, query: string): ExtractiveResult {
    const lines = splitLines(sourceText);
    const qTokens = tokenize(query);
    if (lines.length === 0 || qTokens.length === 0) {
        return { ok: false, citations: [], summary: "" };
    }

    const idf = buildIdf(lines, qTokens);
    const scores = lines.map((line) => {
        const lt = new Set(tokenize(line.text));
        let s = 0;
        for (const t of qTokens) if (lt.has(t)) s += idf.get(t) ?? 0;
        return s / Math.sqrt(qTokens.length); // normalize by query length
    });

    // Merge lines above threshold (with padding) into contiguous ranges
    const hits = lines
        .filter((_, i) => scores[i] >= MIN_SCORE)
        .map((l) => l.num);

    if (hits.length === 0) {
        return { ok: false, citations: [], summary: "" };
    }

    const ranges: { start: number; end: number; score: number }[] = [];
    for (const n of hits) {
        const last = ranges[ranges.length - 1];
        if (last && n - last.end <= CONTEXT_PAD + 1) {
            last.end = n;
            last.score = Math.max(last.score, scores[n - 1]);
        } else {
            ranges.push({ start: n, end: n, score: scores[n - 1] });
        }
    }

    // Keep the strongest ranges up to a 3-citation budget, verbatim quotes only
    const citations: Citation[] = ranges
        .sort((a, b) => b.score - a.score)
        .slice(0, 3)
        .sort((a, b) => a.start - b.start)
        .map((r) => {
            const quote = lines
                .slice(r.start - 1, r.end)
                .map((l) => l.text.trim())
                .filter(Boolean)
                .join(" ");
            return { start: r.start, end: r.end, quote, score: r.score };
        });

    return { ok: true, citations, summary: citations.map((c) => c.quote).join(" ") };
}
