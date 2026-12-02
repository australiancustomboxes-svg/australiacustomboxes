import React from "react";
import { Mail, Phone } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function ContactSocialPillBar() {
  return (
    <div className="mt-7 sm:mt-8 mx-auto max-w-[740px] rounded-2xl sm:rounded-full border border-[#DCE4EF] bg-white px-5 py-4 sm:px-8 sm:py-3.5 shadow-[0_12px_32px_-12px_rgba(4,31,73,0.14)]">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 sm:gap-5 text-[13px] sm:text-[13.5px] font-medium text-[#041F49]">
        <a
          href={`tel:${siteConfig.contact.phone.replace(/\s+/g, "")}`}
          className="inline-flex items-center gap-2 hover:text-[#B88B32] transition-colors"
        >
          <Phone className="w-4 h-4 text-[#041F49] shrink-0" />
          <span>{siteConfig.contact.phone}</span>
        </a>

        <span
          aria-hidden="true"
          className="hidden sm:block h-4 w-px bg-[#CBD5E1]"
        />

        <a
          href={`mailto:${siteConfig.contact.email}`}
          className="inline-flex items-center gap-2 hover:text-[#B88B32] transition-colors break-all sm:break-normal"
        >
          <Mail className="w-4 h-4 text-[#041F49] shrink-0" />
          <span>{siteConfig.contact.email}</span>
        </a>

        <span
          aria-hidden="true"
          className="hidden sm:block h-4 w-px bg-[#CBD5E1]"
        />

        <div className="flex items-center gap-4 text-[#041F49]">
          <a
            href={siteConfig.links.facebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Australian Custom Boxes on Facebook"
            className="hover:text-[#F2B329] transition-colors p-1"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 fill-current"
              aria-hidden="true"
            >
              <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5h1.6V4.9c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1V11H7.5v3h2.8v8h3.2z" />
            </svg>
          </a>
          <a
            href={siteConfig.links.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Australian Custom Boxes on Instagram"
            className="hover:text-[#F2B329] transition-colors p-1"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 fill-none stroke-current stroke-[2]"
              aria-hidden="true"
            >
              <rect x="3" y="3" width="18" height="18" rx="5" />
              <circle cx="12" cy="12" r="4" />
              <circle
                cx="17.5"
                cy="6.5"
                r="1"
                fill="currentColor"
                stroke="none"
              />
            </svg>
          </a>
          <a
            href={siteConfig.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Australian Custom Boxes on LinkedIn"
            className="hover:text-[#F2B329] transition-colors p-1"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-4 h-4 fill-current"
              aria-hidden="true"
            >
              <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.17 8.22C14.37 8.22 13.45 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.06 12.11 17.06 13.6V19.5H20.44V13.02Z" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
