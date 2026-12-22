import React from "react";
import { siteConfig } from "@/config/site";

const PHONE_DIGITS = siteConfig.contact.phone.replace(/\D/g, "");
const WHATSAPP_MESSAGE = "Hi Australian Custom Boxes, I'd like a quote for custom packaging.";

interface ContactTab {
  key: string;
  label: string;
  detail: string;
  href: string;
  external?: boolean;
  /** Tailwind classes for the coloured tab. */
  tone: string;
  icon: React.ReactNode;
}

const iconClass = "h-[18px] w-[18px] lg:h-5 lg:w-5 shrink-0";

const TABS: ContactTab[] = [
  {
    key: "whatsapp",
    label: "WhatsApp",
    detail: "Chat with us",
    href: `https://wa.me/${PHONE_DIGITS}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
    external: true,
    tone: "bg-[#25D366] text-white shadow-[0_10px_24px_-10px_rgba(37,211,102,0.9)]",
    icon: (
      <svg viewBox="0 0 32 32" aria-hidden="true" className={iconClass} fill="currentColor">
        <path d="M16.004 3.2C8.94 3.2 3.2 8.938 3.2 16c0 2.256.59 4.46 1.712 6.404L3.2 28.8l6.565-1.68A12.76 12.76 0 0 0 16.004 28.8C23.066 28.8 28.8 23.062 28.8 16S23.066 3.2 16.004 3.2Zm0 23.27c-1.97 0-3.9-.53-5.583-1.533l-.4-.237-3.896.997 1.04-3.8-.26-.39A10.47 10.47 0 0 1 5.53 16c0-5.776 4.7-10.47 10.474-10.47 5.772 0 10.466 4.694 10.466 10.47 0 5.775-4.694 10.47-10.466 10.47Zm5.742-7.84c-.315-.157-1.86-.917-2.148-1.022-.288-.105-.498-.157-.708.158-.21.314-.812 1.022-.996 1.232-.183.21-.367.236-.682.079-.315-.158-1.33-.49-2.533-1.563-.936-.835-1.568-1.866-1.752-2.18-.183-.315-.02-.485.138-.642.142-.141.315-.367.472-.55.158-.184.21-.315.315-.525.105-.21.053-.394-.026-.551-.079-.158-.708-1.705-.97-2.335-.256-.613-.515-.53-.708-.54l-.603-.01c-.21 0-.551.078-.84.393-.288.315-1.1 1.075-1.1 2.62 0 1.547 1.126 3.042 1.283 3.252.158.21 2.217 3.383 5.37 4.745.75.324 1.336.517 1.792.662.753.24 1.438.206 1.98.125.604-.09 1.86-.76 2.122-1.494.262-.735.262-1.364.183-1.495-.078-.13-.288-.21-.603-.367Z" />
      </svg>
    ),
  },
  {
    key: "call",
    label: "Call us",
    detail: siteConfig.contact.phone,
    href: `tel:+${PHONE_DIGITS}`,
    tone: "bg-[#F2B329] text-[#041F49] shadow-[0_10px_24px_-10px_rgba(242,179,41,0.95)]",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={iconClass} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
  {
    key: "email",
    label: "Email us",
    detail: siteConfig.contact.email,
    href: `mailto:${siteConfig.contact.email}?subject=${encodeURIComponent("Custom packaging enquiry")}`,
    tone: "bg-[#2F7FE6] text-white shadow-[0_10px_24px_-10px_rgba(47,127,230,0.9)]",
    icon: (
      <svg viewBox="0 0 24 24" aria-hidden="true" className={iconClass} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
        <path d="m3 6.5 9 6.5 9-6.5" />
      </svg>
    ),
  },
];

/**
 * Floating contact tabs (WhatsApp, Call, Email) pinned to the right edge, vertically
 * centred, so on mobile they never sit on top of the fixed bottom navigation.
 * Desktop: hovering a tab slides it out with its label.
 */
export function FloatingContactTabs() {
  return (
    <nav
      aria-label="Contact us"
      className="fixed right-0 top-1/2 z-40 -translate-y-1/2 flex flex-col items-end gap-2 lg:gap-2.5 print:hidden"
      style={{ fontFamily: "var(--font-libre-franklin), 'Libre Franklin', sans-serif" }}
    >
      {TABS.map((tab) => (
        <a
          key={tab.key}
          href={tab.href}
          {...(tab.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          aria-label={`${tab.label}: ${tab.detail}`}
          title={`${tab.label} · ${tab.detail}`}
          className={`group flex items-center rounded-l-xl lg:rounded-l-2xl pl-2.5 pr-2 py-2.5 lg:pl-3.5 lg:pr-3 lg:py-3 ${tab.tone} translate-x-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-x-0.5 hover:brightness-[1.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#041F49]`}
        >
          {tab.icon}
          <span className="hidden lg:block max-w-0 overflow-hidden whitespace-nowrap opacity-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:max-w-[220px] group-hover:opacity-100 group-hover:pl-2.5 group-focus-visible:max-w-[220px] group-focus-visible:opacity-100 group-focus-visible:pl-2.5">
            <span className="block text-[12.5px] font-bold leading-tight">{tab.label}</span>
            <span className="block text-[11px] font-medium leading-tight opacity-85">{tab.detail}</span>
          </span>
        </a>
      ))}
    </nav>
  );
}

export default FloatingContactTabs;
