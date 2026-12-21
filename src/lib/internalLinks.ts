/**
 * Internal-link helpers shared by the generated link map and <LinkedText>.
 * Keys are a hash of the normalised paragraph text, so a paragraph gets the links
 * the content writers placed in it (see src/config/internalLinksData.ts).
 */

export interface InternalLink {
  /** Anchor text exactly as written in the content doc. */
  t: string;
  /** Canonical, trailing-slash site path. */
  h: string;
}

export function normaliseText(s: string): string {
  return s
    .toLowerCase()
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/[\u2013\u2014]/g, "-")
    .replace(/\s+/g, " ")
    .trim();
}

/** Small, stable string hash (djb2) — keeps the link map compact. */
export function textKey(s: string): string {
  const n = normaliseText(s);
  let h = 5381;
  for (let i = 0; i < n.length; i++) h = ((h << 5) + h + n.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36) + n.length.toString(36);
}

export interface TextSegment {
  text: string;
  href?: string;
}

/**
 * Splits text into plain and linked segments: each anchor is linked once (first match),
 * longer anchors win when two overlap.
 */
export function segmentText(text: string, links: InternalLink[] | undefined): TextSegment[] {
  if (!links?.length) return [{ text }];
  const lower = text.toLowerCase();
  const found: { start: number; end: number; href: string }[] = [];
  for (const link of [...links].sort((a, b) => b.t.length - a.t.length)) {
    const needle = link.t.toLowerCase();
    let from = 0;
    while (from <= lower.length) {
      const at = lower.indexOf(needle, from);
      if (at < 0) break;
      const end = at + needle.length;
      // whole-word boundaries only
      const before = at === 0 ? " " : lower[at - 1];
      const after = end >= lower.length ? " " : lower[end];
      const clash = found.some((f) => at < f.end && end > f.start);
      if (!/[a-z0-9]/.test(before) && !/[a-z0-9]/.test(after) && !clash) {
        found.push({ start: at, end, href: link.h });
        break;
      }
      from = at + 1;
    }
  }
  if (!found.length) return [{ text }];
  found.sort((a, b) => a.start - b.start);
  const out: TextSegment[] = [];
  let pos = 0;
  for (const f of found) {
    if (f.start > pos) out.push({ text: text.slice(pos, f.start) });
    out.push({ text: text.slice(f.start, f.end), href: f.href });
    pos = f.end;
  }
  if (pos < text.length) out.push({ text: text.slice(pos) });
  return out;
}
