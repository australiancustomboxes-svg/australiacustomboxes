"use client";

import React, { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Box, FileText, LayoutGrid, Search, X } from "lucide-react";
import type { SearchResult, SearchResultType } from "@/lib/search/siteSearch";

type SearchModule = typeof import("@/lib/search/siteSearch");

interface HeaderSearchProps {
  /** Called when the search panel opens (used to close the mega menu / drawer). */
  onOpen?: () => void;
  /** Extra classes for the round trigger button. */
  buttonClassName?: string;
}

const POPULAR_SEARCHES = ["Mailer boxes", "Food boxes", "Candle boxes", "Paper bags", "Rigid boxes", "Custom stickers"];

const TYPE_ICON: Record<SearchResultType, React.ReactNode> = {
  Product: <Box className="w-4 h-4" />,
  Category: <LayoutGrid className="w-4 h-4" />,
  Guide: <FileText className="w-4 h-4" />,
  Page: <FileText className="w-4 h-4" />,
};

/** Bolds the parts of `text` that match a typed word. */
function Highlighted({ text, query }: { text: string; query: string }) {
  const words = query
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((word) => word.length >= 2)
    .map((word) => word.replace(/(es|s)$/, ""))
    .filter(Boolean);
  if (!words.length) return <>{text}</>;
  const pattern = new RegExp(`(${words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
  return (
    <>
      {text.split(pattern).map((part, index) =>
        index % 2 === 1 ? (
          <mark key={index} className="bg-transparent text-[#986400] font-bold">
            {part}
          </mark>
        ) : (
          <React.Fragment key={index}>{part}</React.Fragment>
        ),
      )}
    </>
  );
}

/**
 * Header search: a round icon button that opens a search panel under the navbar.
 * The search index (products, categories, guides, pages) is loaded on first open,
 * so it adds nothing to the initial page load.
 */
export function HeaderSearch({ onOpen, buttonClassName = "" }: HeaderSearchProps) {
  const router = useRouter();
  const inputId = useId();
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [highlight, setHighlight] = useState(0);
  const [searchModule, setSearchModule] = useState<SearchModule | null>(null);
  const results: SearchResult[] = useMemo(
    () => (searchModule && query.trim() ? searchModule.searchSite(query, 8) : []),
    [searchModule, query],
  );
  const panelRef = useRef<HTMLDivElement | null>(null);
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const close = useCallback(() => {
    setOpen(false);
    setQuery("");
    setHighlight(0);
  }, []);

  const openPanel = () => {
    onOpen?.();
    setOpen(true);
    if (!searchModule) {
      import("@/lib/search/siteSearch").then((mod) => setSearchModule(mod));
    }
  };

  // Focus the field when the panel opens.
  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  // Close on Escape and on clicks outside the panel.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        close();
        buttonRef.current?.focus();
      }
    };
    const onPointer = (event: MouseEvent) => {
      const target = event.target as Node;
      if (panelRef.current?.contains(target) || buttonRef.current?.contains(target)) return;
      close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onPointer);
    };
  }, [open, close]);

  const runSearch = (value: string) => {
    setQuery(value);
    setHighlight(0);
  };

  const goTo = (href: string) => {
    close();
    router.push(href);
  };

  const onInputKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown" && results.length) {
      event.preventDefault();
      setHighlight((h) => (h + 1) % results.length);
    } else if (event.key === "ArrowUp" && results.length) {
      event.preventDefault();
      setHighlight((h) => (h - 1 + results.length) % results.length);
    }
  };

  const onSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const pick = results[highlight] || results[0];
    if (pick) goTo(pick.href);
    else if (query.trim()) goTo("/products/");
  };

  const trimmed = query.trim();

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={() => (open ? close() : openPanel())}
        aria-label={open ? "Close search" : "Search the site"}
        aria-expanded={open}
        className={`flex items-center justify-center rounded-full border transition-all duration-200 cursor-pointer shrink-0 ${
          open
            ? "border-[#F2B329] bg-[#FEF9EC] text-[#986400]"
            : "border-[#041F49]/15 text-[#041F49] hover:text-[#986400] hover:border-[#F2B329]"
        } ${buttonClassName}`}
      >
        {open ? <X className="w-4 h-4 stroke-[2.2]" /> : <Search className="w-4 h-4 stroke-[2.2]" />}
      </button>

      {open && (
        <>
          {/* Soft dim behind the panel; clicking it closes search. */}
          <div
            aria-hidden="true"
            className="acb-search-fade absolute left-0 right-0 top-full z-40 h-screen bg-[#041F49]/25 backdrop-blur-[2px]"
          />
          <div
            ref={panelRef}
            className="acb-search-drop absolute left-0 right-0 top-full z-50 border-t border-zinc-100 bg-white shadow-[0_24px_48px_-20px_rgba(4,31,73,0.35)] rounded-b-2xl"
            style={{ fontFamily: "var(--font-libre-franklin), 'Libre Franklin', sans-serif" }}
          >
            <div className="site-container py-4 sm:py-6">
              <div className="mx-auto max-w-[820px]">
                <form role="search" onSubmit={onSubmit} className="relative">
                  <label htmlFor={inputId} className="sr-only">
                    Search products, categories and guides
                  </label>
                  <Search
                    className="pointer-events-none absolute left-4 sm:left-5 top-1/2 -translate-y-1/2 w-[18px] h-[18px] text-[#986400] stroke-[2.2]"
                    aria-hidden="true"
                  />
                  <input
                    ref={inputRef}
                    id={inputId}
                    type="search"
                    value={query}
                    onChange={(event) => runSearch(event.target.value)}
                    onKeyDown={onInputKeyDown}
                    placeholder="What are you packaging? Try “pizza”, “eco mailer”, “lipstick”…"
                    autoComplete="off"
                    spellCheck={false}
                    enterKeyHint="search"
                    role="combobox"
                    aria-expanded={results.length > 0}
                    aria-controls={listId}
                    aria-activedescendant={results.length ? `${listId}-${highlight}` : undefined}
                    className="w-full h-[50px] sm:h-[56px] rounded-full border border-[#041F49]/15 bg-[#F8FAFD] pl-11 sm:pl-[52px] pr-[104px] sm:pr-[120px] text-[14px] sm:text-[15px] text-[#041F49] placeholder:text-[#94A3B8] shadow-[inset_0_1px_2px_rgba(4,31,73,0.04)] focus:outline-none focus:border-[#F2B329] focus:bg-white focus:shadow-[0_0_0_4px_rgba(242,179,41,0.15)] transition-all [&::-webkit-search-cancel-button]:hidden"
                  />
                  {trimmed && (
                    <button
                      type="button"
                      onClick={() => {
                        runSearch("");
                        inputRef.current?.focus();
                      }}
                      aria-label="Clear search"
                      className="absolute right-[92px] sm:right-[108px] top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center text-[#94A3B8] hover:text-[#041F49] hover:bg-[#041F49]/5 transition-colors cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5 stroke-[2.4]" />
                    </button>
                  )}
                  <button
                    type="submit"
                    className="absolute right-1.5 top-1/2 -translate-y-1/2 h-[38px] sm:h-[44px] rounded-full bg-[#F2B329] hover:bg-[#e3a51f] px-4 sm:px-6 text-[12.5px] sm:text-[13.5px] font-semibold text-[#041F49] transition-colors cursor-pointer shadow-[0_8px_18px_-10px_rgba(242,179,41,0.9)]"
                  >
                    Search
                  </button>
                </form>

                {trimmed === "" ? (
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <span className="mr-1 text-[10.5px] font-bold uppercase tracking-[1.8px] text-[#041F49]/55">
                      Popular
                    </span>
                    {POPULAR_SEARCHES.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => {
                          runSearch(term);
                          inputRef.current?.focus();
                        }}
                        className="rounded-full border border-[#041F49]/10 bg-white px-3.5 py-1.5 text-[12px] font-medium text-[#041F49] hover:border-[#F2B329] hover:bg-[#FEF9EC] transition-colors cursor-pointer"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                ) : !searchModule ? (
                  <div className="mt-4 space-y-2" aria-live="polite">
                    {[0, 1, 2].map((i) => (
                      <div key={i} className="h-[54px] rounded-xl bg-[#F4F7FB] animate-pulse" />
                    ))}
                  </div>
                ) : results.length === 0 ? (
                  <div className="mt-4 rounded-xl bg-[#F8FAFD] px-4 py-4 text-[13px] text-[#556987]" aria-live="polite">
                    No matches for “{trimmed}”. We make boxes to order, so{" "}
                    <Link
                      href="/get-a-quote/"
                      onClick={close}
                      className="font-semibold text-[#041F49] underline decoration-[#F2B329] underline-offset-[3px]"
                    >
                      ask for a quote
                    </Link>{" "}
                    or{" "}
                    <Link
                      href="/products/"
                      onClick={close}
                      className="font-semibold text-[#041F49] underline decoration-[#F2B329] underline-offset-[3px]"
                    >
                      browse all products
                    </Link>
                    .
                  </div>
                ) : (
                  <>
                    <p className="mt-4 mb-1.5 px-1 text-[10.5px] font-bold uppercase tracking-[1.8px] text-[#041F49]/55" aria-live="polite">
                      {results.length} result{results.length === 1 ? "" : "s"}
                    </p>
                    <ul id={listId} role="listbox" className="max-h-[56vh] overflow-y-auto space-y-1 pr-0.5">
                      {results.map((item, index) => (
                        <li key={item.href} id={`${listId}-${index}`} role="option" aria-selected={index === highlight}>
                          <Link
                            href={item.href}
                            onClick={close}
                            onMouseEnter={() => setHighlight(index)}
                            className={`group flex items-center gap-3 rounded-xl px-2.5 py-2 transition-colors ${
                              index === highlight ? "bg-[#FEF9EC]" : "hover:bg-[#F8FAFD]"
                            }`}
                          >
                            <span className="relative w-11 h-11 shrink-0 overflow-hidden rounded-lg bg-[#F4F2EE] text-[#041F49]/60 flex items-center justify-center">
                              {item.image ? (
                                <Image src={item.image} alt="" fill sizes="44px" className="object-cover" />
                              ) : (
                                TYPE_ICON[item.type]
                              )}
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-[14px] font-semibold text-[#041F49]">
                                <Highlighted text={item.title} query={trimmed} />
                              </span>
                              <span className="block truncate text-[12px] text-[#64748B]">
                                {item.snippet ? (
                                  <Highlighted text={item.snippet} query={trimmed} />
                                ) : (
                                  item.context || item.type
                                )}
                              </span>
                            </span>
                            <span className="hidden sm:inline-flex rounded-full bg-[#041F49]/[0.06] px-2 py-0.5 text-[10px] font-bold uppercase tracking-[1px] text-[#041F49]/70 shrink-0">
                              {item.type}
                            </span>
                            <ArrowUpRight className="w-4 h-4 shrink-0 text-[#986400] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <p className="mt-2 hidden sm:block px-1 text-[11px] text-[#94A3B8]">
                      <kbd className="font-sans">↑</kbd> <kbd className="font-sans">↓</kbd> to move ·{" "}
                      <kbd className="font-sans">Enter</kbd> to open · <kbd className="font-sans">Esc</kbd> to close
                    </p>
                  </>
                )}
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}

export default HeaderSearch;
