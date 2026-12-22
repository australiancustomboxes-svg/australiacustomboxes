import type { PolicyDocumentData } from "./policyPagesData";
import { siteConfig } from "./site";

const INFO_SIDEBAR_LINKS = [
  { label: "How It Works", href: "/how-it-works/" },
  { label: "Materials & Sustainability", href: "/materials/" },
  { label: "Artwork Guidelines", href: "/artwork-guidelines" },
  { label: "Free Box Samples", href: "/samples/" },
  { label: "Industries We Serve", href: "/industries" },
  { label: "Customer Reviews", href: "/reviews" },
  { label: "FAQ", href: "/faq/" },
];

const FAQ_SECTIONS_LIST = [
  {
    id: "ordering",
    heading: "Ordering",
    faqs: [
      {
        question: "What is your minimum order?",
        answer: "50 units, on every product: boxes, paper bags and accessories.",
      },
      {
        question: "How do I get a price?",
        answer:
          "Use our quote form with your product size, quantity and style. We reply within 2 working hours, Monday to Friday.",
      },
      {
        question: "Do you give prices at different quantities?",
        answer:
          "Yes. Every quote shows two or three quantities, so you can see where the price per unit drops.",
      },
      {
        question: "Can I order more than one design?",
        answer:
          "Yes. Ask in your quote and we'll confirm how the 50-unit minimum applies to your designs.",
      },
    ],
  },
  {
    id: "timing",
    heading: "Timing",
    faqs: [
      {
        question: "How long does production take?",
        answer:
          "6 to 8 business days after you approve your proof. Delivery time is added on top and estimated in your quote.",
      },
      {
        question: "Can you meet my deadline?",
        answer:
          "Tell us your date when you request a quote. Approving your proof quickly is the best way to stay on time. Allow at least four weeks in October to December.",
      },
    ],
  },
  {
    id: "samples-proofs-artwork",
    heading: "Samples, Proofs and Artwork",
    faqs: [
      {
        question: "Do I get a proof before printing?",
        answer:
          "Yes. Every order includes a free dieline and a free digital proof. Nothing prints until you approve it.",
      },
      {
        question: "Can I get a printed sample?",
        answer:
          "Yes. A printed sample is free; you only cover sample shipping. See free samples.",
      },
      {
        question: "I don't have a designer. Can you help?",
        answer:
          "Send your logo and brand colours and we'll lay out your design on the dieline.",
      },
      {
        question: "What file types do you need?",
        answer:
          "Vector PDF or AI files are best, with 3 mm bleed and images at 300 dpi. See our artwork guidelines.",
      },
      {
        question: "Can you match my brand colours?",
        answer:
          "Yes. We offer Pantone (PMS) matching. Slight variation between materials and print runs is normal.",
      },
    ],
  },
  {
    id: "materials-and-printing",
    heading: "Materials and Printing",
    faqs: [
      {
        question: "What materials do you use?",
        answer:
          "Paperboard and cardstock, kraft paperboard in brown, white and black, corrugated board in E-flute, B-flute and double wall, rigid greyboard from 1.5 to 3 mm, and kraft, art paper and greaseproof paper for bags. See materials.",
      },
      {
        question: "Is your food packaging food safe?",
        answer:
          "Our food boxes use food-grade board that's grease-resistant with no added PFAS.",
      },
      {
        question: "Where are your products made?",
        answer:
          "In Australia, in our own facility and with our Australian production partners.",
      },
      {
        question: "What printing and finishes do you offer?",
        answer:
          "Digital, offset and flexo printing in CMYK or Pantone, with matte, gloss or soft-touch lamination, foil, spot UV and embossing.",
      },
    ],
  },
  {
    id: "shipping-and-payment",
    heading: "Shipping and Payment",
    faqs: [
      {
        question: "How much is shipping?",
        answer: "Free, on every order, anywhere in Australia.",
      },
      {
        question: "Do you ship overseas?",
        answer: "Not currently. We ship within Australia only.",
      },
      {
        question: "Can I pick up my order?",
        answer: "No, we don't offer pickup. Every order is delivered free.",
      },
      {
        question: "How can I pay?",
        answer:
          "Bank transfer, credit or debit card, PayPal, Afterpay or Zip.",
      },
    ],
  },
  {
    id: "problems-and-returns",
    heading: "Problems and Returns",
    faqs: [
      {
        question: "What if my order arrives damaged?",
        answer:
          "Send photos within 48 hours of delivery. We'll handle the carrier claim and reprint the damaged items.",
      },
      {
        question: "What if there's a print defect?",
        answer:
          "Tell us within 14 days of delivery, with photos. If it's our error, we reprint, or refund if a reprint isn't possible. See our return policy.",
      },
      {
        question: "Can I return boxes if I change my mind?",
        answer:
          "No. Custom printed packaging is made to your order and can't be resold, which is why every order includes a free proof and sample first. Your Australian Consumer Law rights always apply.",
      },
      {
        question: "Can I cancel an order?",
        answer:
          "Yes. If work has started, we charge for the work already completed and refund the rest. See our terms.",
      },
    ],
  },
] as const;

