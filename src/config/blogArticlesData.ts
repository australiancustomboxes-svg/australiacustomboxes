export type BlogContentBlock =
  | { type: "paragraph"; text: string }
  | { type: "subheading"; text: string }
  | { type: "list"; items: string[]; ordered?: boolean }
  | { type: "table"; headers: string[]; rows: string[][]; caption?: string }
  | { type: "callout"; text: string };

export interface BlogArticleSection {
  heading: string;
  blocks: BlogContentBlock[];
}

export interface BlogArticle {
  slug: string;
  category: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  excerpt: string;
  featuredImage: string;
  keyTakeaways: string[];
  introduction: string[];
  sections: BlogArticleSection[];
  faqs: { question: string; answer: string }[];
  conclusion: {
    heading: string;
    paragraphs: string[];
    ctaTitle: string;
    ctaText: string;
    ctaLabel: string;
    ctaHref: string;
  };
}

const p = (text: string): BlogContentBlock => ({ type: "paragraph", text });
const h3 = (text: string): BlogContentBlock => ({ type: "subheading", text });
const ul = (...items: string[]): BlogContentBlock => ({
  type: "list",
  items,
});
const table = (
  headers: string[],
  rows: string[][],
  caption?: string
): BlogContentBlock => ({ type: "table", headers, rows, caption });
const note = (text: string): BlogContentBlock => ({ type: "callout", text });

