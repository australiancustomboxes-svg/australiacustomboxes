export interface MegaMenuItem {
  label: string;
  href: string;
  isNew?: boolean;
}

export interface MegaMenuColumn {
  title: string;
  short: string;
  href: string;
  showAll: boolean;
  items: MegaMenuItem[];
}

export interface MegaMenuPromo {
  kicker: string;
  title: string;
  body: string;
  cta: string;
  href: string;
}

export interface MegaMenuCategory {
  key: string;
  label: string;
  href: string;
  cols: MegaMenuColumn[];
  promo: MegaMenuPromo | null;
}

export const megaMenuData: Record<string, MegaMenuCategory> = {
  shop: {
    key: "shop",
    label: "Shop Boxes",
    href: "/custom-packaging",
    cols: [
      {
        title: "Mailer Boxes",
        short: "mailer boxes",
        href: "/custom-mailer-boxes",
        showAll: true,
        items: [
          { label: "Full Colour Mailer Boxes", href: "/product/custom-full-colour-mailer-boxes" },
          { label: "Kraft Mailer Boxes", href: "/product/custom-kraft-mailer-boxes", isNew: true },
          { label: "White Mailer Boxes", href: "/product/custom-white-mailer-boxes" },
          { label: "Black Mailer Boxes", href: "/product/custom-black-mailer-boxes" },
          { label: "Mailer Shipping Boxes", href: "/product/custom-mailer-shipping-boxes" },
          { label: "One Piece Mailer Boxes", href: "/product/custom-one-piece-mailer-boxes" },
          { label: "Mailer Boxes with Inserts", href: "/product/custom-mailer-boxes-with-inserts" },
          { label: "Mailer Boxes with Sleeves", href: "/product/custom-mailer-boxes-with-sleeves" },
          { label: "Subscription Boxes", href: "/product/custom-subscription-boxes" },
        ],
      },
      {
        title: "Rigid Boxes",
        short: "rigid boxes",
        href: "/custom-rigid-boxes",
        showAll: true,
        items: [
          { label: "Magnetic Closure Boxes", href: "/product/custom-magnetic-closure-boxes" },
          { label: "Luxury Boxes with Lids", href: "/product/custom-luxury-boxes-with-lids" },
          { label: "Sliding Drawer Boxes", href: "/product/custom-sliding-drawer-boxes" },
          { label: "Presentation Boxes", href: "/product/custom-presentation-boxes" },
          { label: "Collapsible Rigid Boxes", href: "/product/custom-collapsible-rigid-boxes" },
        ],
      },
      {
        title: "Folding Cartons",
        short: "folding cartons",
        href: "/custom-folding-cartons",
        showAll: true,
        items: [
          { label: "Tuck End Boxes", href: "/product/custom-tuck-boxes" },
          { label: "Reverse Tuck End Boxes", href: "/product/custom-reverse-tuck-end-boxes" },
          { label: "Auto Lock Bottom Boxes", href: "/product/custom-auto-lock-bottom-boxes" },
          { label: "Tuck Top Auto Lock Boxes", href: "/product/custom-tuck-top-auto-lock-boxes" },
          { label: "Hang Tab Boxes", href: "/product/custom-hang-tab-boxes" },
        ],
      },
      {
        title: "Paper Bags",
        short: "paper bags",
        href: "/custom-paper-bags",
        showAll: true,
        items: [
          { label: "Kraft Paper Bags", href: "/product/custom-kraft-paper-bags" },
          { label: "Paper Bags with Handles", href: "/product/custom-paper-bags-with-handles" },
          { label: "Luxury Paper Bags", href: "/product/custom-luxury-paper-bags" },
          { label: "Retail Paper Bags", href: "/product/custom-retail-paper-bags" },
          { label: "Gift Paper Bags", href: "/product/custom-gift-paper-bags" },
          { label: "Food Paper Bags", href: "/product/custom-food-paper-bags" },
          { label: "Paper Bags with Strings", href: "/product/custom-paper-bags-with-strings" },
        ],
      },
      {
        title: "Packaging Accessories",
        short: "accessories",
        href: "/packaging-accessories",
        showAll: true,
        items: [
          { label: "Custom Tissue Paper", href: "/product/custom-tissue-paper" },
          { label: "Custom Labels & Stickers", href: "/product/custom-labels-stickers" },
          { label: "Greaseproof Paper", href: "/product/custom-greaseproof-paper" },
          { label: "Baking Paper", href: "/product/custom-baking-paper" },
        ],
      },
    ],
    promo: {
      kicker: "CHRISTMAS 2026",
      title: "Christmas gift & hamper boxes",
      body: "Order early for December delivery Australia-wide.",
      cta: "Shop Christmas boxes",
      href: "/product/custom-christmas-gift-boxes",
    },
  },
  industries: {
    key: "industries",
    label: "Industries",
    href: "/industries",
    cols: [
      {
        title: "Food Boxes",
        short: "food boxes",
        href: "/custom-food-boxes",
        showAll: true,
        items: [
          { label: "Burger Boxes", href: "/product/custom-burger-boxes" },
          { label: "Pizza Boxes", href: "/product/custom-pizza-boxes" },
          { label: "Hot Chip Boxes", href: "/product/custom-hot-chip-boxes" },
          { label: "Fried Chicken Boxes", href: "/product/custom-fried-chicken-boxes" },
          { label: "Sandwich Boxes", href: "/product/custom-sandwich-boxes" },
          { label: "Coffee Boxes", href: "/product/custom-coffee-boxes" },
          { label: "Tea Boxes", href: "/product/custom-tea-boxes" },
          { label: "Popcorn Boxes", href: "/product/custom-popcorn-boxes" },
          { label: "Pet Food & Treat Boxes", href: "/product/custom-pet-food-boxes" },
        ],
      },
      {
        title: "Bakery Boxes",
        short: "bakery boxes",
        href: "/custom-bakery-boxes",
        showAll: true,
        items: [
          { label: "Cake Boxes", href: "/product/custom-cake-boxes" },
          { label: "Cupcake Boxes", href: "/product/custom-cupcake-boxes" },
          { label: "Donut Boxes", href: "/product/custom-donut-boxes" },
          { label: "Cookie & Biscuit Boxes", href: "/product/custom-cookie-boxes" },
          { label: "Pastry Boxes", href: "/product/custom-pastry-boxes" },
          { label: "Dessert Boxes", href: "/product/custom-dessert-boxes" },
          { label: "Chocolate Boxes", href: "/product/custom-chocolate-boxes" },
        ],
      },
      {
        title: "Cosmetic Boxes",
        short: "cosmetic boxes",
        href: "/custom-cosmetic-boxes",
        showAll: true,
        items: [
          { label: "Skincare Boxes", href: "/product/custom-skincare-boxes" },
          { label: "Soap Boxes", href: "/product/custom-soap-boxes" },
          { label: "Perfume Boxes", href: "/product/custom-perfume-boxes" },
          { label: "Lipstick Boxes", href: "/product/custom-lipstick-boxes" },
          { label: "Bath Bomb Boxes", href: "/product/custom-bath-bomb-boxes" },
          { label: "Foundation Boxes", href: "/product/custom-foundation-boxes" },
          { label: "Hair Extension Boxes", href: "/product/custom-hair-extension-boxes" },
        ],
      },
      {
        title: "Candle Boxes",
        short: "candle boxes",
        href: "/custom-candle-boxes",
        showAll: true,
        items: [
          { label: "Candle Jar Boxes", href: "/product/custom-candle-jar-boxes" },
          { label: "Candle Gift Boxes", href: "/product/custom-candle-gift-boxes" },
          { label: "Candle Shipping Boxes", href: "/product/custom-candle-shipping-boxes" },
          { label: "Pillar Candle Boxes", href: "/product/custom-pillar-candle-boxes" },
          { label: "Votive Candle Boxes", href: "/product/custom-votive-candle-boxes" },
        ],
      },
      {
        title: "Gift Boxes",
        short: "gift boxes",
        href: "/custom-gift-boxes",
        showAll: true,
        items: [
          { label: "Christmas Gift Boxes", href: "/product/custom-christmas-gift-boxes" },
          { label: "Corporate Gift Boxes", href: "/product/custom-corporate-gift-boxes" },
          { label: "Hamper Boxes", href: "/product/custom-hamper-boxes", isNew: true },
          { label: "Wine Boxes", href: "/product/custom-wine-boxes", isNew: true },
          { label: "Favour Boxes", href: "/product/custom-favour-boxes" },
        ],
      },
      {
        title: "Retail Boxes",
        short: "retail boxes",
        href: "/custom-retail-boxes",
        showAll: true,
        items: [
          { label: "Display Boxes", href: "/product/custom-display-boxes" },
          { label: "Toy Boxes", href: "/product/custom-toy-boxes" },
          { label: "Game Boxes", href: "/product/custom-game-boxes" },
          { label: "Gable Boxes", href: "/product/custom-gable-boxes" },
        ],
      },
    ],
    promo: null,
  },
  boxByStyle: {
    key: "boxByStyle",
    label: "Box By Style",
    href: "/custom-folding-cartons",
    cols: [
      {
        title: "Tuck Styles",
        short: "tuck styles",
        href: "/custom-folding-cartons",
        showAll: false,
        items: [
          { label: "Tuck End Boxes", href: "/product/custom-tuck-boxes" },
          { label: "Reverse Tuck End Boxes", href: "/product/custom-reverse-tuck-end-boxes" },
        ],
      },
      {
        title: "Lock & Hang Styles",
        short: "lock and hang styles",
        href: "/custom-folding-cartons",
        showAll: false,
        items: [
          { label: "Auto Lock Bottom Boxes", href: "/product/custom-auto-lock-bottom-boxes" },
          { label: "Tuck Top Auto Lock Boxes", href: "/product/custom-tuck-top-auto-lock-boxes" },
          { label: "Hang Tab Boxes", href: "/product/custom-hang-tab-boxes" },
        ],
      },
    ],
    promo: null,
  },
  support: {
    key: "support",
    label: "Support",
    href: "/contact-us",
    cols: [
      {
        title: "Help & Resources",
        short: "help and resources",
        href: "/artwork-guidelines",
        showAll: false,
        items: [
          { label: "Artwork Guideline", href: "/artwork-guidelines" },
          { label: "Order Process", href: "/how-it-works" },
          { label: "FAQs", href: "/faq" },
        ],
      },
      {
        title: "Company",
        short: "company",
        href: "/about-us",
        showAll: false,
        items: [
          { label: "Contact Us", href: "/contact-us" },
          { label: "About Us", href: "/about-us" },
        ],
      },
    ],
    promo: null,
  },
  resources: {
    key: "resources",
    label: "Resources",
    href: "/how-it-works",
    cols: [
      {
        title: "Ordering Help",
        short: "ordering help",
        href: "/how-it-works",
        showAll: false,
        items: [
          { label: "How It Works", href: "/how-it-works" },
          { label: "Get a Quote", href: "/get-a-quote" },
          { label: "Free Sample Request", href: "/free-sample" },
          { label: "Shipping Policy", href: "/shipping-policy" },
          { label: "Return Policy", href: "/return-policy" },
          { label: "FAQ", href: "/faq" },
        ],
      },
      {
        title: "Design Help",
        short: "design help",
        href: "/artwork-guidelines",
        showAll: false,
        items: [
          { label: "Artwork Guidelines", href: "/artwork-guidelines" },
          { label: "Free Dieline Templates", href: "/dieline-templates", isNew: true },
          { label: "Box Size Guide", href: "/box-size-guide" },
          { label: "Box Styles Explained", href: "/box-styles" },
          { label: "Printing Methods", href: "/printing-methods" },
          { label: "Finishes: Foil, Emboss, Spot UV", href: "/finishes" },
        ],
      },
      {
        title: "Materials & Sustainability",
        short: "materials",
        href: "/materials-and-sustainability",
        showAll: false,
        items: [
          { label: "Materials & Sustainability", href: "/materials-and-sustainability" },
          { label: "Paper Weight (GSM) Chart", href: "/paper-weight-chart" },
          { label: "Corrugated Flute Guide", href: "/flute-guide" },
          { label: "Food-Safe Packaging", href: "/food-safe-packaging" },
        ],
      },
      {
        title: "Industries & Reviews",
        short: "industries & reviews",
        href: "/industries",
        showAll: false,
        items: [
          { label: "Industries We Serve", href: "/industries" },
          { label: "Customer Testimonials", href: "/testimonials" },
          { label: "Packaging Glossary", href: "/glossary" },
        ],
      },
      {
        title: "Company",
        short: "company",
        href: "/about-us",
        showAll: false,
        items: [
          { label: "About Us", href: "/about-us" },
          { label: "Contact Us", href: "/contact-us" },
          { label: "Request Free Quote", href: "/get-a-quote" },
        ],
      },
    ],
    promo: {
      kicker: "FREE DOWNLOAD",
      title: "Dieline templates for every box style",
      body: "Print-ready AI and PDF templates, sized in millimetres.",
      cta: "Get templates",
      href: "/dieline-templates",
    },
  },
};

