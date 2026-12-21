/**
 * Shared "after submit" flow: every website form ends on /thank-you/.
 * The thank-you page reads this summary from sessionStorage to personalise its message.
 */

export const THANK_YOU_PATH = "/thank-you/";
export const QUOTE_SUMMARY_KEY = "acb_last_quote";

export interface QuoteSummary {
  /** "quote" (default) or "newsletter" — changes the confirmation wording. */
  kind?: "quote" | "newsletter";
  name?: string;
  boxType?: string;
  quantity?: string;
  referenceId?: string;
}

export function newReferenceId(): string {
  return `ACB-${Math.floor(100000 + Math.random() * 900000)}`;
}

export function saveQuoteSummary(summary: QuoteSummary): void {
  try {
    sessionStorage.setItem(QUOTE_SUMMARY_KEY, JSON.stringify(summary));
  } catch {
    // Storage can be unavailable (private mode); the thank-you page still works.
  }
}