export const blogArticles: BlogArticle[] = [
  {
    slug: "e-flute-vs-b-flute",
    category: "Material Guides",
    title:
      "E-Flute vs B-Flute vs Double Wall: Which Corrugated Board Is Right for Your Box?",
    seoTitle: "E-Flute vs B-Flute: Which Corrugated Board Is Better?",
    metaDescription:
      "Compare E-flute vs B-flute and double-wall corrugated board. Learn about flute thickness, cushioning, print quality and choosing the right board for packaging.",
    excerpt:
      "Compare E-flute, B-flute and double-wall corrugated board by thickness, protection, print presentation, storage and shipping impact.",
    featuredImage: "/images/blog/e-flute-b-flute-double-wall.webp",
    keyTakeaways: [
      "E-flute is a compact, fine-profile option often used for lightweight printed mailers.",
      "B-flute is thicker single-wall board that may suit products needing additional structural support.",
      "EB double wall adds a second fluted layer for applications that justify the extra board and box dimensions.",
      "Board choice depends on the product, inserts, box dimensions and shipping conditions—not the flute letter alone.",
      "Measure finished external dimensions when considering cubic-weight postage.",
    ],
    introduction: [
      "Choosing between E-flute, B-flute and double-wall corrugated board depends on how much protection your product needs, how the box will be handled and how much space the packaging takes up. E-flute is a popular option for lightweight printed mailers, B-flute provides a thicker single-wall construction, and EB double wall adds another layer for more demanding applications.",
      "Selecting the right flute matters because a board that is too thin may not provide sufficient protection, while an unnecessarily thick board can increase box dimensions, material use and storage requirements.",
      "This guide is part of our packaging materials guide. It explains the differences between corrugated flute types and helps Australian businesses choose a suitable board before ordering.",
    ],
    sections: [
      {
        heading: "1. What Is a Flute in Corrugated Board?",
        blocks: [
          p(
            "A flute is the wavy layer of paper positioned between the flat inner and outer liners of corrugated board. This construction creates a rigid structure that helps the board resist bending and provides cushioning against impacts."
          ),
          p(
            "The flute's profile, including its height and number of waves, influences the finished board's thickness and physical properties."
          ),
          h3("What do E, B and double wall mean?"),
          p(
            "The letters E and B identify different flute profiles. They are not quality grades or direct measurements of a box's maximum carrying capacity."
          ),
          ul(
            "E-flute: A fine, relatively shallow flute used for thinner corrugated packaging.",
            "B-flute: A deeper flute that creates a thicker single-wall construction.",
            "Double wall: Two fluted layers combined with three liners. EB combines E and B flutes, while BC combines B and C flutes."
          ),
          p(
            "The flute profile is only one part of the board specification. The paper used for the liners and fluting also affects its performance."
          ),
        ],
      },
      {
        heading: "2. E-Flute: Thin, Compact and Suitable for Printed Mailers",
        blocks: [
          p(
            "E-flute is a relatively thin corrugated board, commonly around 1.5 to 1.6 mm in finished thickness. Its fine flute profile makes it useful for packaging that needs a neat appearance without the bulk of thicker corrugated constructions."
          ),
          h3("Why choose E-flute?"),
          p("E-flute offers several practical advantages:"),
          ul(
            "Slimmer construction: Uses less space around the product compared with thicker flute options.",
            "Neat folds: Its finer profile supports clean folds and compact packaging designs.",
            "Print presentation: The relatively fine flute structure provides a smoother surface for printed graphics.",
            "Efficient storage: Flat-packed boxes take up less space than comparable boxes made from thicker board."
          ),
          p(
            "These characteristics make E-flute a common choice for printed mailers and presentation-led e-commerce packaging."
          ),
          h3("What products suit E-flute?"),
          p("E-flute is worth considering for:"),
          ul(
            "Apparel such as socks, T-shirts and lightweight clothing.",
            "Cosmetics and skincare products.",
            "Stationery and small accessories.",
            "Lightweight gifts.",
            "Subscription boxes containing non-fragile products."
          ),
          p(
            "It can also be used for products that require additional protection when the packaging includes suitable inserts or internal supports."
          ),
          p(
            "There is no universal product-weight limit for E-flute. A lightweight glass product may require more protection than a heavier product that is resistant to impact."
          ),
          h3("What are its limitations?"),
          p(
            "E-flute has less board thickness than B-flute, which can limit its suitability for demanding shipping conditions."
          ),
          p(
            "For example, a lightweight mailer may perform well in ordinary courier handling but may need a different construction if it will be stacked under heavier cartons."
          ),
          p(
            "If your product is fragile, heavy or likely to experience substantial external pressure, compare B-flute before finalising the specification."
          ),
          p(
            "For branded e-commerce packaging, explore our custom mailer boxes to find a construction that suits your product dimensions and shipping requirements."
          ),
        ],
      },
      {
        heading: "3. B-Flute: A Thicker Option for Shipping and Protection",
        blocks: [
          p(
            "B-flute is a single-wall corrugated construction, generally around 2.5 to 3 mm thick. Its deeper profile creates a thicker board than E-flute and can provide additional structural support when the correct paper grades are used."
          ),
          h3("Why choose B-flute?"),
          p(
            "B-flute is useful when the packaging needs more board thickness and protection than a lightweight construction provides."
          ),
          p("Its potential advantages include:"),
          ul(
            "Greater board thickness.",
            "Additional cushioning space within the corrugated structure.",
            "Suitability for a wider range of protective carton designs.",
            "Applications involving moderate stacking and handling requirements."
          ),
          p(
            "B-flute is commonly considered for shipping cartons and protective packaging where product presentation is still important but structural requirements take priority."
          ),
          h3("What products suit B-flute?"),
          p("Potential applications include:"),
          ul(
            "Glass jars and bottles.",
            "Candle jars.",
            "Product kits containing multiple items.",
            "Heavier retail products.",
            "Fragile products requiring internal inserts."
          ),
          p(
            "For example, a business shipping glass candle jars may choose B-flute with a fitted insert that prevents the jar from moving inside the box."
          ),
          p(
            "The insert is important because a thicker outer box does not automatically stop a product from moving or colliding with the packaging walls."
          ),
          h3("What are the trade-offs?"),
          p("B-flute takes up more space than E-flute."),
          p(
            "For the same internal box dimensions, the finished external dimensions increase because the thicker board occupies more space around the product."
          ),
          p("This can affect:"),
          ul(
            "External box measurements.",
            "Storage and warehouse space.",
            "Insert dimensions.",
            "Packaging material consumption.",
            "Shipping calculations where cubic weight applies."
          ),
          p(
            "B-flute is therefore worth considering when the additional construction provides a useful improvement in protection."
          ),
          p(
            "For products such as candles and glass containers, explore our custom candle shipping boxes and discuss the appropriate board and insert combination."
          ),
        ],
      },
      {
        heading: "4. Double Wall (EB): When Two Fluted Layers Are Needed",
        blocks: [
          p(
            "Double-wall corrugated board combines two fluted layers with three flat liners. An EB construction uses one E-flute layer and one B-flute layer."
          ),
          p(
            "Its finished thickness is commonly around 4.5 to 5 mm, although the actual measurement depends on the materials and manufacturing specification."
          ),
          h3("How does EB double wall work?"),
          p(
            "The two fluted layers create a thicker construction than standard single-wall corrugated board."
          ),
          p(
            "This can provide additional structural rigidity and support for applications where a single-wall box may not be sufficient."
          ),
          p("Potential uses include:"),
          ul(
            "Heavier product shipments.",
            "Fragile products requiring additional outer protection.",
            "Multiple-item kits.",
            "Larger cartons.",
            "Products exposed to more demanding storage or handling conditions."
          ),
          h3("When should a business consider double wall?"),
          p(
            "Consider EB double wall when the product, packed weight, stacking requirements or distribution conditions justify the additional construction."
          ),
          p(
            "For example, a business shipping a set of heavy glass products may need a stronger outer carton combined with individual protective inserts."
          ),
          p(
            "However, double wall is not automatically necessary for every small business."
          ),
          p(
            "If your product is lightweight and the parcel will be handled under ordinary shipping conditions, a suitable E-flute or B-flute construction may provide enough protection."
          ),
          h3("EB vs BC double wall"),
          p("Not all double-wall board has the same thickness."),
          ul(
            "EB: Combines E and B flutes, generally around 4.5 to 5 mm.",
            "BC: Combines B and C flutes, generally around 6.5 to 7 mm."
          ),
          p(
            "BC is a thicker construction that may be considered for more demanding shipping and stacking applications."
          ),
          p(
            "Ask your supplier to confirm the exact flute combination rather than requesting double wall without specifying the construction."
          ),
        ],
      },
      {
        heading: "5. E-Flute vs B-Flute vs Double Wall: Comparison Table",
        blocks: [
          p(
            "The following table compares the three constructions using indicative finished-board specifications."
          ),
          table(
            [
              "Feature",
              "E-flute",
              "B-flute",
              "EB double wall",
            ],
            [
              [
                "Approximate thickness",
                "1.6 mm",
                "3 mm",
                "4.5 to 5 mm",
              ],
              [
                "Construction",
                "Single wall",
                "Single wall",
                "Double wall",
              ],
              [
                "Relative protection",
                "Light to moderate applications",
                "More demanding single-wall applications",
                "Higher structural support potential",
              ],
              [
                "Print surface",
                "Fine flute profile",
                "Coarser flute profile",
                "Depends on outer liner",
              ],
              [
                "Product applications",
                "Apparel, cosmetics, stationery",
                "Candles, jars and product kits",
                "Heavy or fragile shipments",
              ],
              [
                "Material use",
                "Generally lower",
                "Higher than E-flute",
                "Higher than single wall",
              ],
              [
                "Outside dimensions",
                "Most compact",
                "Larger",
                "Largest",
              ],
            ]
          ),
          note(
            "Important: These thicknesses are approximate, not fixed industry specifications. Actual board performance depends on liner grades, flute construction, box dimensions and manufacturing quality."
          ),
          p(
            "Double wall generally offers additional structural support, but a flute label alone cannot establish the maximum weight a box can safely carry."
          ),
        ],
      },
      {
        heading: "6. Does Thicker Board Increase Australia Post Costs?",
        blocks: [
          p(
            "Thicker corrugated board increases the external dimensions of a box when its internal dimensions remain unchanged."
          ),
          p(
            "This matters because Australia Post may use cubic weight when calculating postage for parcels sent in your own packaging."
          ),
          p("Australia Post calculates cubic weight using:"),
          note("Length × Width × Height × 250"),
          p("All three dimensions must be measured in metres."),
          p(
            "For applicable domestic parcels, the chargeable weight is generally the greater of actual weight and cubic weight."
          ),
          h3("How does flute thickness change external dimensions?"),
          p(
            "Suppose your product requires an internal box measuring:"
          ),
          ul("Length: 200 mm", "Width: 150 mm", "Height: 50 mm"),
          p(
            "The following example shows how the board thickness affects the external dimensions."
          ),
          table(
            ["Board", "External dimensions", "Calculated cubic weight"],
            [
              ["E-flute (1.6 mm)", "203 × 153 × 53 mm", "0.412 kg"],
              ["B-flute (3 mm)", "206 × 156 × 56 mm", "0.450 kg"],
              [
                "EB double wall (4.5 mm)",
                "209 × 159 × 59 mm",
                "0.490 kg",
              ],
            ]
          ),
          p(
            "The difference between E-flute and EB double wall is approximately 0.079 kg in calculated cubic weight."
          ),
          p(
            "This shows that upgrading the board does not necessarily create a substantial change in cubic weight for a compact box."
          ),
          h3("Why box oversizing can matter more"),
          p(
            "Consider what happens if you increase all three external dimensions of the E-flute example by another 30 mm."
          ),
          p("The dimensions become approximately 233 × 183 × 83 mm."),
          p(
            "The calculated cubic weight rises from approximately 0.412 kg to 0.885 kg."
          ),
          p("That is more than double the original cubic weight."),
          p(
            "The lesson is to avoid unnecessary space around the product. Choosing the right board matters, but accurate product measurements and sensible box dimensions can have an even greater influence on shipping volume."
          ),
          h3("Australia Post postage considerations"),
          ul(
            "For eligible flat-rate packaging weighing 5 kg or less, postage is generally based on the selected packaging size.",
            "For other domestic packaging, actual or cubic weight may determine the chargeable weight.",
            "Australia Post generally does not apply cubic charging to parcels under 1 kg in non-contract conditions, subject to exceptions.",
            "Always measure the finished, packed external dimensions rather than relying only on the internal box measurements."
          ),
          p("For a detailed explanation, see our Australia Post cubic weight guide."),
        ],
      },
      {
        heading: "7. How to Choose the Right Flute: A Three-Question Rule",
        blocks: [
          p(
            "You do not need to select packaging based on thickness alone. Start with the product and how it will travel."
          ),
          h3("1. How heavy is your product?"),
          p(
            "Product weight is a useful starting point, but it does not establish the required board strength."
          ),
          p(
            "Consider the combined weight of the product, inserts and other contents."
          ),
          h3("2. How fragile is your product?"),
          p(
            "Glass, ceramics and liquid containers generally require more attention to internal protection than durable products."
          ),
          p(
            "If the contents can break when they collide with the box walls, consider a fitted insert or cushioning system."
          ),
          h3("3. How will the parcel travel?"),
          p("Consider whether the package will be:"),
          ul(
            "Delivered locally.",
            "Sent interstate.",
            "Handled through multiple courier facilities.",
            "Stored or stacked with other cartons.",
            "Transported as part of a larger freight shipment."
          ),
          h3("Which flute suits common products?"),
          table(
            ["Product", "Suggested starting point"],
            [
              ["Socks and T-shirts", "E-flute"],
              ["Lightweight cosmetics", "E-flute"],
              ["Small stationery kits", "E-flute"],
              ["Candle jar", "B-flute with suitable insert"],
              [
                "Glass jar collection",
                "B-flute or stronger construction with inserts",
              ],
              ["Heavy glassware set", "EB double wall or a suitable outer carton"],
            ]
          ),
          p("These are starting recommendations, not fixed weight ratings."),
          note(
            "One important tip: If your product rattles inside a sample box, do not automatically upgrade the board. First consider whether a fitted insert, divider or cushioning material would solve the problem."
          ),
          p(
            "Explore custom mailer boxes with inserts for packaging that needs both presentation and internal product support."
          ),
        ],
      },
      {
        heading: "8. What Does Flute Choice Do to Packaging Price?",
        blocks: [
          p(
            "A thicker corrugated construction generally requires more material, which can increase the cost of manufacturing a box."
          ),
          p(
            "In broad terms, EB double wall usually requires more material than B-flute, while B-flute generally requires more than E-flute."
          ),
          p(
            "However, the final price is not determined by flute thickness alone."
          ),
          p("Other factors include:"),
          ul(
            "Box dimensions and structure.",
            "Paper grades and liner specifications.",
            "Printing requirements.",
            "Additional inserts.",
            "Finishing and coatings.",
            "Production quantity."
          ),
          p(
            "For example, the supplied Australian Custom Boxes pricing schedule lists the following starting prices:"
          ),
          table(
            ["Packaging type", "At 50 units", "At 1,000+ units"],
            [
              ["Mailer box", "$6.50", "$1.65"],
              ["Mailer box with inserts", "$7.90", "$2.45"],
            ]
          ),
          p(
            "These are indicative business prices in AUD, not a direct E-flute versus B-flute price comparison. The exact flute specifications must be confirmed before attributing any price difference to the board."
          ),
          p("For a broader breakdown, see our custom packaging cost guide."),
        ],
      },
      {
        heading: "9. Common Mistakes When Choosing Corrugated Board",
        blocks: [
          p(
            "Even a good packaging material can create problems when the box is poorly specified."
          ),
          p("Avoid these common mistakes:"),
          h3("Choosing B-flute just to be safe"),
          p(
            "A thicker board is not automatically necessary. If E-flute provides sufficient protection for the product and shipping conditions, upgrading may add unnecessary material and dimensions."
          ),
          h3("Ordering using external dimensions instead of internal dimensions"),
          p(
            "Always begin with the space your product needs inside the box. Your manufacturer can then calculate the required external dimensions based on the selected board."
          ),
          h3("Using thicker board to fix product movement"),
          p(
            "A product that moves inside a box may still be damaged, even when the outer board is thick. Use appropriate inserts and cushioning to secure the contents."
          ),
          h3("Skipping a physical sample"),
          p(
            "Before approving a bulk order, request a plain sample to check the fit, folds, dimensions and overall construction."
          ),
          p(
            "Test it with the actual product rather than relying only on digital measurements."
          ),
        ],
      },
      {
        heading: "10. When Should You Avoid Each Flute?",
        blocks: [
          table(
            ["Board type", "When to reconsider it"],
            [
              [
                "E-flute",
                "Heavy products, fragile items without inserts or demanding stacking conditions",
              ],
              [
                "B-flute",
                "Compact designs where its additional thickness creates unnecessary bulk",
              ],
              [
                "EB double wall",
                "Lightweight products that do not require the additional structural support",
              ],
            ]
          ),
          p(
            "The right choice is not always the thickest board. It is the construction that provides sufficient protection without unnecessary material, cost or external dimensions."
          ),
        ],
      },
    ],
    faqs: [
      {
        question: "1. What is the difference between E-flute and B-flute?",
        answer:
          "E-flute is a thinner corrugated construction, generally around 1.5 to 1.6 mm, while B-flute is approximately 2.5 to 3 mm. E-flute suits compact printed packaging, while B-flute is worth considering when the box needs a thicker single-wall construction and additional structural support.",
      },
      {
        question: "2. Is B-flute stronger than E-flute?",
        answer:
          "B-flute is thicker than E-flute and can provide greater structural support in suitable constructions. However, actual box strength also depends on liner quality, flute paper, board specifications and box design. The flute letter alone cannot establish how much weight a finished box can safely carry.",
      },
      {
        question: "3. What flute is best for shipping glass or candles?",
        answer:
          "B-flute is a practical starting point for many glass jars and candle shipments, particularly when paired with a properly fitted insert. Heavier or more demanding shipments may require double-wall construction. The final choice should be based on the product's weight, fragility and actual shipping conditions.",
      },
      {
        question: "4. Is double-wall corrugated worth it for a small business?",
        answer:
          "Double-wall corrugated is worth considering when your products need additional structural support during storage, stacking or transportation. However, it can increase material use and box dimensions. Many small businesses can use single-wall E-flute or B-flute successfully when the packaging is correctly designed.",
      },
      {
        question: "5. Can I get E-flute and B-flute samples before ordering?",
        answer:
          "Ask your packaging manufacturer for plain board samples or prototype boxes in both constructions. Compare their thickness, stiffness, dimensions and product fit. Testing the actual product inside each sample is more useful than choosing a board based on appearance alone.",
      },
    ],
    conclusion: {
      heading: "Choose the Right Corrugated Board for Your Product",
      paragraphs: [
        "The difference between E-flute, B-flute and double wall comes down to the construction your product actually needs.",
        "E-flute is a practical choice for compact, printed mailers. B-flute offers a thicker single-wall option for products requiring additional structural support, while EB double wall is worth considering for more demanding applications.",
        "At Australian Custom Boxes, you can discuss your product dimensions, weight and shipping requirements before deciding on a board.",
      ],
      ctaTitle: "Get a Free Mailer Box Quote",
      ctaText:
        "Send us your product size, weight and required quantity. Our team can help recommend a suitable corrugated construction for your packaging. You can also request a sample to assess the board and product fit before placing a bulk order.",
      ctaLabel: "Get a free quote",
      ctaHref: "/get-a-quote",
    },
  },
  {
    slug: "packaging-materials-guide",
    category: "Material Guides",
    title:
      "Packaging Materials for Custom Boxes: A Complete Board Guide for Australian Brands",
    seoTitle: "Packaging Materials Guide: Types of Boxboard Explained",
    metaDescription:
      "Explore packaging materials for custom boxes, including paperboard, corrugated, rigid board and kraft paper. Compare options for Australian brands.",
    excerpt:
      "Compare paperboard, corrugated board, rigid greyboard and packaging papers by protection, presentation, print, sustainability and cost.",
    featuredImage:
      "/images/blog/packaging-materials-complete-board-guide.webp",
    keyTakeaways: [
      "Paperboard suits many lightweight retail cartons; corrugated board adds protection for shipping.",
      "Rigid greyboard creates premium presentation, while kraft, art, greaseproof and tissue papers serve bags, wraps and liners.",
      "The right board depends on product weight, fragility, transport, print and food-contact requirements.",
      "A thicker or more expensive material is not automatically the right choice; inserts, dimensions and handling matter too.",
      "Confirm current prices, material specifications and environmental claims with supporting supplier information.",
    ],
    introduction: [
      "Choosing the right packaging material starts with three considerations: your product's weight and fragility, how the package will be transported, and the finish your brand wants to achieve. Australian businesses generally work with four main material families: paperboard, corrugated board, rigid greyboard, and paper used for bags, wraps and liners.",
      "Each material serves a different purpose. Paperboard suits lightweight retail products, corrugated board provides additional protection during shipping, rigid greyboard creates premium presentation, and specialist papers support food packaging and retail bags.",
      "Choosing the wrong material can increase packaging costs or leave products vulnerable to damage. A heavier board is not automatically a better choice. The aim is to find a material that protects the product, supports your branding and makes commercial sense.",
      "This guide explains the main packaging materials, their differences, printing options, Australian food packaging considerations and typical pricing. It also includes a practical comparison to help you select the right board before requesting a custom packaging quote.",
    ],
    sections: [
      {
        heading: "1. What Are the Main Packaging Materials Used for Custom Boxes?",
        blocks: [
          p(
            "Custom packaging is made from different paper and board constructions. Although people often use the word cardboard to describe all of them, paperboard, corrugated board and rigid greyboard have different structures and performance characteristics."
          ),
          p("The four main families are:"),
          ul(
            "Paperboard: A flat, relatively lightweight board used for folding cartons and retail packaging.",
            "Corrugated board: A layered material with a fluted middle section that provides cushioning and structural support.",
            "Rigid greyboard: A dense, thick board wrapped in decorative paper to create premium presentation boxes.",
            "Paper materials: Kraft, art paper, greaseproof paper and tissue used for shopping bags, food wraps and protective liners."
          ),
          h3("Packaging material comparison"),
          table(
            [
              "Material",
              "Typical specification",
              "Best suited for",
              "Common packaging applications",
            ],
            [
              [
                "Paperboard (SBS or kraft)",
                "250 to 400 GSM",
                "Lightweight retail and food cartons",
                "Folding cartons, cosmetic boxes, bakery packaging",
              ],
              [
                "Corrugated board",
                "E-flute: 1.6 mm; B-flute: 3 mm; double wall: varies by construction",
                "Shipping and protective packaging",
                "Mailer boxes, shipping cartons, gift boxes",
              ],
              [
                "Rigid greyboard",
                "1.5 to 3 mm",
                "Premium and gift packaging",
                "Magnetic boxes, drawer boxes, luxury gift boxes",
              ],
              [
                "Paper materials",
                "Varies by paper grade and weight",
                "Bags, wrapping and liners",
                "Kraft bags, tissue paper, greaseproof sheets",
              ],
            ]
          ),
          note(
            "These are indicative specifications, not universal manufacturing standards. Actual thickness and performance depend on the board grade and supplier."
          ),
          h3("Which packaging material should you choose?"),
          p("Your choice should depend on the product and its intended use."),
          ul(
            "For cosmetics, apparel and lightweight retail products, consider paperboard.",
            "For products travelling through courier networks, consider corrugated board.",
            "For luxury gifts, fragrance and premium presentation, consider rigid greyboard.",
            "For shopping bags, takeaway food and product wrapping, select a suitable paper grade."
          ),
          p(
            "The following sections explain how each material works and where it performs best."
          ),
        ],
      },
      {
        heading: "2. Paperboard: SBS vs Kraft and What GSM Means",
        blocks: [
          p(
            "Paperboard is a solid, flat sheet of paper-based material used to manufacture folding cartons. It is commonly selected for retail products because it can be printed, cut and folded into different packaging shapes."
          ),
          p(
            "Unlike corrugated board, it does not contain a wavy internal layer. Its performance depends on the board's composition, thickness, stiffness and intended application."
          ),
          p("Two common choices are Solid Bleached Sulphate (SBS) and kraft paperboard."),
          h3("What is SBS board?"),
          p(
            "SBS is a premium paperboard made from bleached virgin wood pulp. It has a white surface and a consistent appearance, making it suitable for packaging where print quality and colour presentation matter."
          ),
          p(
            "Its smooth surface supports detailed graphics, product photography, logos and brand colours."
          ),
          p("Common applications include:"),
          ul(
            "Cosmetic and skincare cartons.",
            "Pharmaceutical cartons.",
            "Retail product packaging.",
            "Premium food cartons.",
            "Candle packaging.",
            "Small electronics packaging."
          ),
          p(
            "SBS is particularly useful when a business wants a clean white background and accurate colour reproduction."
          ),
          p(
            "However, it is not automatically suitable for every product. Heavy items and products requiring substantial protection during transport may need corrugated or another stronger construction."
          ),
          h3("What is kraft paperboard?"),
          p(
            "Kraft paperboard has a natural brown appearance and is commonly associated with simple, understated and environmentally conscious brand aesthetics."
          ),
          p("It can be used for:"),
          ul(
            "Organic product packaging.",
            "Handmade products.",
            "Natural skincare cartons.",
            "Retail packaging.",
            "Food cartons where the selected grade is suitable."
          ),
          p(
            "Kraft provides a distinctive surface for minimalist printing. Its brown background also changes how printed colours appear."
          ),
          p(
            "For example, a bright red logo printed on white board will look different from the same logo printed on brown kraft. Lighter colours may become less visible, while darker colours can appear more muted."
          ),
          p(
            "Kraft is not necessarily cheaper than white board in every order. The final cost depends on the board grade, printing method, quantity and finishing requirements."
          ),
          h3("What does GSM mean in packaging?"),
          p(
            "GSM stands for grams per square metre. It measures the weight of paper or board over a standard area."
          ),
          p("It is commonly used to describe paperboard specifications."),
          p(
            "A higher GSM generally indicates a heavier material, but it does not automatically mean the board is stronger or more suitable for a particular box."
          ),
          table(
            ["GSM", "General characteristics", "Potential applications"],
            [
              [
                "250 GSM",
                "Lightweight and relatively flexible",
                "Small cartons and lightweight products",
              ],
              [
                "300 GSM",
                "More substantial feel",
                "Cosmetics, retail cartons and small gifts",
              ],
              [
                "350 GSM",
                "Heavier board with greater substance",
                "Premium folding cartons",
              ],
              [
                "400 GSM",
                "Heavier paperboard",
                "Packaging requiring a more substantial feel",
              ],
            ]
          ),
          p(
            "These are general selection guidelines. The actual stiffness and strength also depend on fibre composition, board construction, moisture and manufacturing quality."
          ),
          p(
            "Before selecting a GSM, consider the product's dimensions, weight and how the finished carton will be handled."
          ),
          h3("Which products suit paperboard packaging?"),
          p(
            "Paperboard is a practical choice when the primary purpose is product presentation and basic protection."
          ),
          p("It works well for:"),
          ul(
            "Cosmetics: Creams, serums and skincare products.",
            "Candles: Lightweight candle cartons, subject to the product's weight and protection requirements.",
            "Retail products: Small accessories, apparel and packaged goods.",
            "Food products: Suitable food cartons when the material and any coatings meet the intended food-contact requirements."
          ),
          p(
            "For heavier candles, glass jars or fragile products, a stronger corrugated construction or an internal protective insert may be more appropriate."
          ),
          h3("When is paperboard the wrong choice?"),
          p("Paperboard may not be the best option when:"),
          ul(
            "The product is heavy relative to the box dimensions.",
            "The package needs substantial cushioning.",
            "The box will experience rough courier handling.",
            "The contents are fragile and require additional internal protection.",
            "The packaging will be exposed to moisture or unsuitable storage conditions."
          ),
          p(
            "For these applications, compare corrugated board and protective inserts before finalising the specification."
          ),
        ],
      },
      {
        heading: "3. Corrugated Board: E-Flute, B-Flute and Double Wall",
        blocks: [
          p(
            "Corrugated board is widely used for shipping and protective packaging. It consists of flat paper liners with a wavy paper layer, called fluting, between them."
          ),
          p(
            "This construction creates a stronger and more rigid structure than a comparable single sheet of paperboard."
          ),
          p(
            "The fluted layer helps the board resist compression and provides cushioning. The final performance depends on the paper grades, flute construction, box design and manufacturing quality."
          ),
          h3("How is corrugated board constructed?"),
          p("A typical single-wall corrugated board has three layers:"),
          ul("An outer liner.", "A fluted paper medium.", "An inner liner."),
          p(
            "The fluted medium creates the characteristic wave pattern between the two flat sheets."
          ),
          p(
            "Double-wall corrugated board uses two fluted layers and three liners. This creates a thicker construction for applications that require greater structural support."
          ),
          h3("What is E-flute corrugated board?"),
          p(
            "E-flute is a relatively thin corrugated construction, typically around 1.1 to 1.6 mm thick, although specifications vary between manufacturers."
          ),
          p(
            "Its relatively smooth surface makes it suitable for printed packaging."
          ),
          p("Common applications include:"),
          ul(
            "E-commerce mailer boxes.",
            "Lightweight product shipping.",
            "Gift packaging.",
            "Printed retail packaging.",
            "Subscription boxes."
          ),
          p(
            "E-flute can be a good option for businesses that need a balance between presentation and basic shipping protection."
          ),
          p(
            "It is not automatically suitable for every product under a particular weight. Box dimensions, board grade, internal movement and transport conditions also matter."
          ),
          h3("What is B-flute corrugated board?"),
          p(
            "B-flute is thicker than E-flute, commonly measuring approximately 2.5 to 3 mm."
          ),
          p(
            "Its construction provides additional structural support, making it useful for packaging that needs more protection during transportation."
          ),
          p("Common applications include:"),
          ul(
            "Candle shipping boxes.",
            "Glass jar packaging.",
            "Product kits.",
            "E-commerce shipping cartons.",
            "Protective outer packaging."
          ),
          p(
            "B-flute can also accommodate internal inserts that help prevent products from moving inside the box."
          ),
          p(
            "For fragile products, the complete packaging design matters more than flute selection alone. An appropriately designed insert can make a significant difference."
          ),
          h3("What is double-wall corrugated board?"),
          p(
            "Double-wall corrugated board contains two fluted layers separated by an additional liner."
          ),
          p(
            "An E+B construction combines E-flute and B-flute. Depending on the materials used, this construction is commonly around 4 to 5 mm thick."
          ),
          p(
            "It is generally considered when packaging requires greater rigidity and protection than single-wall board can provide."
          ),
          p("Potential applications include:"),
          ul(
            "Heavier shipping cartons.",
            "Fragile product shipments.",
            "Multiple-item product kits.",
            "Larger distribution cartons.",
            "Packaging exposed to more demanding handling conditions."
          ),
          p(
            "The correct specification should be based on the filled box weight, stacking conditions, shipping method and required protection."
          ),
          h3("E-flute vs B-flute vs double wall"),
          table(
            [
              "Feature",
              "E-flute",
              "B-flute",
              "Double wall",
            ],
            [
              [
                "Approximate thickness",
                "1.1 to 1.6 mm",
                "2.5 to 3 mm",
                "Construction dependent",
              ],
              ["Board profile", "Thin", "Medium", "Thicker"],
              [
                "Print presentation",
                "Good",
                "Good",
                "Depends on outer liner",
              ],
              [
                "Structural support",
                "Light to moderate applications",
                "Greater support",
                "Higher structural support",
              ],
              [
                "Common use",
                "Printed mailers",
                "Shipping and protective boxes",
                "Heavier or more demanding shipments",
              ],
            ]
          ),
          p(
            "These are general comparisons. Board strength cannot be established by thickness alone."
          ),
          h3("Why does corrugated thickness affect box dimensions?"),
          p(
            "A thicker board increases the material thickness around the finished box."
          ),
          p("This can affect:"),
          ul(
            "Internal product space.",
            "External box dimensions.",
            "Insert measurements.",
            "Storage requirements.",
            "Shipping volume."
          ),
          p(
            "For businesses using courier services, external dimensions matter because carriers may calculate charges using actual weight or cubic weight, depending on their pricing rules."
          ),
          p(
            "A thicker material can therefore increase shipping costs if it pushes the finished package into a larger cubic-weight category."
          ),
          h3("Understanding ECT and burst strength"),
          p(
            "When comparing corrugated board specifications, you may encounter two technical terms."
          ),
          p(
            "Edge Crush Test (ECT) measures the force required to crush a sample of corrugated board when pressure is applied to its edge. It provides information about the board's edgewise compression performance."
          ),
          p(
            "Burst strength measures the pressure required to rupture the board under a specified test."
          ),
          p(
            "Neither measurement alone guarantees that a finished box will protect a particular product. Box dimensions, construction, closures, stacking conditions and handling all influence performance."
          ),
          p(
            "Ask your packaging manufacturer for the relevant board specification if your products require a defined shipping performance."
          ),
        ],
      },
      {
        heading: "4. Rigid Greyboard: When Is a Premium Box Worth the Cost?",
        blocks: [
          p(
            "Rigid greyboard is a dense, thick paper-based board commonly used to manufacture premium presentation packaging."
          ),
          p(
            "Unlike folding cartons, rigid boxes are not designed to be folded flat after manufacture in their standard construction. They retain their shape and provide a solid, substantial feel."
          ),
          p(
            "The greyboard core is generally wrapped with printed or decorative paper to achieve the desired appearance."
          ),
          p(
            "Typical board thickness ranges from approximately 1.5 to 3 mm, depending on the design and application."
          ),
          h3("How are rigid boxes made?"),
          p("A rigid box typically consists of:"),
          ul(
            "A dense greyboard structure.",
            "A printed or decorative paper wrap.",
            "Adhesive used to secure the outer covering.",
            "Optional internal inserts or protective components."
          ),
          p(
            "The outer paper provides the visual finish, while the greyboard forms the main structure."
          ),
          p(
            "This construction makes rigid packaging suitable for brands that want a more substantial unboxing experience."
          ),
          h3("Common types of rigid boxes"),
          h3("Magnetic closure boxes"),
          p(
            "These boxes use a folding lid with magnetic closures. They are popular for gift sets, cosmetics, fragrance and premium retail products."
          ),
          h3("Drawer boxes"),
          p(
            "Drawer-style packaging has an inner tray that slides out of an outer sleeve. It provides a distinctive presentation and can accommodate protective inserts."
          ),
          h3("Lid-and-base boxes"),
          p(
            "These consist of two separate components: a base and a removable lid. They are commonly used for gifts, apparel accessories and premium products."
          ),
          h3("Collapsible rigid boxes"),
          p(
            "These are designed to fold or collapse for storage and transportation, depending on their construction. They offer a different balance between premium presentation and storage efficiency."
          ),
          h3("How much do rigid boxes cost?"),
          p(
            "Rigid boxes generally cost more than standard folding cartons because of their thicker construction, wrapping process and additional assembly requirements."
          ),
          p("For example, the supplied Australian Custom Boxes pricing data lists:"),
          ul(
            "Magnetic closure rigid box: $16.50 per unit at 50 units.",
            "Magnetic closure rigid box: $5.50 per unit at 1,000 or more units.",
            "Standard tuck box: $2.90 per unit at 50 units."
          ),
          note(
            "These figures are supplied business pricing examples, not independently verified Australian market averages. Confirm the current prices, specifications and inclusions before publishing them as live offers."
          ),
          h3("When is rigid packaging worth the investment?"),
          p(
            "Rigid packaging can be appropriate when presentation is an important part of the product's perceived value."
          ),
          p("Consider it for:"),
          ul(
            "Luxury fragrance.",
            "Premium skincare gift sets.",
            "Jewellery.",
            "Corporate gifts.",
            "Special occasion products.",
            "High-value retail collections."
          ),
          p(
            "However, a premium box does not automatically improve the product experience. If your product is inexpensive or customers prioritise convenience, a folding carton or corrugated mailer may be more commercially sensible."
          ),
        ],
      },
      {
        heading: "5. Paper for Bags, Wraps and Liners",
        blocks: [
          p(
            "Not all packaging needs a rigid box. Paper materials also play an important role in retail, food service, gifting and product presentation."
          ),
          p(
            "Different paper grades provide different levels of stiffness, printability, grease resistance and visual appeal."
          ),
          h3("Kraft paper vs art paper vs greaseproof paper"),
          table(
            [
              "Paper type",
              "Main characteristics",
              "Common applications",
            ],
            [
              [
                "Kraft paper",
                "Natural brown appearance, available in different grades",
                "Shopping bags, takeaway bags and wrapping",
              ],
              [
                "Art paper",
                "Smooth surface suitable for high-quality printing",
                "Luxury shopping bags and branded packaging",
              ],
              [
                "Greaseproof paper",
                "Designed to resist grease penetration when suitably specified",
                "Food wraps and bakery liners",
              ],
              [
                "Tissue paper",
                "Lightweight and flexible",
                "Gift wrapping and product presentation",
              ],
            ]
          ),
          p(
            "Kraft paper is commonly selected for its natural appearance. It works well for businesses that prefer a simple, understated brand identity."
          ),
          p(
            "Art paper is useful when colour reproduction and a polished printed appearance are important. It is commonly used for premium retail bags."
          ),
          p(
            "Greaseproof paper is designed for applications where contact with oily or greasy food is expected. However, grease resistance alone does not establish that a paper is suitable for direct food contact."
          ),
          p(
            "Always check the supplier's food-contact documentation for the intended application."
          ),
          p(
            "Tissue paper is primarily used to wrap products or fill space inside packaging. It adds a presentation layer but should not be treated as a substitute for structural protection."
          ),
          h3("Which handle types are suitable for paper bags?"),
          p("The handle affects both appearance and usability."),
          ul(
            "Twisted paper handles: A common choice for retail and takeaway bags.",
            "Flat paper handles: Provide a simple, practical design for everyday shopping.",
            "Rope handles: Create a more premium appearance for gift and retail bags.",
            "Ribbon handles: Often used for luxury presentation and special occasion packaging."
          ),
          p(
            "The suitable handle depends on bag dimensions, paper grade, attachment method and expected load."
          ),
          p(
            "Do not select a handle based on appearance alone. Ask for the recommended load capacity and test the completed bag with a representative product weight."
          ),
          h3("What are packaging wraps and liners used for?"),
          p(
            "Paper wraps and liners serve different purposes depending on the product."
          ),
          ul(
            "Tissue paper protects surfaces from light scratches and creates a neat presentation when customers open a package.",
            "Butter paper and other specialist food papers may be used for wrapping bakery products and food items, provided they are suitable for the intended food contact.",
            "Parchment paper is designed for particular cooking and baking applications. Its suitability depends on temperature and manufacturer instructions.",
            "Greaseproof paper is useful for food that may release oil or grease.",
            "Stickers can close tissue paper, seal bags and add branding without requiring a more complicated printed design."
          ),
          h3("How much do custom paper bags cost?"),
          p("The supplied Australian Custom Boxes pricing examples include:"),
          table(
            ["Bag type", "Indicative starting price at 1,000+ units"],
            [
              ["Kraft paper bags", "$0.95 per unit"],
              ["Luxury laminated paper bags", "$2.20 per unit"],
            ]
          ),
          p(
            "The difference reflects more than the paper itself. Printing, lamination, handle selection, bag dimensions and manufacturing requirements all influence the final price."
          ),
        ],
      },
      {
        heading: "6. How Each Packaging Material Prints: Colour, White Ink and Finishes",
        blocks: [
          p(
            "The same design can look noticeably different when printed on different materials. The surface colour, texture, coating and printing process all influence the finished appearance."
          ),
          p(
            "Understanding these differences before approving artwork can prevent costly production changes."
          ),
          h3("White board vs kraft board: How does the background affect colour?"),
          p(
            "White SBS board provides a neutral background for printing. Colours generally appear closer to their intended appearance because the material does not introduce a strong brown base colour."
          ),
          p(
            "Kraft board has a natural brown surface. This affects the appearance of printed colours."
          ),
          p("For example:"),
          ul(
            "Bright colours may appear darker or less vibrant.",
            "Pastel shades may become difficult to distinguish.",
            "White elements may not be visible without an appropriate white printing layer.",
            "Black and darker colours can work well with minimalist designs."
          ),
          p(
            "If your brand relies on precise colour matching, request a printed sample on the actual board before approving a production run."
          ),
          h3("Can you print white ink on kraft paper?"),
          p(
            "White ink is not supported by every printing process or supplier. Standard process printing does not automatically provide an opaque white layer."
          ),
          p(
            "Depending on the printing equipment and available production method, there may be options for printing white ink separately."
          ),
          p("If white ink is unavailable, consider these alternatives:"),
          ul(
            "Use white SBS board instead of brown kraft.",
            "Create a design that uses the brown background intentionally.",
            "Use darker colours that remain visible on kraft.",
            "Simplify the artwork and avoid small, low-contrast details."
          ),
          p(
            "The best option depends on the printing technology and your artwork requirements."
          ),
          h3("Which printing finishes work best on different materials?"),
          table(
            ["Finish", "Common applications", "Main purpose"],
            [
              [
                "Matte lamination",
                "Paperboard and suitable corrugated packaging",
                "Smooth, low-gloss appearance",
              ],
              [
                "Gloss lamination",
                "Paperboard and suitable corrugated packaging",
                "Shiny appearance and surface protection",
              ],
              [
                "Foil stamping",
                "Rigid and premium paperboard packaging",
                "Metallic decorative details",
              ],
              [
                "Embossing",
                "Rigid and paperboard packaging",
                "Raised design elements",
              ],
              [
                "Debossing",
                "Rigid and paperboard packaging",
                "Pressed-in design details",
              ],
              [
                "Uncoated finish",
                "Kraft and selected paperboard grades",
                "Natural paper texture",
              ],
            ]
          ),
          p(
            "Finishing compatibility depends on the board, coating, printing process and manufacturing equipment."
          ),
          h3("What about dark colours and scuffing?"),
          p(
            "Dark printed areas can make surface marks more noticeable, particularly on packaging that experiences frequent handling."
          ),
          p(
            "Matte and gloss finishes may help protect the printed surface, but they can also change the appearance and recyclability of the finished packaging."
          ),
          p("Before selecting a finish, consider:"),
          ul(
            "How frequently customers will handle the box.",
            "Whether the package will be shipped or displayed in-store.",
            "Whether the artwork contains large solid-colour areas.",
            "Whether the finish is compatible with the selected material.",
            "How the completed packaging can be recovered or recycled."
          ),
          p(
            "A finish should improve the packaging without creating unnecessary complexity."
          ),
        ],
      },
      {
        heading: "7. Food-Grade Packaging Materials and Australian Requirements",
        blocks: [
          p(
            "Food packaging requires more consideration than ordinary retail packaging. The material must be suitable for the type of food, the conditions in which it will be stored and the length of time it will remain in contact with the food."
          ),
          p(
            "A paperboard carton that works for a dry bakery product may not be appropriate for oily takeaway food."
          ),
          h3("What does food-grade packaging mean?"),
          p(
            "Food-grade packaging refers to material that is suitable for its intended food-contact application and does not compromise food safety."
          ),
          p(
            "In Australia, food businesses must follow the relevant requirements of the Australia New Zealand Food Standards Code."
          ),
          p("Under Standard 3.2.2, food businesses must:"),
          ul(
            "Use packaging material that is fit for its intended purpose.",
            "Ensure packaging is not likely to contaminate food.",
            "Prevent contamination during the packaging process."
          ),
          p(
            "Food Standards Australia New Zealand (FSANZ) also identifies factors that can affect packaging suitability, including food type, contact duration, temperature, humidity and whether the food will be heated or frozen in its packaging."
          ),
          h3("Choosing paperboard for food packaging"),
          p("Different food products require different packaging properties."),
          table(
            [
              "Food product",
              "Potential material",
              "Important consideration",
            ],
            [
              [
                "Bakery products",
                "Food-suitable paperboard",
                "Grease and moisture resistance",
              ],
              [
                "Burgers and sandwiches",
                "Food-suitable grease-resistant paper",
                "Direct food contact and grease migration",
              ],
              [
                "Cakes",
                "Food-suitable cartons and liners",
                "Moisture, handling and product support",
              ],
              [
                "Dry food products",
                "Suitable paperboard cartons",
                "Contamination protection",
              ],
              [
                "Takeaway meals",
                "Food-suitable board and liners",
                "Temperature, moisture and oil exposure",
              ],
            ]
          ),
          p(
            "A supplier should be able to provide documentation confirming that the material is appropriate for the intended application."
          ),
          h3("Greaseproof paper without PFAS"),
          p(
            "Some grease-resistant paper products use chemical treatments to improve their resistance to oil and grease."
          ),
          p(
            "If your business wants to avoid intentionally added PFAS, ask the manufacturer for written confirmation about the composition of the material and any relevant testing."
          ),
          p(
            "Do not assume that a paper product is PFAS-free simply because it is labelled natural, kraft or greaseproof."
          ),
          p(
            "Likewise, a PFAS-free claim should be supported by appropriate evidence rather than a general marketing statement."
          ),
          h3("What does Australian Standard 3.2.2 mean for packaging?"),
          p(
            "Standard 3.2.2 is part of Australia's food safety requirements. It covers food handling practices, including packaging."
          ),
          p(
            "For packaging businesses and food brands, the practical takeaway is straightforward: select materials according to their intended use and obtain appropriate supplier assurance."
          ),
          p(
            "For example, packaging designed for dry biscuits should not automatically be used for hot, oily food."
          ),
          p(
            "Food businesses should also store packaging in clean conditions and protect it from contamination before use."
          ),
        ],
      },
      {
        heading: "8. How Sustainable Is Each Packaging Material?",
        blocks: [
          p(
            "Packaging sustainability depends on more than the raw material. The amount of material used, the manufacturing process, printing, coatings, transportation and end-of-life recovery all contribute to its overall environmental impact."
          ),
          p(
            "Paper-based packaging can offer useful recovery options, but not every paper-based product is equally recyclable."
          ),
          h3("How recyclable are different packaging materials?"),
          table(
            ["Material", "General recovery considerations"],
            [
              [
                "Corrugated cardboard",
                "Generally suitable for paper and cardboard recycling when clean and accepted locally",
              ],
              [
                "Uncoated paperboard",
                "Generally suitable for paper recycling, subject to local acceptance",
              ],
              [
                "Rigid greyboard",
                "Depends on wrapping paper, adhesives and attached components",
              ],
              [
                "Kraft paper bags",
                "Depends on coatings, handles and local collection requirements",
              ],
              [
                "Laminated paper bags",
                "More difficult to recover when materials cannot be separated",
              ],
              [
                "Foil-finished packaging",
                "Depends on the foil application and overall packaging construction",
              ],
              [
                "Tissue paper",
                "Depends on fibre quality, contamination and local recycling acceptance",
              ],
            ]
          ),
          p(
            "Australia's packaging recovery guidance emphasises designing fibre-based packaging for recovery and reducing unnecessary material use. APCO's fibre-based packaging guidance provides further information for businesses designing paper and paperboard packaging for Australian households."
          ),
          h3("Is laminated packaging recyclable?"),
          p(
            "Lamination adds a plastic film or another coating to the paper surface."
          ),
          p(
            "Although this can improve appearance and provide additional surface protection, it may make the packaging more difficult to recycle through conventional paper recovery systems."
          ),
          p(
            "The exact outcome depends on the construction and available recycling infrastructure."
          ),
          p(
            "If recyclability is a priority, discuss uncoated finishes and alternative printing treatments with your manufacturer before approving the packaging."
          ),
          h3("What is recycled content?"),
          p(
            "Recycled content refers to material that has been recovered from a previous manufacturing or product-use process and incorporated into a new product."
          ),
          p("However, businesses should distinguish between:"),
          ul(
            "Pre-consumer recycled material.",
            "Post-consumer recycled material.",
            "Virgin fibre.",
            "A mixture of recycled and virgin material."
          ),
          p(
            "Ask your packaging supplier for documentation showing the actual recycled content percentage rather than relying on general statements."
          ),
          h3("What does FSC certification mean?"),
          p(
            "The Forest Stewardship Council (FSC) certification system relates to responsible forest management and the traceability of certified forest-based materials through the supply chain."
          ),
          p(
            "If your packaging supplier offers FSC-certified paper or board, ask which product certification applies and whether the certification can be supported by the appropriate documentation."
          ),
          p(
            "Do not describe all paper packaging as FSC-certified simply because the material is paper-based."
          ),
          h3("Can you claim that your packaging is environmentally friendly?"),
          p(
            "Australian businesses need to take care when making environmental claims."
          ),
          p(
            "The Australian Competition and Consumer Commission (ACCC) advises businesses to ensure environmental claims are accurate, specific and supported by evidence."
          ),
          p(
            "For example, claiming that an entire package is recyclable may create a misleading impression if its coating, adhesive or other components cannot be recovered through the stated recycling system."
          ),
          p(
            "A more responsible approach is to explain the specific material or component that has an environmental attribute."
          ),
          p(
            "Businesses can also consult APCO's Sustainable Packaging Guidelines when reviewing their packaging designs."
          ),
        ],
      },
      {
        heading: "9. How to Choose the Right Packaging Material for Your Product",
        blocks: [
          p(
            "The best material depends on the product's physical characteristics, its intended use and how it will reach the customer."
          ),
          p(
            "A lightweight product sold in a retail store has different requirements from a glass candle shipped across Australia."
          ),
          p(
            "The following table provides a starting point for selecting a suitable construction."
          ),
          h3("Packaging material selection guide"),
          table(
            [
              "Product",
              "Weight and fragility",
              "Shipping requirements",
              "Suggested material",
            ],
            [
              [
                "Apparel",
                "Light, not fragile",
                "Courier or retail",
                "E-flute mailer or paperboard carton",
              ],
              [
                "Cosmetics",
                "Light, generally not fragile",
                "Retail or courier",
                "Paperboard carton",
              ],
              [
                "Small gifts",
                "Light to moderate",
                "Depends on product",
                "Paperboard or E-flute",
              ],
              [
                "Candles",
                "Moderate, potentially fragile",
                "Courier",
                "B-flute with suitable insert",
              ],
              [
                "Glass jars",
                "Fragile",
                "Courier",
                "Corrugated board with protective insert",
              ],
              [
                "Fragrance",
                "Light, high-value",
                "Retail or courier",
                "Rigid box or protective mailer",
              ],
              [
                "Takeaway food",
                "Light, potentially greasy",
                "Food service",
                "Food-suitable paperboard or greaseproof paper",
              ],
              [
                "Retail shelf products",
                "Varies",
                "Retail distribution",
                "SBS paperboard",
              ],
            ]
          ),
          p(
            "These recommendations are starting points rather than guaranteed specifications. The product's dimensions, weight distribution, fragility and shipping conditions must be considered before production."
          ),
          h3("Three questions to ask before selecting packaging"),
          h3("1. How heavy is your product?"),
          p(
            "Start with the actual packed product weight, not just the weight of the product itself."
          ),
          p(
            "If your packaging will contain multiple items, calculate their combined weight and consider how that weight will be distributed inside the box."
          ),
          h3("2. How fragile is your product?"),
          p(
            "A lightweight glass product can require more protection than a heavier but durable product."
          ),
          p(
            "Consider whether the product needs an insert, divider, cushioning or a separate protective layer."
          ),
          h3("3. How far will your packaging travel?"),
          p(
            "Packaging for local retail distribution may not need the same construction as a parcel travelling between Australian states."
          ),
          p("Consider:"),
          ul(
            "Courier handling.",
            "Storage conditions.",
            "Stacking during transportation.",
            "Moisture exposure.",
            "The number of handling stages."
          ),
          h3("Folding carton vs mailer box vs rigid box"),
          p("These three packaging styles serve different purposes."),
          table(
            ["Feature", "Folding carton", "Mailer box", "Rigid box"],
            [
              [
                "Main material",
                "Paperboard",
                "Corrugated board",
                "Rigid greyboard",
              ],
              [
                "Main purpose",
                "Product presentation",
                "Shipping and presentation",
                "Premium presentation",
              ],
              [
                "Structure",
                "Folded and assembled",
                "Folded corrugated construction",
                "Solid wrapped construction",
              ],
              [
                "Storage",
                "Usually supplied flat",
                "Usually supplied flat",
                "Depends on design",
              ],
              [
                "Typical applications",
                "Cosmetics and retail",
                "E-commerce and gifts",
                "Fragrance and luxury gifts",
              ],
              [
                "Relative cost",
                "Generally lower",
                "Depends on board and design",
                "Generally higher",
              ],
            ]
          ),
          p(
            "The right choice is the one that meets the product's protection and presentation requirements without adding unnecessary material or cost."
          ),
        ],
      },
      {
        heading: "10. How Packaging Material Affects the Price",
        blocks: [
          p(
            "Material selection has a direct influence on custom packaging costs. However, the board itself is only one part of the total manufacturing price."
          ),
          p(
            "Two boxes made from similar materials can have very different prices because of their dimensions, printing, finishing and production requirements."
          ),
          h3("Five factors that influence packaging prices"),
          h3("1. Material selection"),
          p(
            "Paperboard, corrugated board and rigid greyboard have different manufacturing requirements."
          ),
          p(
            "A simple folding carton generally requires fewer production steps than a wrapped rigid box."
          ),
          h3("2. Box dimensions"),
          p(
            "Larger boxes require more material. Their dimensions can also affect cutting layouts, material wastage and shipping volume."
          ),
          h3("3. Printing requirements"),
          p(
            "A basic one-colour design may cost less than a complex, full-colour design requiring additional printing operations."
          ),
          h3("4. Additional finishes"),
          p(
            "Lamination, foil stamping, embossing and special coatings can increase production costs."
          ),
          h3("5. Order quantity"),
          p(
            "Manufacturing setup costs are distributed across the order quantity."
          ),
          p(
            "As a result, larger production runs often have a lower per-unit price than smaller orders."
          ),
          h3("Custom packaging price comparison"),
          p(
            "The following figures are the starting prices supplied in your Australian Custom Boxes project outline."
          ),
          table(
            [
              "Packaging type",
              "Price at 50 units",
              "Price at 1,000+ units",
            ],
            [
              ["Tuck box", "$2.90", "$0.55"],
              ["Mailer box", "$6.50", "$1.65"],
              ["Mailer box with insert", "$7.90", "$2.45"],
              ["Magnetic rigid box", "$16.50", "$5.50"],
              ["Kraft paper bag", "Not supplied", "$0.95"],
              ["Luxury laminated paper bag", "Not supplied", "$2.20"],
            ]
          ),
          note(
            "Prices are indicative project-supplied figures in AUD per unit. They are not verified live quotations or material-only prices. Confirm current pricing, GST treatment, printing specifications, delivery and other inclusions before publication."
          ),
          h3("Why do prices decrease at higher quantities?"),
          p("Consider a tuck box:"),
          ul(
            "At 50 units, the supplied starting price is $2.90 each.",
            "At 1,000 or more units, the supplied starting price is $0.55 each."
          ),
          p(
            "The per-unit difference is substantial because fixed production costs can be spread across a larger order."
          ),
          p(
            "However, increasing the quantity is only worthwhile when your business can use the additional packaging."
          ),
          p(
            "Ordering too much can create storage costs, tie up working capital and leave you with packaging that no longer matches your product or branding."
          ),
          h3("Is corrugated packaging more expensive than paperboard?"),
          p("It depends on the design."),
          p(
            "A basic paperboard folding carton may cost less than a printed corrugated mailer because the two products have different structures and manufacturing requirements."
          ),
          p(
            "However, a large or premium paperboard carton with multiple finishing operations may cost more than a simple corrugated box."
          ),
          p(
            "The fairest comparison is between complete packaging specifications with the same quantity, dimensions, printing requirements and delivery conditions."
          ),
          h3("How can you get an accurate custom packaging quote?"),
          p("Before requesting a quote, prepare the following information:"),
          ul(
            "Product dimensions (length, width and height).",
            "Product weight.",
            "Preferred packaging style.",
            "Required quantity.",
            "Printing artwork or branding requirements.",
            "Preferred material or finish.",
            "Whether the packaging will be shipped or used for retail display."
          ),
          p(
            "If you are unsure about the board, provide the product details and ask your packaging manufacturer to recommend a suitable construction."
          ),
        ],
      },
      {
        heading: "11. Common Packaging Material Mistakes to Avoid",
        blocks: [
          p(
            "Selecting packaging based only on appearance or price can create problems during manufacturing, storage and delivery."
          ),
          p("These are five common mistakes worth avoiding."),
          h3("1. Choosing a thicker board than necessary"),
          p("Heavier material does not automatically mean better packaging."),
          p(
            "Overbuilding a box can increase material consumption, finished dimensions and production costs without providing a meaningful improvement in protection."
          ),
          p(
            "Choose a board specification based on actual product requirements."
          ),
          h3("2. Using kraft when exact brand colours matter"),
          p("Kraft board has a brown background that affects colour reproduction."),
          p(
            "If your branding relies on accurate colour matching, request a printed sample or consider white SBS board."
          ),
          h3("3. Selecting the material before measuring the product"),
          p(
            "Packaging dimensions should be based on the actual product and any internal components."
          ),
          p(
            "Measure the product first, then allow appropriate clearance for inserts, cushioning and assembly."
          ),
          p(
            "Incorrect measurements can result in packaging that is too tight or allows excessive product movement."
          ),
          h3("4. Skipping the printed sample"),
          p(
            "A digital artwork proof cannot always show how the finished design will look on the actual board."
          ),
          p("A physical sample helps you evaluate:"),
          ul(
            "Colour reproduction.",
            "Board thickness.",
            "Structural rigidity.",
            "Folding and assembly.",
            "Surface finish.",
            "Product fit."
          ),
          p(
            "For larger orders, approving a physical sample before bulk production can help reduce avoidable errors."
          ),
          h3("5. Adding finishes without considering recyclability"),
          p(
            "Lamination, foil and other decorative treatments can affect packaging recovery."
          ),
          p(
            "If sustainability is part of your brand positioning, discuss these finishes with your supplier before making environmental claims."
          ),
        ],
      },
      {
        heading: "12. When Should You Avoid Each Packaging Material?",
        blocks: [
          p(
            "Every material has limitations. Understanding them makes it easier to select packaging that performs as expected."
          ),
          table(
            ["Material", "When to reconsider it"],
            [
              [
                "Paperboard",
                "When a product needs substantial cushioning or protection during demanding shipping conditions",
              ],
              [
                "E-flute corrugated",
                "When the product requires stronger protection than the selected board and box design can provide",
              ],
              [
                "B-flute corrugated",
                "When a thinner construction would meet the requirements and reduce unnecessary material use",
              ],
              [
                "Double-wall corrugated",
                "When the product is lightweight and does not need the additional structural support",
              ],
              [
                "Rigid greyboard",
                "When cost, storage space and shipping efficiency matter more than premium presentation",
              ],
              [
                "Kraft paper",
                "When precise colour reproduction or a white printed background is essential",
              ],
              [
                "Laminated paper",
                "When straightforward fibre recovery is a major packaging requirement",
              ],
            ]
          ),
          p("There is no single best packaging material for every business."),
          p(
            "A good specification balances product protection, presentation, manufacturing cost and end-of-life considerations."
          ),
        ],
      },
    ],
    faqs: [
      {
        question: "1. What is the strongest packaging material for shipping?",
        answer:
          "Corrugated board is generally a suitable choice for shipping because its fluted construction provides structural support and cushioning. Double-wall corrugated board can provide additional rigidity for heavier or more demanding applications. However, the strongest option depends on board grade, box dimensions, product weight and handling conditions.",
      },
      {
        question: "2. What is the difference between E-flute and B-flute?",
        answer:
          "E-flute is thinner, generally around 1.1 to 1.6 mm, and is commonly used for printed mailers and lightweight packaging. B-flute is thicker, generally around 2.5 to 3 mm, and provides a different level of structural support. The right option depends on the product and shipping requirements.",
      },
      {
        question: "3. Is kraft board cheaper than white board?",
        answer:
          "Not necessarily. Kraft and white paperboard have different compositions, grades and manufacturing costs. The final price depends on board specifications, printing, quantity, dimensions and finishing. Requesting quotes for both materials using the same box design is the best way to compare costs.",
      },
      {
        question:
          "4. What is the best packaging material for glass jars or candles?",
        answer:
          "Corrugated board with a properly designed internal insert is a practical starting point for shipping glass jars and candles. B-flute may suit many applications, while more demanding shipments may require stronger constructions. The insert should prevent movement and protect the product against impacts.",
      },
      {
        question:
          "5. Can I get samples of different packaging boards before ordering?",
        answer:
          "Ask your packaging manufacturer whether material samples or printed prototypes are available. Comparing actual samples helps you assess thickness, stiffness, surface texture, colour reproduction and overall appearance. A physical prototype is particularly useful before committing to a large production order.",
      },
    ],
    conclusion: {
      heading: "Choose the Right Material for Your Custom Packaging",
      paragraphs: [
        "The right packaging material should protect your product, represent your brand and fit your budget.",
        "Whether you need paperboard folding cartons, corrugated mailer boxes, premium rigid packaging or custom kraft paper bags, start by identifying your product's dimensions, weight and intended use.",
        "At Australian Custom Boxes, you can explore packaging options across these material families and discuss the construction that suits your requirements.",
      ],
      ctaTitle: "Ready to plan your packaging?",
      ctaText:
        "Send us your product dimensions, weight and required quantity to request a custom packaging quote. You can also ask about printed samples before approving your bulk order.",
      ctaLabel: "Request a packaging quote",
      ctaHref: "/get-a-quote",
    },
  },
  {
    slug: "kraft-vs-white-board",
    category: "Material Guides",
    title: "Kraft vs White Board: How Your Colours Will Really Print",
    seoTitle: "Kraft vs White Board: Which Is Better for Printing?",
    metaDescription:
      "Compare kraft vs white board for custom packaging. Learn how each affects print colours, white ink, logo design and the final appearance of your boxes.",
    excerpt:
      "Compare kraft and white board by colour accuracy, white ink, logo design and finish, so your packaging prints the way you expect.",
    featuredImage: "/images/blog/kraft-vs-white-board.webp",
    keyTakeaways: [
      "White board is the more predictable choice for bright, accurate brand colours, pastels, photographs and detailed logos.",
      "Kraft board suits a natural brown finish and designs that use bold, dark colours or a simple logo.",
      "Most CMYK inks are not fully opaque, so the brown kraft surface makes many colours look darker, warmer or less saturated.",
      "Standard CMYK printing does not include white ink. On kraft, white areas show the brown board unless an opaque white process is used.",
      "Board colour does not determine box strength or price. Compare quotes and printed samples on both materials before ordering.",
    ],
    introduction: [
      "Choose white board when your brand colours need to look bright and accurate, especially if your artwork includes pastels, photographs or light-coloured logos. Choose kraft board when you want a natural brown finish and your design uses bold, dark colours or a simple logo.",
      "The difference matters because the same artwork can look noticeably different on each surface. A colour that looks vibrant on your screen may become muted or almost disappear when printed on brown kraft. This guide is part of our packaging materials guide, helping Australian brands choose packaging materials with fewer surprises after production.",
    ],
    sections: [
      {
        heading: "1. What is the difference between kraft and white board?",
        blocks: [
          p(
            "The main difference is the colour and surface of the material that receives the ink."
          ),
          p(
            "White board has a white outer surface, which may be coated, uncoated or bleached depending on the board grade. It provides a neutral-looking base that helps printed colours appear brighter and closer to the intended artwork."
          ),
          p(
            "Kraft board has a natural brown appearance, generally associated with unbleached paper fibres. It gives packaging a more understated, textured look and changes how printed colours appear."
          ),
          p(
            "The term kraft can refer to several packaging materials, including kraft paperboard, brown corrugated liners and kraft paper used for bags. They are not interchangeable specifications. Always confirm the exact material and outer surface with your packaging supplier."
          ),
          p(
            "Some products also use a brown outer layer with a lighter inner surface, or a white outer liner over a corrugated core. If the inside and outside appearance matters, specify both when requesting a quote."
          ),
        ],
      },
      {
        heading: "2. White board: Better for bright and accurate brand colours",
        blocks: [
          p(
            "White board is usually the more predictable option when your packaging design depends on colour reproduction."
          ),
          p(
            "Because the surface is white, it does not introduce the same brown tint that affects printing on kraft. CMYK colours can therefore appear brighter, cleaner and closer to the intended design."
          ),
          p("White board is particularly suitable for:"),
          ul(
            "Pastel colours: Light pink, pale blue, lavender and soft beige.",
            "Bright brand colours: Colours that need to stand out clearly.",
            "Photographs and gradients: Artwork with multiple tones and subtle transitions.",
            "Detailed logos: Fine text, small graphics and more complex designs.",
            "Colour-sensitive branding: Packaging where visual consistency across product ranges matters."
          ),
          p(
            "For example, a skincare brand using pale pink and white artwork may find white board a better starting point than brown kraft. The lighter surface gives those colours more visibility."
          ),
          p(
            "There is one practical consideration: white surfaces can make dirt, handling marks and certain scuffs more noticeable. Large areas of dark solid printing can also show rubbing or edge wear during handling and transport, depending on the ink, coating and finish."
          ),
          p(
            "If your design relies on exact brand colours, ask for a printed proof or sample on the actual white board rather than approving it from a screen mock-up alone."
          ),
        ],
      },
      {
        heading: "3. Kraft board: Better for natural-looking, simple designs",
        blocks: [
          p(
            "Kraft board is popular with brands that want the packaging material itself to contribute to the visual identity."
          ),
          p(
            "Its brown surface creates a natural, understated appearance. Instead of covering the entire box with colour, a brand can use the kraft background as part of the design."
          ),
          p("Kraft is often a good fit for:"),
          ul(
            "Coffee, bakery and food brands.",
            "Candles, soap and handmade products.",
            "Brands using earthy colours and minimal graphics.",
            "Packaging with one or two strong print colours.",
            "Businesses that prefer a natural-looking, uncoated finish."
          ),
          p(
            "Dark colours such as black, deep navy, forest green and burgundy generally provide better contrast against brown kraft than pale shades."
          ),
          p(
            "Kraft can also make minor marks less noticeable than they would be on a bright white surface. However, this does not make every kraft board scuff-proof or more durable. Surface texture, ink, coating and handling all affect the final result."
          ),
          p(
            "If your design needs a large photograph, soft gradients or several light colours, kraft may create limitations that are better avoided by choosing white board."
          ),
        ],
      },
      {
        heading: "4. Why do colours look different when printed on kraft?",
        blocks: [
          p(
            "The reason is straightforward: most CMYK printing inks are not fully opaque."
          ),
          p(
            "CMYK stands for cyan, magenta, yellow and black. These inks combine to create the colours in your artwork. When they are printed on a white surface, the white board provides a relatively neutral background."
          ),
          p(
            "On brown kraft, the underlying material remains visible through the ink. The brown surface influences the final colour, making many printed shades look darker, warmer or less saturated."
          ),
          p(
            "This is why the same artwork can produce different results on white and kraft board."
          ),
          h3("How different colours behave on kraft"),
          table(
            ["Artwork colour", "Likely result on brown kraft"],
            [
              ["Pastel pink and pale blue", "Can become muted or difficult to see"],
              ["Yellow and light grey", "May lose contrast against the brown"],
              ["Mid-tone red and blue", "Often appear darker and warmer"],
              ["Black and deep navy", "Usually provide strong contrast"],
              ["Forest green and burgundy", "Often suit the natural brown background"],
              ["White", "Shows the brown board unless opaque white ink is printed"],
            ]
          ),
          p(
            "These are general expectations, not guaranteed colour results. The exact appearance depends on the kraft shade, surface, ink system, print method and artwork."
          ),
        ],
      },
      {
        heading: "5. Kraft vs white board: Which is better for your packaging?",
        blocks: [
          table(
            ["Comparison", "White board", "Kraft board"],
            [
              ["Colour accuracy", "Better for bright, predictable colours", "Colours are influenced by the brown base"],
              ["Pastel colours", "Generally reproduce more clearly", "Can appear muted or disappear"],
              ["Dark colours", "Print clearly, subject to the process", "Usually provide strong contrast"],
              ["White artwork", "Unprinted areas can appear white", "Unprinted areas show brown"],
              ["Photographs", "Generally better suited", "Can look darker and less detailed"],
              ["Overall appearance", "Clean, bright and modern", "Natural, earthy and understated"],
              ["Surface marks", "Some marks can be more visible", "Brown surface can make some marks less noticeable"],
              ["Best suited to", "Beauty, retail, gifts and colour-led branding", "Coffee, bakery, candles and minimal designs"],
            ]
          ),
          note(
            "Quick answer: Choose white board for colour accuracy and detailed artwork. Choose kraft board when you want a brown natural-looking surface and your design works with darker, simpler colours."
          ),
          p(
            "One important distinction: board colour does not determine box strength. Strength depends on the board construction, liners, flute and other material specifications. If you are choosing a corrugated mailer, compare its flute separately in our guide to E-flute vs B-flute."
          ),
        ],
      },
      {
        heading: "6. Can you print white ink on kraft boxes?",
        blocks: [
          p(
            "Yes, white ink can be printed on kraft using suitable printing processes and equipment. However, it is not available through every digital printing service."
          ),
          p(
            "This distinction matters because standard four-colour CMYK printing does not include white ink. In a CMYK-only process, white areas in the artwork are usually treated as unprinted spaces."
          ),
          p(
            "On white board, those spaces reveal the white surface. On brown kraft, they reveal the brown material instead."
          ),
          p("There are three practical options:"),
          {
            type: "list",
            ordered: true,
            items: [
              "Choose white board: The simplest option when your design depends on white areas or bright colours.",
              "Redesign around the kraft surface: Use the brown material as part of your colour palette and replace light artwork with darker, high-contrast elements.",
              "Ask about opaque white printing: Depending on the equipment, material and production quantity, a supplier may offer screen printing or another suitable process that can apply white ink.",
            ],
          },
          p(
            "Do not assume that a printer offering full-colour digital printing can also print white. Ask which process is available, whether a white underlayer is possible and whether it changes the minimum order or price."
          ),
        ],
      },
      {
        heading: "7. How to design a logo for kraft packaging",
        blocks: [
          p(
            "A logo that works on a white background may not work equally well on kraft. The brown surface changes the contrast and visibility of the artwork, so the design should be prepared for the material."
          ),
          p("Use these practical guidelines:"),
          ul(
            "Choose darker colours. Black, deep navy, dark green and burgundy are useful starting points because they contrast more clearly with brown.",
            "Keep the design simple. A strong logo with one or two colours often looks more effective than a complex design with many small elements.",
            "Avoid relying on pale details. Thin white lines, light grey text and pastel elements can become difficult to see.",
            "Use the kraft surface as part of the palette. Leaving areas of the board unprinted can create a deliberate, minimal look.",
            "Check small text and fine lines. Details that look clear on a computer screen may lose visibility on a textured or absorbent surface."
          ),
          p(
            "If your branding uses a white logo, do not simply upload the artwork and assume the printer will reproduce it in white. Confirm the available white-ink process first."
          ),
        ],
      },
      {
        heading: "8. How to choose between kraft and white board",
        blocks: [
          p("Use these three questions before selecting your packaging material."),
          h3("1. Do your brand colours need to match closely?"),
          p(
            "If your packaging uses specific brand colours, pastels, gradients or photographs, start with white board. It offers a more neutral base for colour reproduction."
          ),
          h3("2. Does your logo use white or other light colours?"),
          p(
            "White board is generally the simpler option. Kraft can still work, but you may need a darker logo variation or a suitable white-ink printing process."
          ),
          h3("3. Does your brand suit a natural brown finish?"),
          p(
            "If your design uses dark colours, simple graphics and an earthy visual identity, kraft may be the better choice."
          ),
          h3("Which board suits different products?"),
          table(
            ["Product or brand", "Suggested starting point", "Why"],
            [
              ["Skincare and cosmetics", "White board", "Supports light colours and detailed branding"],
              ["Fragrance and premium gifts", "White board or kraft", "Depends on the brand's visual direction"],
              ["Candles and handmade soap", "Either", "Both can work with suitable artwork"],
              ["Coffee and bakery", "Kraft", "Often complements a natural, understated look"],
              ["Subscription packaging", "White board", "Useful when consistent, colour-led branding matters"],
              ["Minimalist retail products", "Kraft", "Works well with simple, high-contrast designs"],
            ]
          ),
          p(
            "These are design recommendations, not fixed material rules. The right choice still depends on the artwork, packaging construction and print method."
          ),
          p(
            "You can also ask about a combination such as a kraft outer surface with a white insert or another white internal component. Confirm that the construction is available before using it as a design assumption."
          ),
        ],
      },
      {
        heading: "9. Does kraft board cost less than white board?",
        blocks: [
          p(
            "Not necessarily. Kraft is not automatically cheaper than white board, and the final price depends on more than the colour of the material."
          ),
          p("Factors that can affect a packaging quote include:"),
          ul(
            "Board grade and material specification.",
            "Box dimensions and construction.",
            "Print method and number of colours.",
            "Print coverage and artwork complexity.",
            "Coatings, lamination and other finishes.",
            "Order quantity and production setup."
          ),
          p(
            "For example, our current pricing lists white mailer boxes from $1.65 per unit at 1,000+ units. It does not include a directly comparable kraft mailer price, so there is no sound basis for claiming that either board colour is cheaper."
          ),
          p(
            "Our current pricing also lists kraft paper bags at $0.95 per unit and luxury laminated paper bags at $2.20 per unit at 1,000+ units. These are different constructions and finishes, so the difference should not be attributed to kraft versus white colour alone."
          ),
        ],
      },
      {
        heading: "10. Mistakes to avoid when choosing kraft or white",
        blocks: [
          ul(
            "Approving colours from a screen mock-up alone. A digital mock-up helps you check layout, but it cannot reliably show how ink will look on the final physical board.",
            "Choosing kraft for a pastel-heavy design. Light shades can lose visibility against the brown surface.",
            "Assuming white areas will print white. In a CMYK-only process, unprinted areas reveal the board underneath.",
            "Expecting Pantone colours to match automatically. A colour reference does not remove the influence of the substrate or guarantee a match across different printing processes.",
            "Ignoring the actual board specification. Kraft paperboard, kraft corrugated liner and kraft bag paper are different materials. Confirm what will be used.",
            "Ordering a large quantity without checking a physical sample. A sample helps identify colour, contrast and surface issues before approving a full production run."
          ),
        ],
      },
      {
        heading: "11. When should you avoid each board?",
        blocks: [
          p(
            "Avoid white board when the main design goal is an exposed natural brown surface, or when a large amount of visible handling wear would undermine the intended appearance."
          ),
          p(
            "Avoid kraft board when accurate light colours, white artwork, detailed photographs or close brand-colour matching are essential and the required printing process is unavailable."
          ),
          p(
            "Neither material is universally better. The right choice is the one that supports the design and can be reproduced consistently using the supplier's actual production process."
          ),
        ],
      },
    ],
    faqs: [
      {
        question: "1. Can you print white on kraft paper or boxes?",
        answer:
          "Yes, but the printer needs a suitable process that supports opaque white ink. Standard CMYK-only digital printing does not include white, so unprinted areas show the brown kraft surface. Ask your supplier about white-ink availability, minimum quantities and sample options before approving artwork.",
      },
      {
        question: "2. Why do my colours look darker on kraft?",
        answer:
          "Most CMYK inks are partly transparent, allowing the brown kraft surface to influence the printed colour. This makes many shades appear darker, warmer and less saturated than they would on white board. Pale colours are usually affected more noticeably than dark, bold colours.",
      },
      {
        question: "3. Is kraft cheaper than white board?",
        answer:
          "Not always. The price depends on the board grade, dimensions, construction, printing method, finishes and order quantity. A reliable comparison requires quotes for the same box design, size, print coverage and quantity on both materials.",
      },
      {
        question: "4. Which is better for a logo, kraft or white?",
        answer:
          "White board is generally better for detailed, colourful or light-coloured logos. Kraft is a good option for simple designs using dark, high-contrast colours. A white logo can also work on kraft if the supplier offers a suitable opaque white-ink printing process.",
      },
      {
        question: "5. Can I get printed samples on both kraft and white before ordering?",
        answer:
          "Ask your packaging supplier whether printed samples or colour swatches are available for both materials. Comparing the same artwork on the actual board surfaces is more useful than relying only on a digital proof, particularly when brand-colour accuracy matters.",
      },
    ],
    conclusion: {
      heading: "Choose the right board before production",
      paragraphs: [
        "Your packaging should look as intended when it reaches your customer, not just on a computer screen. If you are deciding between kraft and white, compare the same logo and artwork on both surfaces before committing to a larger order.",
        "Request a printed sample: Ask to see your design on kraft and white board so you can compare the actual colours, contrast and finish.",
      ],
      ctaTitle: "Get a free mailer box quote",
      ctaText:
        "Share your box dimensions, quantity and artwork requirements to discuss the most suitable material and printing method.",
      ctaLabel: "Get a free quote",
      ctaHref: "/get-a-quote",
    },
  },
];

export function getBlogArticleBySlug(slug: string): BlogArticle | undefined {
  return blogArticles.find((article) => article.slug === slug);
}
