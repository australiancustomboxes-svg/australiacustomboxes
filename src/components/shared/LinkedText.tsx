import React from "react";
import Link from "next/link";
import { INTERNAL_LINKS } from "@/config/internalLinksData";
import { segmentText, textKey } from "@/lib/internalLinks";

/**
 * Renders content text with the internal links from the content docs.
 * Links inherit the surrounding colour/size and only add an underline, so layouts are unchanged.
 */
export default function LinkedText({ text }: { text: string }) {
  const segments = segmentText(text, INTERNAL_LINKS[textKey(text)]);
  if (segments.length === 1 && !segments[0].href) return <>{text}</>;
  return (
    <>
      {segments.map((seg, i) =>
        seg.href ? (
          <Link
            key={i}
            href={seg.href}
            className="underline decoration-[#F2B329] decoration-1 underline-offset-[3px] hover:decoration-2 transition-[text-decoration-thickness]"
          >
            {seg.text}
          </Link>
        ) : (
          <React.Fragment key={i}>{seg.text}</React.Fragment>
        )
      )}
    </>
  );
}
