import { siteConfig } from "./site";

export interface PolicyTableData {
  headers: string[];
  rows: string[][];
}

export interface PolicyFaqItem {
  question: string;
  answer: string;
}

export interface PolicySection {
  id: string;
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  faqs?: PolicyFaqItem[];
  afterParagraphs?: string[];
  table?: PolicyTableData;
  relatedLinks?: { label: string; href: string }[];
}

export interface PolicyDocumentData {
  slug: string;
  aliases?: string[];
  breadcrumbLabel: string;
  badgeLabel?: string;
  metaTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  h1: string;
  lastUpdated?: string;
  atAGlance: string[];
  sections: PolicySection[];
  extraSchema?: Record<string, unknown>;
  sidebarLinksTitle?: string;
  sidebarLinks?: { label: string; href: string }[];
}

const CONTACT_EMAIL = siteConfig.contact.email;
const CONTACT_PHONE = siteConfig.contact.phone;

export const POLICY_DOCUMENTS: Record<
  "privacy" | "returns" | "shipping" | "terms",
  PolicyDocumentData
> = {
  privacy: {
    slug: "privacy-policy",
    breadcrumbLabel: "Privacy Policy",
    metaTitle: "Privacy Policy | Australian Custom Boxes",
    metaDescription:
      "How Australian Custom Boxes collects, uses, and protects your personal information, including cookies, analytics, payments, and marketing emails.",
    canonicalUrl: "https://www.australiancustomboxes.com.au/privacy-policy/",
    h1: "Privacy Policy",
    lastUpdated: "December 2026",
    atAGlance: [
      "This policy explains what personal information Australian Custom Boxes collects, why we collect it and how we protect it. We follow the Australian Privacy Principles, and we never sell your information.",
    ],
    sections: [
      {
        id: "who-we-are",
        heading: "1. Who We Are",
        paragraphs: [
          "Australian Custom Boxes is a packaging business based in Melbourne, Victoria. We follow the Australian Privacy Principles in the Privacy Act 1988 (Cth) when we handle your personal information.",
        ],
      },
      {
        id: "what-we-collect",
        heading: "2. What We Collect",
        paragraphs: [
          "We only collect information we need to quote, make and deliver your order and to run our business.",
        ],
        table: {
          headers: ["Type", "Examples", "When we collect it"],
          rows: [
            [
              "Contact details",
              "Name, business name, email, phone, delivery address",
              "Quote requests, orders, messages",
            ],
            [
              "Order details",
              "Product specs, quantities, artwork and files you send",
              "Quotes and orders",
            ],
            [
              "Payment details",
              "Billing name and address",
              "Checkout (card details are handled by our payment providers, not stored by us)",
            ],
            [
              "Messages",
              "Emails, chat and WhatsApp messages",
              "When you contact us",
            ],
            [
              "Website data",
              "Pages visited, device and browser type, approximate location, referring site",
              "Through cookies and analytics when you use our website",
            ],
            [
              "Reviews",
              "Your name, business name and review",
              "If you leave a review",
            ],
          ],
        },
        afterParagraphs: [
          "You can browse our website without telling us who you are. To quote or fill an order, we need your contact details.",
        ],
      },
      {
        id: "how-we-use-it",
        heading: "3. How We Use It",
        bullets: [
          "To prepare quotes, dielines, proofs and samples",
          "To make, deliver and support your order",
          "To process payments and prevent fraud",
          "To reply to your questions and messages",
          "To send marketing emails, only if you've agreed (see section 6)",
          "To improve our website, products and service",
          "To meet our legal, tax and accounting obligations",
        ],
      },
      {
        id: "who-we-share-it-with",
        heading: "4. Who We Share It With",
        paragraphs: ["We only share what's needed for each task:"],
        bullets: [
          "Production partners in Australia who help make your order",
          "Carriers that deliver your order (name, address and phone)",
          "Payment providers: Stripe for card payments, plus PayPal, Afterpay and Zip if you choose them. They handle your payment details under their own privacy policies.",
          "Website and marketing tools: Google Analytics, Meta (Facebook) Pixel, our live chat and WhatsApp service, and our email marketing provider",
          "Professional advisers, such as our accountant, and government authorities where the law requires it",
        ],
        afterParagraphs: [
          "We don't sell, rent or trade your personal information.",
          "Some of these providers, such as Google, Meta and our payment and email services, may store information on servers outside Australia, including in the United States. We use providers that protect personal information to a standard comparable to Australian law.",
        ],
      },
      {
        id: "cookies-and-tracking",
        heading: "5. Cookies and Tracking",
        paragraphs: ["Our website uses cookies and similar tools to:"],
        bullets: [
          "Keep the website working, such as remembering your quote form progress",
          "Measure how people use the site, through Google Analytics",
          "Measure and show our ads on Facebook and Instagram, through the Meta Pixel",
          "Run our live chat and WhatsApp widget",
        ],
        afterParagraphs: [
          "You can block or delete cookies in your browser settings. You can also opt out of Google Analytics with Google's browser add-on, and adjust ad preferences in your Meta account settings. Some parts of the site may not work properly without cookies.",
        ],
      },
      {
        id: "marketing-emails",
        heading: "6. Marketing Emails",
        paragraphs: [
          "We only send marketing emails, such as newsletters and offers, to people who have agreed to receive them. Every marketing email identifies us and includes an unsubscribe link. If you unsubscribe, we'll stop within 5 working days. Order and service emails, such as proofs and delivery updates, are sent as part of your order.",
        ],
      },
      {
        id: "how-we-protect-it",
        heading: "7. How We Protect It",
        paragraphs: [
          "We store your information with reputable providers and limit access to the people who need it to do their job. We keep information only as long as we need it for the purposes above or as the law requires, such as tax records, and then delete it or de-identify it.",
          "If a data breach is likely to cause you serious harm, we'll tell you and take steps to reduce the harm.",
        ],
      },
      {
        id: "accessing-or-correcting",
        heading: "8. Accessing or Correcting Your Information",
        paragraphs: [
          `You can ask to see the personal information we hold about you, or ask us to correct it, by emailing ${CONTACT_EMAIL}. We'll respond within 30 days. We may need to confirm your identity first.`,
        ],
      },
      {
        id: "complaints",
        heading: "9. Complaints",
        paragraphs: [
          `If you're concerned about how we've handled your personal information, email ${CONTACT_EMAIL} and we'll respond within 30 days. If you're not satisfied with our response, you can contact the Office of the Australian Information Commissioner (OAIC) at oaic.gov.au.`,
        ],
      },
      {
        id: "changes-to-policy",
        heading: "10. Changes to This Policy",
        paragraphs: [
          "We may update this policy from time to time. The latest version will always be on this page, with the date it was updated.",
        ],
      },
      {
        id: "contact-us",
        heading: "11. Contact Us",
        paragraphs: [
          `Australian Custom Boxes, 20 Directions Drive, Greenvale VIC 3059 · Email: ${CONTACT_EMAIL} · Phone: ${CONTACT_PHONE}`,
        ],
        relatedLinks: [{ label: "Contact our Melbourne team", href: "/contact-us" }],
      },
    ],
  },

  returns: {
    slug: "return-policy",
    breadcrumbLabel: "Return Policy",
    metaTitle: "Return Policy | Australian Custom Boxes",
    metaDescription:
      "Our return policy for custom printed packaging: how to report a defect or transit damage, what we fix, and your rights under Australian Consumer Law.",
    canonicalUrl: "https://www.australiancustomboxes.com.au/return-policy/",
    h1: "Return Policy",
    lastUpdated: "December 2026",
    atAGlance: [
      "Custom printed packaging is made to your order, so we don't accept change-of-mind returns. If we make a mistake or your order is faulty, we'll reprint it or refund you. Your Australian Consumer Law rights always apply.",
    ],
    sections: [
      {
        id: "australian-consumer-law",
        heading: "Your Rights Under Australian Consumer Law",
        paragraphs: [
          "Our goods come with guarantees that cannot be excluded under the Australian Consumer Law. You are entitled to a replacement or refund for a major failure and compensation for any other reasonably foreseeable loss or damage. You are also entitled to have the goods repaired or replaced if the goods fail to be of acceptable quality and the failure does not amount to a major failure.",
          "Nothing in this policy limits those rights. This policy explains how we handle problems so they're fixed quickly.",
        ],
      },
      {
        id: "no-change-of-mind",
        heading: "Why We Don't Accept Change-of-Mind Returns",
        paragraphs: [
          "Every order is printed with your artwork, cut to your size and made for you. We can't resell it to anyone else. That's why we send a free digital proof and a free printed sample before production: so you can check the design, size and colour before the full run.",
          "Once you've approved your proof, a change of mind about the design, size, quantity or colour is not a reason for a return or refund.",
        ],
      },
      {
        id: "what-we-fix",
        heading: "What We Fix",
        paragraphs: ["We'll fix the problem when your order:"],
        bullets: [
          "Has a print or production defect, such as smudged print, misaligned cuts, wrong creasing or boxes that don't fold as designed",
          "Doesn't match the proof you approved, such as the wrong artwork, wrong size or wrong material",
          "Is short on quantity compared with your order",
          "Arrived damaged in transit (see below)",
        ],
      },
      {
        id: "how-to-report",
        heading: "How to Report a Problem",
        bullets: [
          `Tell us within 14 days of delivery. Email ${CONTACT_EMAIL} with your order number. Reporting quickly helps us fix it fast and check the rest of the batch. It doesn't limit your rights under the Australian Consumer Law.`,
          "Send clear photos of the problem, the outer carton and the shipping label.",
          "Keep the goods. Please hold onto the affected items until we've reviewed your claim. We may ask you to return a sample, at our cost.",
        ],
        afterParagraphs: [
          "We reply to claims within 2 working hours during business hours, Monday to Friday, 9am to 5pm Melbourne time.",
        ],
      },
      {
        id: "what-happens-next",
        heading: "What Happens Next",
        paragraphs: [
          "If the problem is our fault, we'll reprint the affected items at no cost to you and ship them free. If a reprint isn't possible, we'll refund you for the affected items. Where the law gives you the choice of remedy, such as a major failure, you choose between a replacement and a refund.",
        ],
      },
      {
        id: "damaged-in-transit",
        heading: "Damaged in Transit",
        paragraphs: [
          "If your order arrives damaged, please send photos of the damaged goods and packaging within 48 hours of delivery. We'll lodge the claim with the carrier and reprint the damaged items. You don't need to deal with the carrier yourself.",
        ],
        relatedLinks: [{ label: "View Shipping Policy", href: "/shipping-policy" }],
      },
      {
        id: "not-defects",
        heading: "Things That Aren't Defects",
        paragraphs: [
          "Custom printing has some normal limits. These are not treated as defects:",
        ],
        bullets: [
          "Slight colour variation. Colours on screen look different from colours in print, and the same artwork can print slightly differently on white, kraft or coated board, or between print runs. Pantone matching reduces this, but small variation is normal.",
          "Errors in approved artwork. We check every file, but spelling, text, barcodes and details on the proof you approve are your responsibility.",
          "Damage after delivery, such as from storage, handling or use the packaging wasn't designed for.",
        ],
      },
      {
        id: "refunds",
        heading: "Refunds",
        paragraphs: [
          "Approved refunds go back to your original payment method within 5–10 business days.",
        ],
      },
      {
        id: "questions",
        heading: "Questions",
        paragraphs: [
          `Email ${CONTACT_EMAIL} or call ${CONTACT_PHONE}, Monday to Friday, 9am to 5pm Melbourne time.`,
        ],
        relatedLinks: [{ label: "Contact Us", href: "/contact-us" }],
      },
    ],
  },

  shipping: {
    slug: "shipping-policy",
    breadcrumbLabel: "Shipping Policy",
    metaTitle: "Shipping Policy | Free Delivery Australia-Wide | ACB",
    metaDescription:
      "Free shipping on every custom packaging order, Australia-wide. Production 6–8 business days, tracked delivery, transit damage reprinted. Read our policy.",
    canonicalUrl: "https://www.australiancustomboxes.com.au/shipping-policy/",
    h1: "Shipping and Delivery Policy",
    lastUpdated: "December 2026",
    atAGlance: [
      "Australian Custom Boxes ships every custom packaging order free, Australia-wide, from Melbourne. Production takes 6–8 business days after proof approval, orders travel tracked with trusted carriers, and transit damage reported within 48 hours is reprinted.",
      "At Australian Custom Boxes, every product is custom-made to order in Australia. This Shipping and Delivery Policy explains how and when your order is produced and delivered anywhere in Australia.",
    ],
    sections: [
      {
        id: "production-time",
        heading: "1. Production Time",
        paragraphs: ["Production begins once:"],
        bullets: [
          "You have approved your final artwork and digital proof, and",
          "Payment has been received as set out in your quote.",
        ],
        afterParagraphs: [
          "Standard production time: 6–8 business days. Business days are Monday to Friday, excluding Victorian public holidays. If you have a firm deadline, such as a launch, event or market day, tell us when you request your quote and we will confirm whether we can meet it before you order.",
        ],
      },
      {
        id: "delivery-timeframes",
        heading: "2. Delivery Timeframes (Australia)",
        paragraphs: [
          "Once production is complete, your order is packed and dispatched from Melbourne. Your estimated delivery time is confirmed in your quote, based on your postcode and the size of your order.",
          "As a guide:",
        ],
        bullets: [
          "Metro areas (Melbourne, Sydney, Brisbane, Adelaide, Perth, Hobart, Canberra, Darwin) usually arrive fastest.",
          "Regional and remote areas, including parts of WA, NT, QLD and Tasmania, can take longer.",
        ],
        afterParagraphs: [
          "Delivery estimates are not guaranteed and may change during peak periods (such as Christmas, Black Friday and end of financial year), carrier delays, or severe weather, bushfires, floods and other unforeseen events. If your order is running late, we will tell you as soon as we know.",
        ],
      },
      {
        id: "services-and-tracking",
        heading: "3. Shipping Services and Tracking",
        paragraphs: [
          "We ship with trusted Australian carriers, chosen for each order based on its size, weight and destination. All orders are sent with tracked delivery.",
          "Once your order is dispatched:",
        ],
        bullets: [
          "We email you a tracking number",
          "You can follow your delivery online until it arrives",
        ],
      },
      {
        id: "shipping-charges",
        heading: "4. Shipping Charges",
        paragraphs: [
          "Shipping is free on every order, Australia-wide. There is no minimum spend and no extra charge for regional or remote postcodes.",
          "The only shipping cost you may pay is for a physical sample: the sample itself is free, and sample shipping is confirmed before we send it.",
        ],
      },
      {
        id: "delivery-requirements",
        heading: "5. Delivery Requirements",
        paragraphs: ["Please make sure:"],
        bullets: [
          "Your delivery address is complete and correct, including unit number, business name and postcode",
          "Someone can receive the delivery, or that the carrier can leave it safely at the address",
        ],
        afterParagraphs: [
          "Larger orders may arrive as several cartons or on a pallet. If your site has access limits, such as a loading dock, stairs, set receiving hours or no forklift, tell us when you order so we can arrange the right delivery.",
          "If an order is delayed or returned because the address was wrong or incomplete, or because a delivery was missed, we will help arrange redelivery. Any extra carrier charges for redelivery will be confirmed with you first.",
          "We do not offer pickup from our facility.",
        ],
      },
      {
        id: "delivery-area",
        heading: "6. Delivery Area",
        paragraphs: [
          "We deliver to all states and territories of Australia, including regional and remote areas.",
          "We do not currently ship outside Australia. If you need international delivery, contact us and we will let you know if we can help.",
        ],
      },
      {
        id: "damaged-or-missing",
        heading: "7. Damaged or Missing Items",
        paragraphs: [
          "If your order arrives damaged in transit or is missing cartons, notify us within 48 hours of delivery. Please send:",
        ],
        bullets: [
          "Your order number",
          "Photos of the outer cartons and the affected items",
          "The number of cartons or units affected",
        ],
        afterParagraphs: [
          "We will lodge the claim with the carrier and reprint the affected items for you. Reporting within 48 hours helps us claim from the carrier quickly. Your rights under the Australian Consumer Law are not affected if you report later.",
          "Printing defects that are not caused by transit are covered by our Return Policy.",
        ],
        relatedLinks: [{ label: "Read Return Policy", href: "/return-policy" }],
      },
      {
        id: "delays-beyond-control",
        heading: "8. Delays Beyond Our Control",
        paragraphs: [
          "We are not responsible for delays caused by events outside our reasonable control, including:",
        ],
        bullets: [
          "Carrier disruptions or industrial action",
          "Severe weather, bushfires or floods",
          "Supply shortages",
          "Public health or national emergencies",
        ],
        afterParagraphs: [
          "If one of these affects your order, we will contact you as soon as reasonably possible with a new estimate and your options.",
        ],
      },
      {
        id: "responsibility-after-delivery",
        heading: "9. Responsibility After Delivery",
        paragraphs: [
          "Once your order has been delivered to the address you gave us, as confirmed by the carrier's tracking, responsibility for it passes to you. Please check your delivery and report any transit damage or missing cartons within 48 hours, as set out in section 7.",
        ],
      },
      {
        id: "acl-rights",
        heading: "10. Your Rights Under Australian Consumer Law",
        paragraphs: [
          "Our goods come with guarantees that cannot be excluded under the Australian Consumer Law. Nothing in this policy limits your rights under the Australian Consumer Law. You are entitled to a replacement or refund for a major failure and compensation for any other reasonably foreseeable loss or damage. You are also entitled to have the goods repaired or replaced if the goods fail to be of acceptable quality and the failure does not amount to a major failure.",
        ],
      },
      {
        id: "questions-delivery",
        heading: "Questions About Your Delivery?",
        paragraphs: [
          `Contact us Monday to Friday, 9am–5pm (Melbourne time): Email ${CONTACT_EMAIL} or Phone ${CONTACT_PHONE}.`,
        ],
        relatedLinks: [{ label: "Contact Us", href: "/contact-us" }],
      },
    ],
  },

  terms: {
    slug: "terms-and-conditions",
    breadcrumbLabel: "Terms and Conditions",
    metaTitle: "Terms and Conditions | Australian Custom Boxes",
    metaDescription:
      "The terms that apply to quotes, proofs, payment, production, cancellation, and delivery for custom packaging ordered from Australian Custom Boxes.",
    canonicalUrl: "https://www.australiancustomboxes.com.au/terms-and-conditions/",
    h1: "Terms and Conditions",
    lastUpdated: "December 2026",
    atAGlance: [
      "These terms cover every order with Australian Custom Boxes: quotes, proofs, payment, production, cancellation and delivery. Orders are made to your approved proof, and your Australian Consumer Law rights always apply.",
    ],
    sections: [
      {
        id: "about-these-terms",
        heading: "1. About These Terms",
        paragraphs: [
          'These terms apply when you request a quote, place an order or use the website australiancustomboxes.com.au. "We", "us" and "our" means Australian Custom Boxes, Melbourne, Victoria. "You" means the person or business placing the order.',
          "By placing an order, you agree to these terms. Nothing in these terms excludes, restricts or changes any right you have under the Australian Consumer Law or any other law that can't be excluded.",
        ],
      },
      {
        id: "quotes",
        heading: "2. Quotes",
        bullets: [
          "Quotes are based on the details you give us: size, quantity, material, print and finishes.",
          "A quote is valid for 30 days unless it says otherwise.",
          "If the job changes after the quote, such as a new size, extra colours or a different quantity, we'll send an updated quote before going ahead.",
          "Our minimum order is 50 units per product unless your quote says otherwise.",
          "All prices are in Australian dollars and include GST, unless stated otherwise.",
          "Shipping is free on every order to any address in Australia.",
        ],
      },
      {
        id: "placing-an-order",
        heading: "3. Placing an Order",
        paragraphs: [
          "Your order is confirmed when you accept your quote and complete payment as stated in your quote or invoice. We'll then send your free dieline and digital proof.",
        ],
      },
      {
        id: "proofs-and-artwork",
        heading: "4. Proofs and Artwork",
        bullets: [
          "We send a free digital proof for every order, and you can request a free printed sample (you cover sample shipping).",
          "Production starts only after you approve your proof in writing.",
          "We check every file for print problems such as low-resolution images, missing bleed and text too close to a cut line, and we'll flag anything we notice. Final responsibility for the artwork is yours, including spelling, text, barcodes, regulatory information, panel position and colour choices on the approved proof.",
          "Colours on screen and on a digital proof can look different from the printed result. Slight colour variation between proof, sample and production, between print runs, and between materials such as white board and kraft is normal. Pantone matching reduces variation but can't remove it entirely.",
        ],
      },
      {
        id: "intellectual-property",
        heading: "5. Your Artwork and Intellectual Property",
        bullets: [
          "You confirm that you own, or have permission to use, every logo, image, font, trademark and text you send us.",
          "You're responsible for any claim that your artwork infringes someone else's rights.",
          "You keep ownership of your artwork. We only use it to produce your order, unless you give us permission to show it in our portfolio.",
          "Dielines and templates we create remain ours, but you can use them for orders with us.",
        ],
      },
      {
        id: "payment",
        heading: "6. Payment",
        bullets: [
          "Payment terms are as confirmed on your written quote or invoice prior to production.",
          "We accept bank transfer, credit and debit cards (processed securely by Stripe), PayPal, Afterpay and Zip.",
          "Afterpay and Zip are subject to their own terms and approval.",
        ],
      },
      {
        id: "production-and-delivery",
        heading: "7. Production and Delivery",
        bullets: [
          "Production takes 6 to 8 business days after proof approval. Business days are Monday to Friday, excluding Victorian public holidays.",
          "Delivery estimates are given in your quote. Carriers sometimes run late, and we're not responsible for carrier delays outside our control, but we'll help you chase any late delivery.",
          "Our shipping policy has full delivery details.",
        ],
        relatedLinks: [{ label: "View Shipping Policy", href: "/shipping-policy" }],
      },
      {
        id: "changes-and-cancellation",
        heading: "8. Changes and Cancellation",
        bullets: [
          `You can cancel or change your order at any time by emailing ${CONTACT_EMAIL}.`,
          "If you cancel before we start any work, we'll refund what you've paid in full.",
          "If you cancel after work has started, we'll charge for the work already completed, such as design, dieline, proofing, materials ordered, setup and any printing done, and refund the balance.",
          "Changes after proof approval may change the price and the production date.",
        ],
      },
      {
        id: "defects-damage-returns",
        heading: "9. Defects, Damage and Returns",
        paragraphs: [
          "Custom printed goods are made to your order, so we don't accept change-of-mind returns. If an order is faulty, doesn't match your approved proof, or arrives damaged, we'll fix it as set out in our return policy. Your Australian Consumer Law rights always apply.",
        ],
        relatedLinks: [{ label: "View Return Policy", href: "/return-policy" }],
      },
      {
        id: "limitation-of-liability",
        heading: "10. Limitation of Liability",
        paragraphs: [
          "To the extent permitted by law, and except for any rights you have under the Australian Consumer Law:",
        ],
        bullets: [
          "Our liability for any order is limited to reprinting the goods or refunding the price you paid for them",
          "We're not liable for indirect or consequential loss, such as lost profits or missed launch dates, caused by delays outside our reasonable control",
        ],
      },
      {
        id: "privacy",
        heading: "11. Privacy",
        paragraphs: [
          "We handle your personal information as described in our privacy policy.",
        ],
        relatedLinks: [{ label: "View Privacy Policy", href: "/privacy-policy" }],
      },
      {
        id: "changes-to-terms",
        heading: "12. Changes to These Terms",
        paragraphs: [
          "We may update these terms from time to time. The version on this page when you place your order applies to that order.",
        ],
      },
      {
        id: "governing-law",
        heading: "13. Governing Law",
        paragraphs: [
          "These terms are governed by the laws of Victoria, Australia, and you agree to the jurisdiction of the courts of Victoria.",
        ],
      },
      {
        id: "contact-terms",
        heading: "14. Contact",
        paragraphs: [
          `Questions about these terms? Email ${CONTACT_EMAIL} or call ${CONTACT_PHONE}, Monday to Friday, 9am to 5pm Melbourne time.`,
        ],
        relatedLinks: [{ label: "Contact Us", href: "/contact-us" }],
      },
    ],
  },
};
