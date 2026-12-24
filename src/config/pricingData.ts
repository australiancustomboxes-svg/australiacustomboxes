/**
 * Price tiers per product, from "ACB Pricing - Categories and Products.xlsx" (AUD, inc GST).
 * Each tier is [minimum quantity, price per unit]. The 1,000+ tier is the "From" price
 * shown on the page. Used for the Product schema offers; keep in sync with the sheet.
 */
export type PriceTier = [minQuantity: number, unitPrice: number];

export interface ProductPricing {
  /** box, bag, sheet or sticker */
  unit: string;
  tiers: PriceTier[];
}

export const PRODUCT_PRICING: Record<string, ProductPricing> = {
  "custom-auto-lock-bottom-boxes": { unit: "box", tiers: [[50, 2.9], [100, 1.55], [250, 1.2], [500, 0.85], [1000, 0.55]] },
  "custom-bath-bomb-boxes": { unit: "box", tiers: [[50, 2.9], [100, 1.55], [250, 1.2], [500, 0.85], [1000, 0.55]] },
  "custom-black-mailer-boxes": { unit: "box", tiers: [[50, 6.9], [100, 5.2], [250, 3.6], [500, 2.55], [1000, 1.79]] },
  "custom-burger-boxes": { unit: "box", tiers: [[50, 2.4], [100, 1.4], [250, 0.95], [500, 0.65], [1000, 0.42]] },
  "custom-butter-paper": { unit: "sheet", tiers: [[50, 0.8], [100, 0.55], [250, 0.38], [500, 0.26], [1000, 0.15]] },
  "custom-cake-boxes": { unit: "box", tiers: [[50, 3.8], [100, 2.6], [250, 1.9], [500, 1.4], [1000, 1.05]] },
  "custom-candle-gift-boxes": { unit: "box", tiers: [[50, 9.9], [100, 7.5], [250, 5.4], [500, 4.2], [1000, 3.3]] },
  "custom-candle-jar-boxes": { unit: "box", tiers: [[50, 3.4], [100, 2.2], [250, 1.55], [500, 1.1], [1000, 0.78]] },
  "custom-candle-shipping-boxes": { unit: "box", tiers: [[50, 7.2], [100, 5.4], [250, 3.8], [500, 2.7], [1000, 1.9]] },
  "custom-cbd-oil-boxes": { unit: "box", tiers: [[50, 2.9], [100, 1.55], [250, 1.2], [500, 0.85], [1000, 0.55]] },
  "custom-cereal-boxes": { unit: "box", tiers: [[50, 3.6], [100, 2.4], [250, 1.7], [500, 1.2], [1000, 0.85]] },
  "custom-chocolate-boxes": { unit: "box", tiers: [[50, 2.5], [100, 1.5], [250, 1.05], [500, 0.75], [1000, 0.5]] },
  "custom-christmas-gift-boxes": { unit: "box", tiers: [[50, 6.5], [100, 4.9], [250, 3.4], [500, 2.4], [1000, 1.65]] },
  "custom-coffee-boxes": { unit: "box", tiers: [[50, 2.9], [100, 1.55], [250, 1.2], [500, 0.85], [1000, 0.55]] },
  "custom-collapsible-rigid-boxes": { unit: "box", tiers: [[50, 16.5], [100, 12.5], [250, 8.9], [500, 6.9], [1000, 5.5]] },
  "custom-cookie-boxes": { unit: "box", tiers: [[50, 2.8], [100, 1.8], [250, 1.25], [500, 0.9], [1000, 0.65]] },
  "custom-corporate-gift-boxes": { unit: "box", tiers: [[50, 16.5], [100, 12.5], [250, 8.9], [500, 6.9], [1000, 5.5]] },
  "custom-cupcake-boxes": { unit: "box", tiers: [[50, 2.8], [100, 1.8], [250, 1.25], [500, 0.9], [1000, 0.65]] },
  "custom-dessert-boxes": { unit: "box", tiers: [[50, 2.8], [100, 1.8], [250, 1.25], [500, 0.9], [1000, 0.65]] },
  "custom-display-boxes": { unit: "box", tiers: [[50, 6.9], [100, 4.9], [250, 3.4], [500, 2.5], [1000, 1.85]] },
  "custom-dog-food-boxes": { unit: "box", tiers: [[50, 3.6], [100, 2.4], [250, 1.7], [500, 1.2], [1000, 0.85]] },
  "custom-donut-boxes": { unit: "box", tiers: [[50, 2.8], [100, 1.8], [250, 1.25], [500, 0.9], [1000, 0.65]] },
  "custom-favour-boxes": { unit: "box", tiers: [[50, 1.9], [100, 1.2], [250, 0.8], [500, 0.55], [1000, 0.38]] },
  "custom-food-paper": { unit: "sheet", tiers: [[50, 0.8], [100, 0.55], [250, 0.38], [500, 0.26], [1000, 0.15]] },
  "custom-food-paper-bags": { unit: "bag", tiers: [[50, 1.2], [100, 0.75], [250, 0.45], [500, 0.3], [1000, 0.18]] },
  "custom-foundation-boxes": { unit: "box", tiers: [[50, 2.9], [100, 1.55], [250, 1.2], [500, 0.85], [1000, 0.55]] },
  "custom-french-fry-boxes": { unit: "box", tiers: [[50, 2.4], [100, 1.4], [250, 0.95], [500, 0.65], [1000, 0.42]] },
  "custom-fried-chicken-boxes": { unit: "box", tiers: [[50, 2.4], [100, 1.4], [250, 0.95], [500, 0.65], [1000, 0.42]] },
  "custom-full-color-mailer-boxes": { unit: "box", tiers: [[50, 6.5], [100, 4.9], [250, 3.4], [500, 2.4], [1000, 1.65]] },
  "custom-gable-boxes": { unit: "box", tiers: [[50, 3.4], [100, 2.2], [250, 1.6], [500, 1.15], [1000, 0.82]] },
  "custom-game-boxes": { unit: "box", tiers: [[50, 9.9], [100, 7.5], [250, 5.4], [500, 4.2], [1000, 3.3]] },
  "custom-gift-paper-bags": { unit: "bag", tiers: [[50, 4.5], [100, 3.2], [250, 2.1], [500, 1.5], [1000, 0.95]] },
  "custom-hair-extension-boxes": { unit: "box", tiers: [[50, 3.6], [100, 2.4], [250, 1.7], [500, 1.2], [1000, 0.85]] },
  "custom-hang-tab-boxes": { unit: "box", tiers: [[50, 2.9], [100, 1.55], [250, 1.2], [500, 0.85], [1000, 0.55]] },
  "custom-hexagon-boxes": { unit: "box", tiers: [[50, 3.4], [100, 2.2], [250, 1.6], [500, 1.15], [1000, 0.82]] },
  "custom-kraft-paper-bags": { unit: "bag", tiers: [[50, 4.5], [100, 3.2], [250, 2.1], [500, 1.5], [1000, 0.95]] },
  "custom-lipstick-boxes": { unit: "box", tiers: [[50, 2.9], [100, 1.55], [250, 1.2], [500, 0.85], [1000, 0.55]] },
  "custom-luxury-boxes-with-lids": { unit: "box", tiers: [[50, 16.5], [100, 12.5], [250, 8.9], [500, 6.9], [1000, 5.5]] },
  "custom-luxury-paper-bags": { unit: "bag", tiers: [[50, 7.9], [100, 5.9], [250, 3.9], [500, 2.9], [1000, 2.2]] },
  "custom-magnetic-closure-boxes": { unit: "box", tiers: [[50, 16.5], [100, 12.5], [250, 8.9], [500, 6.9], [1000, 5.5]] },
  "custom-mailer-boxes-with-inserts": { unit: "box", tiers: [[50, 7.9], [100, 5.9], [250, 4.3], [500, 3.2], [1000, 2.45]] },
  "custom-mailer-boxes-with-sleeves": { unit: "box", tiers: [[50, 7.6], [100, 5.7], [250, 4.1], [500, 3], [1000, 2.25]] },
  "custom-mailer-shipping-boxes": { unit: "box", tiers: [[50, 7.2], [100, 5.4], [250, 3.8], [500, 2.7], [1000, 1.9]] },
  "custom-match-boxes": { unit: "box", tiers: [[50, 6.5], [100, 4.8], [250, 3.4], [500, 2.6], [1000, 1.95]] },
  "custom-one-piece-mailer-boxes": { unit: "box", tiers: [[50, 6.5], [100, 4.9], [250, 3.4], [500, 2.4], [1000, 1.65]] },
  "custom-paper-bags-with-handle": { unit: "bag", tiers: [[50, 4.5], [100, 3.2], [250, 2.1], [500, 1.5], [1000, 0.95]] },
  "custom-paper-bags-with-strings": { unit: "bag", tiers: [[50, 7.9], [100, 5.9], [250, 3.9], [500, 2.9], [1000, 2.2]] },
  "custom-parchment-paper": { unit: "sheet", tiers: [[50, 0.8], [100, 0.55], [250, 0.38], [500, 0.26], [1000, 0.15]] },
  "custom-pastry-boxes": { unit: "box", tiers: [[50, 2.8], [100, 1.8], [250, 1.25], [500, 0.9], [1000, 0.65]] },
  "custom-perfume-boxes": { unit: "box", tiers: [[50, 3.4], [100, 2.2], [250, 1.55], [500, 1.1], [1000, 0.78]] },
  "custom-pillar-candle-boxes": { unit: "box", tiers: [[50, 2.9], [100, 1.55], [250, 1.2], [500, 0.85], [1000, 0.55]] },
  "custom-pizza-boxes": { unit: "box", tiers: [[50, 3.2], [100, 2.3], [250, 1.8], [500, 1.45], [1000, 1.2]] },
  "custom-popcorn-boxes": { unit: "box", tiers: [[50, 2.4], [100, 1.4], [250, 0.95], [500, 0.65], [1000, 0.42]] },
  "custom-presentation-boxes": { unit: "box", tiers: [[50, 16.5], [100, 12.5], [250, 8.9], [500, 6.9], [1000, 5.5]] },
  "custom-retail-paper-bags": { unit: "bag", tiers: [[50, 4.5], [100, 3.2], [250, 2.1], [500, 1.5], [1000, 0.95]] },
  "custom-reverse-tuck-end-boxes": { unit: "box", tiers: [[50, 2.9], [100, 1.55], [250, 1.2], [500, 0.85], [1000, 0.55]] },
  "custom-sandwich-boxes": { unit: "box", tiers: [[50, 2.4], [100, 1.4], [250, 0.95], [500, 0.65], [1000, 0.42]] },
  "custom-six-corner-boxes": { unit: "box", tiers: [[50, 3.4], [100, 2.2], [250, 1.6], [500, 1.15], [1000, 0.82]] },
  "custom-skincare-boxes": { unit: "box", tiers: [[50, 2.9], [100, 1.55], [250, 1.2], [500, 0.85], [1000, 0.55]] },
  "custom-sliding-drawer-boxes": { unit: "box", tiers: [[50, 16.5], [100, 12.5], [250, 8.9], [500, 6.9], [1000, 5.5]] },
  "custom-soap-boxes": { unit: "box", tiers: [[50, 2.9], [100, 1.55], [250, 1.2], [500, 0.85], [1000, 0.55]] },
  "custom-stickers": { unit: "sticker", tiers: [[50, 0.6], [100, 0.48], [250, 0.3], [500, 0.18], [1000, 0.12]] },
  "custom-subscription-boxes": { unit: "box", tiers: [[50, 6.5], [100, 4.9], [250, 3.4], [500, 2.4], [1000, 1.65]] },
  "custom-tea-boxes": { unit: "box", tiers: [[50, 2.9], [100, 1.55], [250, 1.2], [500, 0.85], [1000, 0.55]] },
  "custom-tissue-boxes": { unit: "box", tiers: [[50, 3.6], [100, 2.4], [250, 1.7], [500, 1.2], [1000, 0.85]] },
  "custom-tissue-paper": { unit: "sheet", tiers: [[50, 0.95], [100, 0.72], [250, 0.55], [500, 0.38], [1000, 0.22]] },
  "custom-toy-boxes": { unit: "box", tiers: [[50, 3.6], [100, 2.4], [250, 1.7], [500, 1.2], [1000, 0.85]] },
  "custom-tuck-boxes": { unit: "box", tiers: [[50, 2.9], [100, 1.55], [250, 1.2], [500, 0.85], [1000, 0.55]] },
  "custom-tuck-top-auto-lock-boxes": { unit: "box", tiers: [[50, 2.9], [100, 1.55], [250, 1.2], [500, 0.85], [1000, 0.55]] },
  "custom-votive-candle-boxes": { unit: "box", tiers: [[50, 2.9], [100, 1.55], [250, 1.2], [500, 0.85], [1000, 0.55]] },
  "custom-white-mailer-boxes": { unit: "box", tiers: [[50, 6.5], [100, 4.9], [250, 3.4], [500, 2.4], [1000, 1.65]] },
};

export function getProductPricing(slug: string): ProductPricing | undefined {
  return PRODUCT_PRICING[slug];
}