export const INFO_PAGE_DOCS: PolicyDocumentData[] = [
  {
    slug: "materials",
    aliases: ["materials-and-sustainability", "materials-library", "eco-packaging"],
    breadcrumbLabel: "Materials & Sustainability",
    badgeLabel: "Materials & Recycling Guide",
    metaTitle: "Packaging Materials | Paperboard, Kraft, Rigid, Corrugated",
    metaDescription:
      "Compare the paperboard, kraft, corrugated, rigid and paper bag materials we use, with thicknesses, best uses and honest notes on recycling.",
    canonicalUrl:
      "https://www.australiancustomboxes.com.au/materials/",
    h1: "Our Packaging Materials",
    atAGlance: [
      "We make packaging from paperboard, cardstock, kraft, corrugated board, rigid greyboard and paper, all made in Australia. Food board is grease-resistant with no added PFAS. Most paper-based packaging can go in kerbside recycling when clean.",
    ],
    sidebarLinksTitle: "Helpful Guides",
    sidebarLinks: INFO_SIDEBAR_LINKS,
    sections: [
      {
        id: "choosing-right-material",
        heading: "Choosing the Right Material",
        table: {
          headers: ["Material", "Thickness", "Best for"],
          rows: [
            [
              "White paperboard (SBS)",
              "250 to 400 gsm",
              "Folding cartons, food, bakery, cosmetics and retail boxes",
            ],
            [
              "Cardstock",
              "Lighter end of the paperboard range",
              "Inserts, dividers, sleeves, belly bands, tags",
            ],
            [
              "Kraft paperboard",
              "Brown, white or black, same range as paperboard",
              "Natural-look food, retail, candle and gift boxes",
            ],
            [
              "Corrugated board",
              "E-flute about 1.6 mm, B-flute about 3 mm, double wall about 4.5 mm",
              "Mailers, shipping boxes, pizza boxes, heavier food boxes",
            ],
            [
              "Rigid greyboard",
              "1.5 to 3 mm, wrapped in printed art paper",
              "Magnetic, drawer, lid-and-base and collapsible gift boxes",
            ],
            [
              "Paper bag stock",
              "Kraft (brown, white), art paper, greaseproof food paper",
              "Retail, gift and food paper bags",
            ],
          ],
        },
        afterParagraphs: [
          "Our rule of thumb: light products that won't break suit paperboard. Heavy, fragile or posted products suit corrugated. Keepsake and premium gifts suit rigid board. Tell us what you're packing and we'll recommend the lightest material that protects it.",
        ],
      },
      {
        id: "food-safe-board",
        heading: "Food-Safe Board",
        paragraphs: [
          "Our food packaging uses food-grade board that's grease-resistant with no added PFAS. Australia banned the import and use of three PFAS chemicals (PFOS, PFOA and PFHxS) from 1 July 2025. Under the Food Standards Code, food businesses must use packaging that's fit for purpose and won't contaminate food.",
        ],
        relatedLinks: [
          { label: "Explore Custom Food Boxes", href: "/custom-food-boxes" },
        ],
      },
      {
        id: "recycling-honestly",
        heading: "Recycling, Honestly",
        bullets: [
          "Paperboard, kraft and corrugated boxes can go in most kerbside recycling bins when they're clean, empty and flattened.",
          "Heavy plastic lamination, large foil areas and plastic windows make recycling harder. If recyclability matters most, choose an unlaminated box with no window.",
          "Greasy food packaging may not be accepted in every council's recycling. Check your local council's rules.",
          "Rigid boxes use recycled greyboard but are made to be kept and reused. Remove magnets before recycling.",
        ],
      },
      {
        id: "what-we-dont-claim",
        heading: "What We Don't Claim",
        paragraphs: [
          'The ACCC expects environmental claims to be specific and backed by evidence, so we don\'t call our packaging "eco-friendly" or "sustainable" without saying exactly why. We don\'t currently hold FSC certification, so we can\'t supply FSC-labelled packaging. If you print a recycling message on your box, keep it specific, such as "Flatten and place in your kerbside recycling bin".',
        ],
      },
      {
        id: "lower-impact-box",
        heading: "Choosing a Lower-Impact Box",
        bullets: [
          "Size the box to your product, so there's less board and less empty space to post.",
          "Skip lamination if your box doesn't need to resist scuffs.",
          "Use a die-cut opening instead of a plastic window.",
          "Choose kraft or unlaminated board for packaging that will be thrown away.",
        ],
        relatedLinks: [
          { label: "Ask Us About Materials", href: "/contact-us" },
          { label: "Get a Free Quote", href: "/get-a-quote" },
        ],
      },
    ],
  },

  {
    slug: "artwork-guidelines",
    aliases: [],
    breadcrumbLabel: "Artwork Guidelines",
    badgeLabel: "Print-Ready Preparation Guide",
    metaTitle: "Packaging Artwork Guidelines | Dieline, Bleed, CMYK",
    metaDescription:
      "How to set up packaging artwork: dielines, 3 mm bleed, safe zones, CMYK and Pantone, 300 dpi images, fonts and file types for print-ready boxes.",
    canonicalUrl:
      "https://www.australiancustomboxes.com.au/artwork-guidelines/",
    h1: "Packaging Artwork Guidelines",
    atAGlance: [
      "Print-ready packaging artwork needs our dieline, 3 mm bleed past every cut, 3 mm safe zones inside folds, CMYK or Pantone colour, 300 dpi images, and fonts outlined. Vector PDF or AI files work best.",
    ],
    sidebarLinksTitle: "Helpful Guides",
    sidebarLinks: INFO_SIDEBAR_LINKS,
    sections: [
      {
        id: "start-with-dieline",
        heading: "Start With Our Free Dieline",
        paragraphs: [
          "A dieline is a flat template of your box showing every panel, fold line, cut line and glue area at actual size. We send you a free dieline sized to your product once you accept your quote. Design on our dieline, not a generic template, so your artwork lines up with the folds.",
          "No designer? Send your logo and brand colours and we'll lay it out for you.",
        ],
      },
      {
        id: "artwork-checklist",
        heading: "The Checklist",
        table: {
          headers: ["Rule", "What to do", "Why"],
          rows: [
            [
              "Bleed",
              "Extend background colour and images 3 mm past every cut line",
              "Stops white edges if the cut shifts slightly",
            ],
            [
              "Safe zone",
              "Keep text and logos at least 3 mm inside fold and cut lines",
              "Stops text being cut off or wrapping round a fold",
            ],
            [
              "Colour mode",
              "Use CMYK, or give Pantone (PMS) codes for exact brand colours",
              "Screens use RGB, printers don't",
            ],
            [
              "Resolution",
              "Images at 300 dpi at full printed size",
              "Stops blurry or pixelated print",
            ],
            [
              "Fonts",
              "Convert all text to outlines, or send the font files",
              "Stops font substitution",
            ],
            [
              "File type",
              "Vector PDF or AI preferred; high-resolution PDF accepted",
              "Keeps logos and text sharp",
            ],
            [
              "Layers",
              "Put the dieline on its own layer, set to not print",
              "Stops the template printing on your box",
            ],
            [
              "Special finishes",
              "Put foil, spot UV and embossing on separate layers in a spot colour",
              "Tells us exactly where each finish goes",
            ],
          ],
        },
      },
      {
        id: "colour-tips",
        heading: "Colour Tips",
        bullets: [
          "Screens aren't print. Your monitor shows colour in RGB light. Printed colour will look slightly different, which is why we offer a free printed sample.",
          "Kraft changes colour. Ink sits on top of brown kraft, so colours print darker and duller. Most digital presses can't print white ink, so a white logo on kraft usually needs a white board instead.",
          "Rich black. For deep black on large areas, ask us for our recommended CMYK rich black build.",
          "Pantone codes. Use C codes for coated board and U codes for uncoated or kraft.",
        ],
      },
      {
        id: "before-you-send",
        heading: "Before You Send Your Files",
        bullets: [
          "Check spelling, phone numbers, web addresses and prices.",
          "Check barcodes are full size and scan correctly.",
          "Check any regulatory text, such as ingredients, allergens, net weight and warnings, is correct and readable.",
          "Check which panel is the front and which way is up.",
          `Send everything to ${siteConfig.contact.email}, or upload with your quote request.`,
        ],
        afterParagraphs: [
          "We check every file for print problems and flag anything we notice, but the content of your artwork is your responsibility once you approve the proof.",
        ],
        relatedLinks: [
          { label: "Get Your Free Dieline", href: "/get-a-quote" },
        ],
      },
    ],
  },

  {
    slug: "faq",
    aliases: ["faqs"],
    breadcrumbLabel: "FAQ",
    badgeLabel: "Frequently Asked Questions",
    metaTitle: "Custom Packaging FAQ | Minimums, Turnaround, Shipping",
    metaDescription:
      "Answers on minimum orders, production time, free samples, artwork, materials, payment and free shipping for custom packaging made in Australia.",
    canonicalUrl: "https://www.australiancustomboxes.com.au/faq/",
    h1: "Frequently Asked Questions",
    atAGlance: [
      "Quick answers on ordering custom packaging from Australian Custom Boxes: 50-unit minimums, 6 to 8 business day production, free dieline, proof and sample, free Australia-wide shipping, and accepted payment methods.",
    ],
    sidebarLinksTitle: "Helpful Guides",
    sidebarLinks: INFO_SIDEBAR_LINKS,
    sections: [
      ...FAQ_SECTIONS_LIST.map((sec) => ({ ...sec, faqs: [...sec.faqs] })),
      {
        id: "still-have-question",
        heading: "Still Have a Question?",
        paragraphs: [
          "Send us a message or request a quote — our Melbourne packaging team replies within 2 working hours, Monday to Friday, 9am to 5pm AEST/AEDT.",
        ],
        relatedLinks: [
          { label: "Still have a question? Contact Us", href: "/contact-us" },
          { label: "Get a Free Quote", href: "/get-a-quote" },
        ],
      },
    ],
    extraSchema: {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ_SECTIONS_LIST.flatMap((s) =>
        s.faqs.map((f) => ({
          "@type": "Question",
          name: f.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: f.answer,
          },
        }))
      ),
    },
  },

  {
    slug: "samples",
    aliases: ["free-sample", "free-samples"],
    breadcrumbLabel: "Free Sample Request",
    badgeLabel: "Pre-Production Quality Check",
    metaTitle: "Free Printed Packaging Sample | Australian Custom Boxes",
    metaDescription:
      "Hold a printed sample of your custom box before the full run. The sample is free; you only cover sample shipping. Check size, colour and fit first.",
    canonicalUrl: "https://www.australiancustomboxes.com.au/samples/",
    h1: "Request a Free Printed Sample",
    atAGlance: [
      "Get a free printed sample of your custom box, printed with your artwork, before the full run. You only cover sample shipping. Check the size, colour, board strength and fit before you commit.",
    ],
    sidebarLinksTitle: "Helpful Guides",
    sidebarLinks: INFO_SIDEBAR_LINKS,
    sections: [
      {
        id: "why-sample-matters",
        heading: "Why a Printed Sample Matters",
        paragraphs: [
          "A digital proof shows your layout. A printed sample shows what a screen can't:",
        ],
        bullets: [
          "Real colour. Colours print differently on white board, kraft and coated stock. You'll see your actual colours on your actual material.",
          "Real fit. Put your product inside. Does it rattle? Does the lid close cleanly?",
          "Real strength. Fold it, stack it and post one to yourself to see how it travels.",
          "Real finish. Feel the soft-touch, check the foil and see the spot UV catch the light.",
        ],
        afterParagraphs: [
          "Most first-order problems, such as a box that's a few millimetres too small or a colour that prints darker on kraft, are caught at the sample stage.",
        ],
      },
      {
        id: "how-to-get-sample",
        heading: "How to Get Your Sample",
        bullets: [
          "Request a quote and note in your message that you'd like a free printed sample.",
          "Approve your digital proof.",
          "We print your sample and send it to you. The sample is free; you cover the sample shipping cost.",
          "Check it, then approve the full run or ask for changes.",
        ],
        relatedLinks: [
          {
            label: "Request a Quote With a Free Sample",
            href: "/get-a-quote",
          },
        ],
      },
      {
        id: "sample-faqs",
        heading: "Sample FAQs",
        faqs: [
          {
            question: "Is the sample really free?",
            answer:
              "Yes. The printed sample costs nothing. You only pay the shipping cost for the sample.",
          },
          {
            question: "Will the sample look exactly like my order?",
            answer:
              "It's printed with your artwork on the material you've chosen. There can be slight colour variation between a sample and the production run, which is normal in printing.",
          },
          {
            question: "Can I get a plain sample instead?",
            answer:
              "Ask us when you request your quote and we'll let you know what's available for your box style.",
          },
          {
            question: "Does the sample add time?",
            answer:
              "Yes, allow a few extra days for printing and shipping. Production of your full order (6 to 8 business days) starts after you approve.",
          },
        ],
      },
    ],
  },

  {
    slug: "how-it-works",
    aliases: ["how-to-order", "our-process"],
    breadcrumbLabel: "How It Works",
    badgeLabel: "6-Step Ordering Process",
    metaTitle: "How It Works | Custom Packaging From Quote to Door",
    metaDescription:
      "How to order custom packaging in six steps: quote, dieline, proof, free sample, 6 to 8 day production and free delivery anywhere in Australia.",
    canonicalUrl: "https://www.australiancustomboxes.com.au/how-it-works/",
    h1: "How Ordering Custom Packaging Works",
    atAGlance: [
      "Ordering takes six steps: quote, dieline, artwork, proof and free sample, production, and delivery. Production takes 6 to 8 business days after proof approval, and every order ships free Australia-wide.",
    ],
    sidebarLinksTitle: "Helpful Guides",
    sidebarLinks: INFO_SIDEBAR_LINKS,
    sections: [
      {
        id: "the-six-steps",
        heading: "The Six Steps",
        faqs: [
          {
            question: "1. Request a Quote",
            answer:
              "Send us what you're packing, its size, the quantity (from 50) and the style you have in mind. We reply within 2 working hours with a price, a recommended box and prices at two or three quantities.",
          },
          {
            question: "2. Get Your Free Dieline",
            answer:
              "Once you accept the quote, we send a dieline: a flat template of your box showing every panel, fold, cut line and glue area, sized to your product in millimetres.",
          },
          {
            question: "3. Add Your Artwork",
            answer:
              "Place your design on the dieline, or send us your logo and brand colours and we'll lay it out for you. Our artwork guidelines cover bleed, file types and colour.",
          },
          {
            question: "4. Approve Your Proof and Sample",
            answer:
              "We send a free digital proof showing exactly how your box will print. Check spelling, barcodes, colours and which panel faces up. Want to hold it first? Ask for a free printed sample; you only cover sample shipping.",
          },
          {
            question: "5. Production",
            answer:
              "Production starts when you approve your proof and takes 6 to 8 business days. Your packaging is made in Australia, in our own facility or with our Australian production partners.",
          },
          {
            question: "6. Free Delivery",
            answer:
              "Your order ships flat-packed in cartons with trusted carriers, free to any address in Australia. We send tracking when it leaves us.",
          },
        ],
        relatedLinks: [{ label: "Get a Free Quote", href: "/get-a-quote" }],
      },
      {
        id: "how-long-does-it-take",
        heading: "How Long Does It Take?",
        table: {
          headers: ["Step", "Typical time"],
          rows: [
            ["Quote", "Within 2 working hours"],
            ["Dieline and proof", "Sent after you accept the quote"],
            [
              "Printed sample",
              "Optional; add a few days for printing and shipping",
            ],
            ["Production", "6 to 8 business days after proof approval"],
            ["Delivery", "Estimated in your quote, based on your location"],
          ],
        },
        afterParagraphs: [
          "The step that most often delays an order is proof approval. If you have a deadline, approve your proof as soon as it looks right. In October to December, approve at least four weeks before you need your boxes.",
        ],
      },
      {
        id: "questions-before-start",
        heading: "Questions Before You Start?",
        paragraphs: [
          "See the FAQ or contact us, Monday to Friday, 9am to 5pm Melbourne time.",
        ],
        relatedLinks: [
          { label: "Start Your Quote", href: "/get-a-quote" },
          { label: "Read the FAQ", href: "/faq/" },
          { label: "Contact Us", href: "/contact-us" },
        ],
      },
    ],
    extraSchema: {
      "@context": "https://schema.org",
      "@type": "HowTo",
      name: "How to order custom packaging from Australian Custom Boxes",
      totalTime: "P14D",
      step: [
        {
          "@type": "HowToStep",
          name: "Request a quote",
          text: "Send product size, quantity from 50 and style. Reply within 2 working hours.",
        },
        {
          "@type": "HowToStep",
          name: "Get your free dieline",
          text: "Receive a flat template sized to your product.",
        },
        {
          "@type": "HowToStep",
          name: "Add your artwork",
          text: "Place your design on the dieline or send your logo for layout.",
        },
        {
          "@type": "HowToStep",
          name: "Approve your proof and sample",
          text: "Approve a free digital proof and request a free printed sample.",
        },
        {
          "@type": "HowToStep",
          name: "Production",
          text: "6 to 8 business days after proof approval, made in Australia.",
        },
        {
          "@type": "HowToStep",
          name: "Free delivery",
          text: "Shipped free anywhere in Australia with tracking.",
        },
      ],
    },
  },

  {
    slug: "industries",
    breadcrumbLabel: "Industries We Serve",
    badgeLabel: "Packaging Across Australia",
    metaTitle: "Industries We Serve | Custom Packaging for Business",
    metaDescription:
      "Custom packaging for food, bakery, cosmetics, candles, retail, e-commerce and corporate gifting. Made in Australia from 50 units, free shipping.",
    canonicalUrl: "https://www.australiancustomboxes.com.au/industries/",
    h1: "Custom Packaging for Every Industry",
    atAGlance: [
      "Australian Custom Boxes makes custom packaging for cafes, bakeries, cosmetics and candle brands, retailers, online stores and corporate teams. Every order is made in Australia from 50 units, with free shipping Australia-wide.",
      "Since 2019 we've worked with businesses across very different products. Each industry has its own packaging problems, and we've built our range around them.",
    ],
    sidebarLinksTitle: "Helpful Guides",
    sidebarLinks: INFO_SIDEBAR_LINKS,
    sections: [
      {
        id: "food-cafes-takeaway",
        heading: "Food, Cafes and Takeaway",
        paragraphs: [
          "Grease, steam and delivery trips. Our food packaging uses food-grade board that's grease-resistant with no added PFAS, sized to your menu.",
        ],
        relatedLinks: [
          { label: "Custom food boxes", href: "/custom-food-boxes" },
          { label: "Burger boxes", href: "/product/custom-burger-boxes/" },
          { label: "Pizza boxes", href: "/product/custom-pizza-boxes/" },
          { label: "French fry boxes", href: "/product/custom-french-fry-boxes/" },
          { label: "Coffee boxes", href: "/product/custom-coffee-boxes/" },
          { label: "Food paper bags", href: "/product/custom-food-paper-bags/" },
        ],
      },
      {
        id: "bakeries-patisseries",
        heading: "Bakeries and Patisseries",
        paragraphs: [
          "Glaze, frosting height and cakes that have to arrive in one piece. Inserts, windows and boxes sized to your bake.",
        ],
        relatedLinks: [
          { label: "Custom bakery boxes", href: "/custom-bakery-boxes" },
          { label: "Cake boxes", href: "/product/custom-cake-boxes/" },
          { label: "Cupcake boxes", href: "/product/custom-cupcake-boxes/" },
          { label: "Donut boxes", href: "/product/custom-donut-boxes/" },
          { label: "Cookie boxes", href: "/product/custom-cookie-boxes/" },
        ],
      },
      {
        id: "cosmetics-skincare-beauty",
        heading: "Cosmetics, Skincare and Beauty",
        paragraphs: [
          "Small cartons, premium finishes and room for ingredient lists under Australia's cosmetics labelling rules.",
        ],
        relatedLinks: [
          { label: "Custom cosmetics boxes", href: "/custom-cosmetics-boxes" },
          { label: "Skincare boxes", href: "/product/custom-skincare-boxes/" },
          { label: "Perfume boxes", href: "/product/custom-perfume-boxes/" },
          { label: "Lipstick boxes", href: "/product/custom-lipstick-boxes/" },
          { label: "Soap boxes", href: "/product/custom-soap-boxes/" },
        ],
      },
      {
        id: "candles-home-fragrance",
        heading: "Candles and Home Fragrance",
        paragraphs: [
          "Heavy glass that has to survive the post, and gift sets that have to look good on the shelf.",
        ],
        relatedLinks: [
          { label: "Custom candle boxes", href: "/custom-candle-boxes" },
          { label: "Candle jar boxes", href: "/product/custom-candle-jar-boxes/" },
          { label: "Candle gift boxes", href: "/product/custom-candle-gift-boxes/" },
          {
            label: "Candle shipping boxes",
            href: "/product/custom-candle-shipping-boxes/",
          },
        ],
      },
      {
        id: "retail-product-brands",
        heading: "Retail and Product Brands",
        paragraphs: [
          "Shelf presence, hang tabs, windows and display boxes for the counter.",
        ],
        relatedLinks: [
          { label: "Custom retail boxes", href: "/custom-retail-boxes" },
          { label: "Folding cartons", href: "/custom-folding-cartons" },
          { label: "Display boxes", href: "/product/custom-display-boxes/" },
          { label: "Hang tab boxes", href: "/product/custom-hang-tab-boxes/" },
          { label: "Retail paper bags", href: "/product/custom-retail-paper-bags/" },
        ],
      },
      {
        id: "ecommerce-subscriptions",
        heading: "E-commerce and Subscriptions",
        paragraphs: [
          "Boxes that protect in transit, open well and are sized to reduce Australia Post cubic weight.",
        ],
        relatedLinks: [
          { label: "Custom mailer boxes", href: "/custom-mailer-boxes" },
          {
            label: "Mailer shipping boxes",
            href: "/product/custom-mailer-shipping-boxes/",
          },
          { label: "Subscription boxes", href: "/product/custom-subscription-boxes/" },
          {
            label: "Mailer boxes with inserts",
            href: "/product/custom-mailer-boxes-with-inserts/",
          },
        ],
      },
      {
        id: "corporate-gifting-events",
        heading: "Corporate Gifting and Events",
        paragraphs: [
          "Deadlines, kitting and boxes in your exact brand colours, for staff, clients and events.",
        ],
        relatedLinks: [
          { label: "Custom gift boxes", href: "/custom-gift-boxes" },
          {
            label: "Corporate gift boxes",
            href: "/product/custom-corporate-gift-boxes/",
          },
          {
            label: "Christmas gift boxes",
            href: "/product/custom-christmas-gift-boxes/",
          },
          { label: "Rigid boxes", href: "/custom-rigid-boxes" },
          { label: "Favour boxes", href: "/product/custom-favour-boxes/" },
        ],
      },
      {
        id: "dont-see-your-industry",
        heading: "Don't See Your Industry?",
        paragraphs: [
          "If it fits in a box or a bag, we can probably make it. Tell us what you're packing and we'll recommend the right style and material.",
        ],
        relatedLinks: [{ label: "Get a Free Quote", href: "/get-a-quote" }],
      },
    ],
  },

  {
    slug: "reviews",
    aliases: ["testimonials"],
    breadcrumbLabel: "Customer Reviews",
    badgeLabel: "Customer Feedback",
    metaTitle: "Customer Reviews | Australian Custom Boxes Melbourne",
    metaDescription:
      "Read feedback from Australian businesses using custom printed boxes, or share your own experience.",
    canonicalUrl: "https://www.australiancustomboxes.com.au/reviews/",
    h1: "What Our Customers Say",
    atAGlance: [
      "Read customer feedback from skincare, candle, bakery, e-commerce, fragrance and nutrition brands.",
    ],
    sidebarLinksTitle: "Helpful Guides",
    sidebarLinks: INFO_SIDEBAR_LINKS,
    sections: [
      {
        id: "reviews-from-businesses",
        heading: "Reviews From Australian Businesses",
        paragraphs: [
          "Since 2019 we've made packaging for cafes, bakeries, retail shops, online brands and corporate teams across Australia.",
          "The reviews below share feedback from brands across skincare, candles, bakery, e-commerce, fragrance and nutrition.",
        ],
      },
      {
        id: "leave-a-review",
        heading: "Leave a Review",
        paragraphs: [
          `Ordered from us? We'd like to hear how it went, good or bad. Your review helps other businesses decide, and it tells us what to fix. Email ${siteConfig.contact.email} with your order number and first name + business name, or contact our team directly.`,
        ],
        relatedLinks: [
          { label: "Send Feedback via Contact Us", href: "/contact-us" },
        ],
      },
      {
        id: "how-we-handle-reviews",
        heading: "How We Handle Reviews",
        bullets: [
          "Real customers only. We check every review against an order before publishing it.",
          "No paid reviews. We don't offer discounts, gifts or credit in exchange for a review.",
          "Published as written. We may correct an obvious typo, but we never change what a review says.",
          "The good and the bad. We don't hide reviews because they're critical. If something went wrong, we reply publicly with what we did about it.",
          "Your privacy. We only show your first name and business name, with your permission. See our privacy policy.",
        ],
        relatedLinks: [
          { label: "Read our Privacy Policy", href: "/privacy-policy" },
        ],
      },
      {
        id: "ready-to-see",
        heading: "Ready to See for Yourself?",
        paragraphs: [
          "Every order starts with a free dieline, a free digital proof and a free printed sample, so you can judge our work before the full run.",
        ],
        relatedLinks: [
          { label: "Get a Free Quote", href: "/get-a-quote" },
          { label: "Request a Free Sample", href: "/samples" },
        ],
      },
    ],
  },

  {
    slug: "portfolio",
    aliases: [],
    breadcrumbLabel: "Portfolio",
    badgeLabel: "Australian Packaging Showcase",
    metaTitle: "Custom Packaging Portfolio | Australian Custom Boxes",
    metaDescription:
      "Explore custom printed mailer boxes, rigid gift boxes, food packaging, and retail cartons crafted for Australian brands.",
    canonicalUrl: "https://www.australiancustomboxes.com.au/portfolio/",
    h1: "Packaging Made for Australian Brands",
    atAGlance: [
      "See real packaging formats we manufacture in Australia — from 50-unit ecommerce mailers and food-grade takeaway cartons to rigid gift presentation boxes.",
    ],
    sidebarLinksTitle: "Helpful Guides",
    sidebarLinks: INFO_SIDEBAR_LINKS,
    sections: [
      {
        id: "featured-formats",
        heading: "Packaging Styles We Manufacture",
        bullets: [
          "E-flute and B-flute corrugated mailer boxes printed inside and out.",
          "Grease-resistant, no-added-PFAS food and bakery cartons.",
          "Rigid magnetic closure, drawer, and lid-and-base presentation boxes.",
          "Retail folding cartons, display boxes, and custom paper bags.",
        ],
        relatedLinks: [
          { label: "Get a Free Quote", href: "/get-a-quote" },
          { label: "Request a Free Sample", href: "/samples" },
        ],
      },
    ],
  },

  {
    slug: "dieline-templates",
    aliases: [],
    breadcrumbLabel: "Dieline Templates",
    badgeLabel: "Free Print-Ready Templates",
    metaTitle: "Free Custom Box Dieline Templates | Australian Custom Boxes",
    metaDescription:
      "Request a free custom dieline template sized to your exact product dimensions in millimetres, ready for Adobe Illustrator or PDF artwork.",
    canonicalUrl: "https://www.australiancustomboxes.com.au/dieline-templates/",
    h1: "Free Custom Dieline Templates",
    atAGlance: [
      "Every quote and order includes a free custom dieline sized to your product's exact internal dimensions in millimetres, plus a free digital proof before printing.",
    ],
    sidebarLinksTitle: "Helpful Guides",
    sidebarLinks: INFO_SIDEBAR_LINKS,
    sections: [
      {
        id: "how-to-get-dieline",
        heading: "Get Your Custom Dieline",
        paragraphs: [
          "Send us your product's length, width, and height in millimetres along with your preferred box style, and our team will prepare a print-ready AI/PDF dieline template at no cost.",
        ],
        relatedLinks: [
          { label: "Request a Dieline via Quote Form", href: "/get-a-quote" },
          { label: "Read Artwork Guidelines", href: "/artwork-guidelines" },
        ],
      },
    ],
  },
];

const INFO_PAGE_BY_SLUG = new Map<string, PolicyDocumentData>();
for (const doc of INFO_PAGE_DOCS) {
  INFO_PAGE_BY_SLUG.set(doc.slug, doc);
  for (const alias of doc.aliases ?? []) {
    INFO_PAGE_BY_SLUG.set(alias, doc);
  }
}

export function getInfoPageDoc(slug: string): PolicyDocumentData | undefined {
  return INFO_PAGE_BY_SLUG.get(slug);
}

export function getAllInfoPageSlugs(): string[] {
  return Array.from(INFO_PAGE_BY_SLUG.keys());
}