export const headerMegaMenuData: Record<string, MegaMenuCategory> = {
  ...megaMenuData,
  shop: {
    ...megaMenuData.shop,
    cols: megaMenuData.shop.cols.filter((col) => col.title !== "Folding Cartons"),
  },
};

/**
 * Returns all slugs across the mega menu for static route generation.
 */
export function getAllMegaMenuSlugs(): string[] {
  const slugs = new Set<string>();

  Object.values(megaMenuData).forEach((cat) => {
    // Add category href if not root or external
    const catSlug = cat.href.replace(/^\//, "").replace(/\/$/, "");
    if (catSlug) slugs.add(catSlug);

    // Add column hrefs
    cat.cols.forEach((col) => {
      const colSlug = col.href.replace(/^\//, "").replace(/\/$/, "");
      if (colSlug) slugs.add(colSlug);

      // Add item hrefs
      col.items.forEach((item) => {
        if (item.href.startsWith("/product/")) return;
        const itemSlug = item.href.replace(/^\//, "").replace(/\/$/, "");
        if (itemSlug) slugs.add(itemSlug);
      });
    });

    // Add promo href
    if (cat.promo?.href) {
      if (cat.promo.href.startsWith("/product/")) return;
      const promoSlug = cat.promo.href.replace(/^\//, "").replace(/\/$/, "");
      if (promoSlug) slugs.add(promoSlug);
    }
  });

  // Additional essential website pages
  [
    "terms-and-conditions",
    "privacy-policy",
    "track-order",
    "contact-us",
    "free-samples",
    "get-a-quote",
    "pricing",
    "eco-packaging",
    "about-us",
  ].forEach((s) => slugs.add(s));

  // Add alias routes without "custom-" prefix (e.g. /burger-boxes, /mailer-boxes, /food-boxes)
  const currentSlugs = Array.from(slugs);
  currentSlugs.forEach((s) => {
    if (s.startsWith("custom-")) {
      const alias = s.replace(/^custom-/, "");
      if (alias) slugs.add(alias);
    }
  });

  return Array.from(slugs);
}
