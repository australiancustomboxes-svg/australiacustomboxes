/**
 * Lead delivery via Web3Forms (https://web3forms.com).
 *
 * The site is a static export, so form submissions are posted from the browser
 * straight to Web3Forms, which emails them to the inbox tied to the access key.
 * The access key is designed to be public (it can only send to that inbox).
 */

/** Web3Forms access key for the sales inbox. Set NEXT_PUBLIC_WEB3FORMS_KEY to override. */
export const WEB3FORMS_ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "26e8b8a2-24fa-4883-99ee-c1e8d86e9b41";

const ENDPOINT = "https://api.web3forms.com/submit";

export interface LeadSubmission {
  /** Email subject line, e.g. "New quote request: Custom Mailer Boxes". */
  subject: string;
  /** Which form sent it, e.g. "Homepage quote form". */
  formName: string;
  name?: string;
  email: string;
  phone?: string;
  /** Extra labelled fields shown in the email, in order. Empty values are skipped. */
  fields?: Record<string, string | undefined>;
}

export interface LeadResult {
  ok: boolean;
  error?: string;
}

const GENERIC_ERROR =
  "Sorry, we couldn't send your request. Please try again, or email us directly.";

export async function submitLead(lead: LeadSubmission): Promise<LeadResult> {
  if (!WEB3FORMS_ACCESS_KEY) {
    console.error("Web3Forms access key is not configured.");
    return { ok: false, error: GENERIC_ERROR };
  }

  const payload: Record<string, string> = {
    access_key: WEB3FORMS_ACCESS_KEY,
    subject: lead.subject,
    from_name: "Australian Custom Boxes Website",
    // Lets the sales team hit "Reply" to answer the customer directly.
    replyto: lead.email,
    botcheck: "",
    "Form": lead.formName,
  };
  if (lead.name) payload["Name"] = lead.name;
  payload["Email"] = lead.email;
  if (lead.phone) payload["Phone"] = lead.phone;
  for (const [label, value] of Object.entries(lead.fields ?? {})) {
    if (value && value.trim()) payload[label] = value.trim();
  }
  if (typeof window !== "undefined") payload["Page"] = window.location.href;

  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(payload),
    });
    const data = (await response.json().catch(() => null)) as
      | { success?: boolean; message?: string }
      | null;
    if (response.ok && data?.success) return { ok: true };
    console.error("Web3Forms rejected the submission:", data?.message || response.status);
    return { ok: false, error: GENERIC_ERROR };
  } catch (err) {
    console.error("Web3Forms request failed:", err);
    return { ok: false, error: GENERIC_ERROR };
  }
}

/** Web3Forms' free plan has no attachments, so the email records the file name instead. */
export function describeArtwork(file: File | null): string | undefined {
  if (!file) return undefined;
  return `${file.name} (customer selected this file on the website — ask them to email it)`;
}
