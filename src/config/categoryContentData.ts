export interface CategoryFaqItem {
  question: string;
  answer: string;
}

export interface CategoryTableData {
  headers: string[];
  rows: string[][];
}

export interface CategoryGuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  table?: CategoryTableData;
  /** Show the table after this many paragraphs (default: after all paragraphs and bullets). */
  tableAfter?: number;
}

export interface CategoryContentItem {
  slug: string;
  aliases: string[];
  title: string;
  metaTitle: string;
  metaDescription: string;
  heroDescription: string;
  atAGlance: string;
  heroImage: string;
  startingPrice: string;
  starting50Total: string;
  minOrder: string;
  leadTime: string;
  materialSummary: string;
  secondaryCta: {
    text: string;
    href: string;
  };
  guideSections: CategoryGuideSection[];
  faqs: CategoryFaqItem[];
}

export const CATEGORY_CONTENT_LIST: CategoryContentItem[] = [
  {
    "slug": "custom-mailer-boxes",
    "aliases": [
      "mailer-boxes"
    ],
    "title": "",
    "metaTitle": "Custom Mailer Boxes Australia, Printed & Sized to Fit",
    "metaDescription": "Custom printed mailer boxes in E or B flute, sized to cut Australia Post cubic weight. From 50 units, free dieline, proof and sample.",
    "heroDescription": "Custom mailer boxes from Australian Custom Boxes are printed corrugated boxes sized to fit your product. Choose E-flute or B-flute, white or kraft board, and full colour printing inside and out. Order from 50 boxes, with a free dieline, digital proof and printed sample.",
    "atAGlance": "Custom mailer boxes are printed E-flute or B-flute corrugated boxes in white or kraft, sized to your product to reduce Australia Post cubic weight. Made in Australia from 50 boxes.",
    "heroImage": "/images/category-hero/mailer-boxes-hero.webp",
    "startingPrice": "$1.65",
    "starting50Total": "$325.00",
    "minOrder": "50 units",
    "leadTime": "6–8 business days",
    "materialSummary": "E-flute (~1.6 mm) & B-flute (~3 mm) corrugated board in white or brown kraft",
    "secondaryCta": {
      "text": "Or explore rigid boxes",
      "href": "/custom-rigid-boxes"
    },
    "guideSections": [
      {
        "heading": "Custom Printed Mailer Boxes Sized to Your Product",
        "paragraphs": [
          "Most brands order their first mailer boxes too big. A box just 30 mm too tall can push every parcel into a higher Australia Post price band, and a loose product can move around and break on the way.",
          "We start with your product, not a stock size. We work out the smallest box that protects it, print your logo and colours in full colour, and send you a digital proof before anything is printed.",
          "From 50 boxes. Order a small first run of 50 to test your design before you buy in bulk.",
          "Sized for postage. We size to the millimetre and check the box against Australia Post cubic weight, so you don't pay to ship air.",
          "Two board strengths. E-flute (about 1.6 mm) for light, slim products. B-flute (about 3 mm) for heavier or fragile ones.",
          "Free dieline, digital proof and printed sample. You see where your artwork sits on every panel, and can hold a printed sample, before you pay for the run. You only cover sample shipping.",
          "6 to 8 business days. Production starts as soon as you approve your proof.",
          "Australia-wide delivery. Boxes arrive flat-packed and ready to fold.",
          "Send us your product size, weight and quantity. We reply with a price and a recommended box within 2 working hours."
        ]
      },
      {
        "heading": "Custom Mailer Box Styles and When to Use Each",
        "paragraphs": [
          "A mailer box is a one-piece corrugated box that folds into shape and locks shut without glue or tape. It is both the shipping box and the display box, which is why online and subscription brands use it so much.",
          "Pick a style based on how your product ships, not on looks alone.",
          "Roll End Tuck Front (RETF). The classic mailer. The front panel tucks into the base, and the side \"dust flaps\" fold inside. It is strong enough to post on its own and opens like a gift. Good for clothing, skincare, candles, books and subscription kits.",
          "RETF With Cherry Locks. The same box with two small tabs on the lid that click into slots, so the lid stays shut in transit. We suggest it for products over about 1 kg, or parcels that go through sorting machines.",
          "Tuck Top Mailer. A lighter build with a simple tuck lid, made from E-flute or heavy paperboard. Good for flat, light items like socks, prints or stationery. Not a good choice for heavy products.",
          "Mailer With Tear Strip. A perforated strip lets your customer open the box in one pull, with no knife. Handy for subscription boxes.",
          "Inserts are the cardstock or corrugated pieces that hold products still inside the box. A simple divider stops two bottles knocking together. A die-cut insert holds one product in a shaped cavity. If your product rattles when you shake a sample box, you need an insert."
        ]
      },
      {
        "heading": "Choose the Right Board for Corrugated Mailer Boxes",
        "paragraphs": [
          "Our rule is simple. If the product is light and won't break, go thinner. If it's heavy, fragile or travels a long way, go thicker. Thicker board costs more and makes the outside of the box bigger, so don't overbuild."
        ],
        "table": {
          "headers": [
            "Board",
            "Thickness",
            "Best For",
            "Watch Out For"
          ],
          "rows": [
            [
              "E-flute corrugated",
              "about 1.6 mm",
              "Clothing, cosmetics, small gifts, products under about 1 kg",
              "Can dent if heavy parcels sit on top"
            ],
            [
              "B-flute corrugated",
              "about 3 mm",
              "Glass jars, candles, heavier kits from about 1 to 5 kg",
              "Adds about 3 mm to each outside measurement"
            ],
            [
              "Double wall (E+B)",
              "about 4.5 mm",
              "Heavy or very fragile items, long-distance freight",
              "Higher cost per box and a bigger outside size"
            ],
            [
              "Paperboard (tuck-top mailer)",
              "350 to 400 gsm",
              "Very light, flat items like socks, prints, cards and samples",
              "Not for heavy or fragile products, or long trips without an outer satchel"
            ]
          ]
        }
      },
      {
        "heading": "Kraft Mailer Boxes or White Mailer Boxes",
        "paragraphs": [
          "White board gives the brightest, truest print. Use it when your brand colours must match, such as a set pink or navy.",
          "Kraft board comes in natural brown, white kraft and black kraft. Brown kraft looks earthy and hides scuffs well. The catch is that colours print darker and duller on brown, because the ink sits on top of the board colour. Most digital printers can't print white ink on kraft, so a white logo on kraft usually isn't possible. If your logo is mostly light colours, choose white board. Black kraft suits foil logos for a premium look.",
          "Still unsure? Order a free printed sample on each board (you only pay shipping). Holding them side by side settles it in a minute."
        ]
      },
      {
        "heading": "How Much Do Custom Printed Mailer Boxes Cost in Australia",
        "paragraphs": [
          "Price per box comes down to five things:",
          "To give you a feel for the market, we checked public price lists from Australian mailer box printers in November 2026. A small, digitally printed box in a run of 100 sat at around $2.50 to $5 each. Runs of 10 to 25 boxes often cost $12 to $40 or more per box. Above about 500 boxes, offset printing usually brings the unit price down further. Treat these as rough market ranges, not our prices, since size and print change everything.",
          "Our orders start at 50 boxes. Every Australian Custom Boxes quote includes GST and shows prices at two or three quantities, so you can see where the savings start."
        ],
        "tableAfter": 1,
        "table": {
          "headers": ["Cost factor", "How it changes your price per box"],
          "rows": [
            ["Quantity", "Matters most. Setup costs are shared across more boxes, so 500 boxes cost much less each than 50."],
            ["Box size", "More board means more cost."],
            ["Board type", "B-flute costs more than E-flute, and double wall costs more again."],
            ["Print coverage", "Outside-only printing is the cheapest. Printing inside as well adds cost, often a lot on short runs."],
            ["Extras", "Inserts, foil, soft-touch lamination and spot UV each add a setup step."]
          ]
        }
      },
      {
        "heading": "Size Your Mailer Boxes to Cut Australia Post Cubic Weight",
        "paragraphs": [
          "This is the part most packaging pages skip, and it's where small brands lose the most money.",
          "Australia Post charges on the higher of two numbers: your parcel's real weight, or its cubic weight. Cubic weight is the box's length x width x height in metres, multiplied by 250. A 400 x 300 x 200 mm box has a cubic weight of 6 kg (0.4 x 0.3 x 0.2 x 250), even if what's inside weighs 900 g. For non-contract sends, Australia Post says it generally doesn't apply cubic charges to parcels under 1 kg actual weight, but it can.",
          "So box height matters. A 300 x 220 x 100 mm mailer has a cubic weight of 1.65 kg. Drop the height to 70 mm and it falls to about 1.16 kg. If your product fits, that small change can move every order into a cheaper band.",
          "How we size custom mailer boxes:",
          "Measure your product at its longest, widest and tallest points, including any inner packaging.",
          "Add 3 to 5 mm on each side for clearance, and more if you use tissue paper or an insert.",
          "Those numbers are the inside size. The outside size is bigger by roughly two board thicknesses.",
          "We check the outside size against cubic weight and, if you like, against common satchel sizes.",
          "Always give us inside measurements. Mixing up inside and outside sizes is the most common reason a first order doesn't fit."
        ]
      },
      {
        "heading": "Printing Options for Branded Mailer Boxes",
        "paragraphs": [
          "Digital printing suits short runs and designs with lots of colours or photos. There are no printing plates, so setup stays low and you can change designs between orders. It's the usual choice under about 500 boxes.",
          "Offset printing suits bigger runs. The printed sheet is glued onto the corrugated board, giving sharp detail and accurate brand colours with Pantone (PMS) matching. Setup costs more, but the unit price drops fast as quantity goes up.",
          "Flexo printing prints straight onto the board with rubber plates. It's the cheapest option for very large runs of simple one or two colour designs, such as a logo on kraft.",
          "You can print the outside only, or the outside and inside. Inside printing is the reveal when your customer lifts the lid, so a message or pattern there gets seen. On short runs it can add a lot to the price, so ask for both prices in your quote."
        ]
      },
      {
        "heading": "Finishes for Custom Printed Mailer Boxes",
        "paragraphs": [
          "Matte or gloss lamination protects the print from scuffs. Dark boxes scuff easily in the post, so we recommend it on black or navy mailers.",
          "Soft-touch lamination feels velvety and suits beauty and gift brands.",
          "Foil stamping adds metallic gold, silver or rose gold, usually on a logo.",
          "Spot UV adds a shiny raised layer on one area, such as a logo on a matte box.",
          "Embossing pushes the logo up so you can feel it.",
          "Each finish needs its own tool or step, so it adds cost. One finish used well usually looks better than three."
        ]
      },
      {
        "heading": "Artwork Setup for Custom Mailer Box Printing",
        "paragraphs": [
          "You don't need to be a designer. We send a free dieline, which is a flat template of your box showing every panel, fold and cut line. Place your artwork on it, or send us your logo and colours and we'll lay it out.",
          "If you design it yourself, follow these rules:",
          "Add 3 mm bleed past every cut line so there are no white edges.",
          "Keep text and logos at least 3 mm inside fold and cut lines.",
          "Use CMYK colour mode, or give Pantone codes if colours must match exactly.",
          "Use images at 300 dpi at full size.",
          "Convert fonts to outlines, or send the font files.",
          "Send a vector PDF or AI file where you can.",
          "Large flat areas of dark colour can show small marks in digital print. If your design has big solid blocks, ask us which print method suits it.",
          "Before printing you'll get a free digital proof. Check spelling, barcodes and which panel is the top. Once you approve it, the job goes to production exactly as shown."
        ]
      },
      {
        "heading": "Eco-Friendly Mailer Boxes and Honest Green Claims",
        "paragraphs": [
          "Corrugated cardboard, often made with a high share of recycled fibre, is one of the easiest packaging materials to recycle in Australia. Mailer boxes go in most kerbside recycling bins when they're clean and flattened. Heavy plastic lamination or large foil areas can make recycling harder, so if recyclability matters most, choose an unlaminated box with water-based inks.",
          "Be careful what you print on the box. The ACCC expects green claims to be specific and backed by evidence. \"Eco-friendly\" on its own is vague. \"Recycle me: flatten and place in your kerbside bin\" is clearer and easier to prove. To print the FSC logo, the supply chain needs FSC chain-of-custody certification, and we don't hold that certification yet, so we can't supply FSC-labelled boxes. To use the Australasian Recycling Label (ARL), your business needs to be an APCO member. Plan these before your artwork is final."
        ]
      },
      {
        "heading": "How to Order Custom Mailer Boxes in Australia",
        "paragraphs": [
          "Quote. Tell us your product size, weight, quantity (from 50 boxes) and style. We send a quote with a recommended box within 2 working hours.",
          "Dieline. We send a free template sized to your product.",
          "Artwork. You send your design, or we lay it out for you.",
          "Proof. You check and approve a free digital proof. Want to hold one first? Printed samples are free, and you only pay shipping.",
          "Production. Printing, cutting and creasing take 6 to 8 business days after you approve the proof.",
          "Delivery. Boxes ship flat in cartons Australia-wide. Metro areas usually arrive sooner than regional areas and WA.",
          "Peak season, October to December, books up fast. If you need boxes for a Black Friday or Christmas launch, approve your proof at least four weeks ahead."
        ]
      },
      {
        "heading": "Which Brands Use Branded Mailer Boxes",
        "paragraphs": [
          "Mailer boxes suit online brands shipping direct to customers, subscription box companies that need the same colour every month, corporate and PR teams sending branded kits on a deadline, and agencies ordering for clients who need accurate dielines and Pantone matching.",
          "When a mailer box is the wrong choice, we'll say so. Items over about 10 kg usually need a regular shipping carton. A single lipstick on a retail shelf suits a paperboard folding carton (around 300 to 350 gsm) better than corrugated board."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What Is the Minimum Order for Custom Mailer Boxes?",
        "answer": "Our minimum is 50 boxes for every mailer style. Small runs cost more per box because setup costs are shared across fewer boxes, so ask for prices at two quantities and compare."
      },
      {
        "question": "How Long Do Custom Mailer Boxes Take in Australia?",
        "answer": "Production takes 6 to 8 business days after you approve your proof, then delivery time depends on where you are. Before October to December, plan at least four weeks ahead."
      },
      {
        "question": "What Size Mailer Box Do I Need?",
        "answer": "Measure your product's length, width and height, then add 3 to 5 mm on each side. That's your inside size. We check it against Australia Post cubic weight so you don't pay to ship empty space."
      },
      {
        "question": "Can You Print Inside Custom Printed Mailer Boxes?",
        "answer": "Yes. Inside printing is popular for thank-you messages and patterns under the lid. It adds cost, especially on small runs, so ask for prices with and without it."
      },
      {
        "question": "Can You Print White Ink on Kraft Mailer Boxes?",
        "answer": "Most digital printers can't print white on kraft, so white parts of your design show as brown. If your logo relies on white, choose white board."
      },
      {
        "question": "Are Corrugated Mailer Boxes Strong Enough to Ship Without an Outer Carton?",
        "answer": "Yes, for most products under about 5 kg. Use B-flute for glass or heavier items, and add an insert if the product can move. Very heavy or very fragile items may still need an outer carton."
      },
      {
        "question": "Are Eco-Friendly Mailer Boxes Recyclable in Australia?",
        "answer": "Corrugated mailers go in most kerbside recycling bins when clean and flattened. Heavy plastic lamination and large foil areas make recycling harder. Uncoated boxes with water-based ink are the simplest to recycle."
      },
      {
        "question": "Can I Get a Sample of My Branded Mailer Boxes First?",
        "answer": "Yes. Printed samples of your design are free, and you only pay shipping. Use one to check size, colour and fit before the full run."
      }
    ]
  },
  {
    "slug": "custom-food-boxes",
    "aliases": [
      "food-boxes"
    ],
    "title": "",
    "metaTitle": "Custom Food Boxes, Food-Grade & Printed | ACB Australia",
    "metaDescription": "Printed food boxes in food-grade paperboard or corrugated, grease-resistant with no added PFAS. Made in Australia from 50 units. Get a quote in 2 hours.",
    "heroDescription": "Custom food boxes from Australian Custom Boxes are made in Australia from food-grade paperboard, kraft or corrugated board, grease-resistant, and with no added PFAS. Burger, pizza, fry, coffee and tea boxes are sized to your menu and printed with your brand, from 50 units.",
    "atAGlance": "Custom food boxes are printed food-grade paperboard, kraft or corrugated boxes for takeaway, cafes and catering, grease-resistant with no added PFAS and fit for FSANZ Standard 3.2.2. Made in Australia from 50 units.",
    "heroImage": "/images/category-hero/food-boxes-hero.webp",
    "startingPrice": "$0.38",
    "starting50Total": "$95.00",
    "minOrder": "50 units",
    "leadTime": "6–8 business days",
    "materialSummary": "Food-grade SBS paperboard, kraft board, E/B-flute corrugated (no added PFAS)",
    "secondaryCta": {
      "text": "Explore custom bakery boxes",
      "href": "/custom-bakery-boxes"
    },
    "guideSections": [
      {
        "heading": "Custom Food Boxes That Hold Up on the Delivery Run",
        "paragraphs": [
          "It's 7.30 on a Friday night. Your burger leaves the pass hot, sits in a rider's bag for 20 minutes, and gets opened on a couch across town. By then the box has either kept the bun firm and the logo clean, or it's gone soft at the corners with a grease ring through the print. Your customer judges the meal by what they see when the lid opens.",
          "We build custom food boxes for that 20 minutes. We pick the board for the food, size the box to the portion and print your brand on the outside, with the food contact face left plain.",
          "From 50 units. Test a new box on one menu item before you commit to thousands.",
          "Food-grade board. Grease-resistant paperboard with no added PFAS, in white SBS or brown, white and black kraft.",
          "Corrugated where it counts. E-flute or B-flute for pizza and heavier meals.",
          "Free dieline, digital proof and printed sample. You only pay sample shipping.",
          "6 to 8 business days. Production starts when you approve your proof. Made in Australia, delivered Australia-wide.",
          "Send us your menu item, its size and your quantity. We reply with a recommended box and price within 2 working hours."
        ]
      },
      {
        "heading": "Which Custom Food Box Fits Your Menu",
        "paragraphs": [
          "Start with the food, not the box catalog. Hot and greasy, hot and steamy, cold and dry, or a retail shelf item: each one wants a different build.",
          "Hot takeaway. Choose custom burger boxes when you serve a stacked burger that needs a firm clamshell lid and a grease-resistant base for sauce. For deep-fried meals, printed fried chicken boxes suit pieces and family packs that throw off oil and steam, so they need a vent and a heavier board. If you sell chips as a side or street snack, custom French fry boxes give an open scoop shape that's easy to eat from one-handed. Pick branded pizza boxes for anything round, flat and heavy, because they're built in corrugated board that holds heat and stacks on a delivery bike.",
          "Cafe, food truck and catering. Custom sandwich boxes are the pick for cafes, food trucks and catering jobs packing wraps, toasties and rolls ahead of the lunch rush. When you need a sheet to wrap or line instead of a box, custom food paper puts your logo on the layer that touches the food and keeps grease off your box print.",
          "Events and gifting. For cinemas, school fetes and party stalls, custom popcorn boxes take a butter-coated snack without soaking through. Small treats at weddings and corporate events go in printed favour boxes, where print and finish matter more than grease resistance.",
          "Retail dry goods. Roasters selling beans, pods or drip bags should look at custom coffee boxes as the outer carton around a sealed inner bag. For loose leaf, sachets or gift sets, custom tea boxes give you a shelf-ready folding carton with room for brewing notes. And if you make treats or kibble for pets, custom dog food boxes cover both small treat cartons and corrugated boxes for heavier bags.",
          "Selling cakes, donuts or pastries? Those live in our custom bakery boxes range, which covers tall cakes and cupcake inserts."
        ]
      },
      {
        "heading": "Pick the Right Board for Your Food Packaging",
        "paragraphs": [
          "Our rule: paperboard for single portions and dry goods, corrugated once the food is heavy, wide or likely to be stacked.",
          "SBS (solid bleached sulphate) is a white paperboard made from bleached virgin fibre. It gives the brightest print and a clean white inside, which is why it's our default for food. Kraft paperboard comes in brown, white and black; brown hides grease spots better, but colours print darker on it and white ink usually isn't possible. Lighter cardstock is for inserts, dividers and sleeves, not the box that carries the meal."
        ],
        "table": {
          "headers": [
            "Food",
            "Board we'd start with",
            "Why"
          ],
          "rows": [
            [
              "Burgers, fries, popcorn, sandwiches",
              "Food-grade SBS paperboard, 300 to 350 gsm, or kraft paperboard",
              "Folds cleanly into clamshells and scoops, takes sharp print, grease-resistant"
            ],
            [
              "Fried chicken, loaded meal boxes",
              "350 gsm paperboard, or E-flute (about 1.6 mm) for family packs",
              "More oil and weight; the base must not sag when lifted"
            ],
            [
              "Pizza",
              "Corrugated E-flute (about 1.6 mm) or B-flute (about 3 mm)",
              "Flute holds heat, resists bending, stacks in a delivery bag"
            ],
            [
              "Coffee, tea, favours, dog treats",
              "SBS or kraft paperboard, 300 to 350 gsm",
              "Dry goods, shelf display, best print detail"
            ],
            [
              "Bulk dog food",
              "Corrugated B-flute",
              "Weight of the bag inside"
            ]
          ]
        }
      },
      {
        "heading": "Grease, Steam and Heat in Takeaway Food Boxes",
        "paragraphs": [
          "Most complaints about takeaway boxes are blamed on grease. Steam does as much damage. Hot food in a closed box releases moisture, it condenses on the cooler lid, and the board softens from the inside while the bun goes limp.",
          "Three fixes we use:",
          "Vent the lid on fried chicken, chips and pizza. Small die-cut vents let steam out without losing much heat. Burgers are the exception on short trips, where a closed box keeps the bun warmer; vent them if your delivery radius is long.",
          "Match grease resistance to the menu. Our food-grade paperboard is grease-resistant as standard. For very oily items, add a sheet of food paper underneath so oil pools on the paper, not the box.",
          "Size to the portion. A burger box with 20 mm of spare height lets the burger slide and smear sauce up the walls. Measure the food as served, then add about 5 mm.",
          "When not to use paperboard: wet foods with sauce or broth, like curries, noodles in soup and salads with dressing. These need a sealed container, and a printed box or sleeve can go around it."
        ]
      },
      {
        "heading": "FSANZ Standard 3.2.2 and Your Printed Food Boxes",
        "paragraphs": [
          "Food Standards Australia New Zealand (FSANZ) puts food packaging under Standard 3.2.2, clause 9. The duty sits with the food business. You must only use packaging that is fit for its intended purpose and not likely to contaminate the food. The food also must not become contaminated while you pack it. FSANZ also notes that chemicals can leach from some packaging, depending on the food, storage, heating and recycled content, and it suggests a food-safe inner liner where that's a risk. (We read the FSANZ food packaging page in November 2026; check it for changes.)",
          "What that means for your order:",
          "Ask your supplier for written assurance that the board is food-grade for your food type. FSANZ recommends exactly that.",
          "Keep ink on the outside. We print the outer faces and recommend leaving the food-contact face unprinted, or lining it with food paper.",
          "Don't microwave or reheat in a printed box unless the supplier has confirmed the board for heating.",
          "Your box also carries no allergen or ingredient panel on its own. If you sell packaged food at retail, plan the Food Standards Code labelling space into your dieline before artwork is final."
        ]
      },
      {
        "heading": "PFAS Rules for Food Packaging in Australia",
        "paragraphs": [
          "From 1 July 2025, three PFAS chemicals (PFOS, PFOA and PFHxS) are banned in Australia under Schedule 7 of the Industrial Chemicals Environmental Management Standard (IChEMS). The ban covers making, importing, exporting and using them, including in articles such as packaging, with limited exceptions for trace contamination. PFAS have long been used to make paper resist grease, which is why food packaging buyers ask about them.",
          "Our food boxes use food-grade paperboard with no added PFAS. No fluorinated (PFAS) treatment is added to get the grease resistance. If a customer or council asks, that's the line you can repeat."
        ]
      },
      {
        "heading": "Minimum Orders for Custom Food Boxes Compared",
        "paragraphs": [
          "High minimums are the main reason small food businesses stay on plain stock boxes. We checked public supplier pages in November 2026:",
          "A 50-unit run costs more per box than 1,000, because setup is shared across fewer boxes. It's still the cheapest way to find out whether a new box works before you fill a storeroom with it."
        ],
        "table": {
          "headers": [
            "Supplier type (public pages, Nov 2026)",
            "Minimum order",
            "Lead time stated"
          ],
          "rows": [
            [
              "Custom food box importer (Vivo Packaging)",
              "1,000 units",
              "About 3 to 4 weeks air, 8 weeks sea"
            ],
            [
              "Printed food paper (Cup & Carry, via Detpak)",
              "1,000 sheets",
              "7 to 15 days"
            ],
            [
              "Stock burger box, plain (Detpak)",
              "500 per carton",
              "Stock"
            ],
            [
              "Digital printed food boxes (PackQueen)",
              "From 25 units",
              "Confirmed on quote"
            ],
            [
              "Australian Custom Boxes",
              "50 units, all food box types",
              "6 to 8 business days after proof"
            ]
          ]
        }
      },
      {
        "heading": "What Custom Printed Food Boxes Cost",
        "paragraphs": [
          "Price per box depends on five things:",
          "Quantity, which matters most.",
          "Board: SBS or kraft paperboard costs less than corrugated, and B-flute costs more than E-flute.",
          "Size and shape. A pizza box uses far more board than a fry scoop.",
          "Print coverage. One-colour logo on kraft is cheapest; full-colour flood coverage costs more.",
          "Extras: vents, inserts, foil and lamination each add a step.",
          "Public price lists for custom printed food boxes are rare in Australia; most suppliers quote only. The clearest anchor we found in November 2026 was a plain, unprinted stock burger box (106 x 106 x 70 mm, brown board) listed at about $0.12 each before tax in cartons of 500. One boutique studio listed a custom printed pizza box at $19.95 with a 20-box minimum. That's market pricing, not our quote. A printed box at short run will always cost several times a plain stock box, so compare it against what the branding earns you.",
          "Every Australian Custom Boxes quote includes GST and shows two or three quantities, so you can see where the unit price drops."
        ]
      },
      {
        "heading": "Printing and Finishes for Branded Food Packaging",
        "paragraphs": [
          "Digital printing suits runs under about 500 and menus that change, since there are no plates. Offset printing gives the sharpest detail and Pantone colour matching on paperboard at bigger runs. Flexo prints straight onto corrugated and is the economical choice for one or two colour pizza boxes. All work in CMYK, with Pantone matching where your brand colour has to be exact.",
          "Design direction depends on the food. Street food and burger brands read well with a bold one or two colour logo on brown kraft, big enough to see on a delivery app photo. Cafes and roasters selling coffee and tea at retail can use full colour on white SBS, plus a foil or spot UV detail on the logo. Favour boxes are where soft-touch lamination, embossing or foil earn their cost, because the box is the gift.",
          "One trade-off: lamination protects print from scuffs and grease marks, but it makes a box harder to recycle. Clean, unlaminated paperboard and corrugated go in most kerbside recycling bins; heavily food-soiled boxes may not, depending on your council. If you print a recycling or compostable claim, the ACCC expects it to be specific and provable, so check it with us before artwork is final."
        ]
      },
      {
        "heading": "How to Order Custom Food Boxes",
        "paragraphs": [
          "Quote. Send the menu item, its size as served, quantity (from 50) and a photo if you have one. We reply within 2 working hours.",
          "Dieline. We send a free flat template sized to your food.",
          "Artwork. Place your design on the dieline, or send your logo and colours and we'll lay it out. Use 3 mm bleed and 300 dpi images.",
          "Proof and sample. Approve a free digital proof. Want to test a burger in it first? The printed sample is free; you pay shipping.",
          "Production. 6 to 8 business days after proof approval, made in Australia.",
          "Delivery. Boxes ship flat-packed Australia-wide. Regional areas and WA take longer than metro.",
          "Planning a launch or a summer event season? Approve your proof at least three to four weeks before you need boxes on the counter."
        ]
      },
      {
        "heading": "When a Custom Food Box Is the Wrong Buy",
        "paragraphs": [
          "Selling fewer than about 50 of an item a week? Menu changing monthly? Then plain stock boxes with custom stickers and branded food paper from our packaging accessories range may be the smarter start. For bagged takeaway orders, a printed bag can carry the brand while the box stays plain; see our custom paper bags. Move to fully printed boxes once a menu item is steady and volume justifies it."
        ]
      }
    ],
    "faqs": [
      {
        "question": "Are Your Custom Food Boxes Food Safe?",
        "answer": "Our food boxes use food-grade paperboard that is grease-resistant with no added PFAS. Under FSANZ Standard 3.2.2 the food business must use packaging fit for its purpose, so tell us the food, temperature and how long it sits in the box and we'll match the board."
      },
      {
        "question": "What Is the Minimum Order for Custom Food Boxes?",
        "answer": "50 units for every food box type. Smaller runs cost more per box, so ask for prices at two or three quantities."
      },
      {
        "question": "How Long Does Production Take?",
        "answer": "6 to 8 business days after you approve your digital proof, then delivery time on top depending on your location."
      },
      {
        "question": "Do You Use PFAS in Grease-Resistant Food Packaging?",
        "answer": "No. Our food-grade board has no added PFAS. Australia banned PFOS, PFOA and PFHxS, including in packaging, from 1 July 2025."
      },
      {
        "question": "Which Board Should I Use for Pizza Boxes?",
        "answer": "Corrugated board. E-flute (about 1.6 mm) suits most single pizzas; B-flute (about 3 mm) suits larger pizzas or boxes stacked high in delivery bags."
      },
      {
        "question": "Can You Print on Kraft Food Boxes?",
        "answer": "Yes, in CMYK. Colours print darker on brown kraft and white ink usually isn't possible, so choose white SBS or white kraft if your logo relies on white."
      },
      {
        "question": "Can I Get a Sample Before Ordering?",
        "answer": "Yes. A printed sample of your design is free; you only pay shipping. Put your actual food in it before you approve the run."
      },
      {
        "question": "Are Custom Food Boxes Recyclable?",
        "answer": "Clean, unlaminated paperboard and corrugated boxes go in most kerbside recycling bins. Heavy grease soiling or plastic lamination can stop a box being recycled, depending on your council."
      }
    ]
  },
  {
    "slug": "custom-bakery-boxes",
    "aliases": [
      "bakery-boxes"
    ],
    "title": "Custom Bakery Boxes",
    "metaTitle": "Custom Bakery Boxes Australia (Wholesale Rates)",
    "metaDescription": "Custom printed bakery boxes for cakes, cupcakes, cookies and pastries. Food-grade board, no added PFAS, made in Australia from 50 boxes. Get a quote.",
    "heroDescription": "Custom bakery boxes from Australian Custom Boxes are printed, food-grade paperboard boxes for cakes, cupcakes, donuts, cookies, pastries and chocolates. Pick white SBS or kraft board, add a window or insert, and print your logo in full colour. We make them in Australia, from 50 boxes per design.",
    "atAGlance": "Custom bakery boxes are printed food-grade SBS or kraft paperboard boxes for cakes, cupcakes, donuts, cookies and pastries, with windows and inserts and no added PFAS. Made in Australia from 50 boxes per design.",
    "heroImage": "/images/products/bakery-boxes/Custom Cake Boxes/Cake-Box-With-Window.webp",
    "startingPrice": "$0.50",
    "starting50Total": "$125.00",
    "minOrder": "50 units",
    "leadTime": "6–8 business days",
    "materialSummary": "300–400 gsm food-grade SBS & brown kraft paperboard (no added PFAS)",
    "secondaryCta": {
      "text": "Explore custom food boxes",
      "href": "/custom-food-boxes"
    },
    "guideSections": [
      {
        "heading": "Custom Printed Bakery Boxes",
        "paragraphs": [
          "We print custom bakery boxes in Australia, starting at 50 boxes per design. Production runs 6 to 8 business days after you approve your proof, and delivery goes Australia-wide on top of that.",
          "50-box minimum on every style. Try a cake box, a cupcake box and a cookie box in the same month without tying up cash in 3,000 boxes.",
          "Food-grade paperboard, grease resistant, no added PFAS. Board suited to butter, cream and fried dough sitting against it.",
          "Sized to your board and tallest decoration. Cake boxes are sized from the cake board, not the tin, so cakes don't slide and toppers clear the lid.",
          "Free dieline, digital proof and printed sample. Hold a printed box before the run. You pay only the sample shipping.",
          "Quote reply within 2 working hours. Tell us what you bake and how many go in each box."
        ]
      },
      {
        "heading": "Which Bakery Box Fits What You Bake",
        "paragraphs": [
          "Start with the product, then the box. Each page below goes deeper on one format.",
          "Choose custom donut boxes when you sell fried, glazed rings by the single, half-dozen or dozen and need dividers that keep the glaze off the sides.",
          "Go with printed cupcake boxes when frosting height is the problem. Their cardstock inserts hold each cupcake in its own cavity, usually in 1, 2, 4, 6 or 12 packs.",
          "Order custom cake boxes for whole cakes on a board, from a 6-inch round to tall two-tier celebration and wedding cake orders, where lid height and base strength matter most.",
          "Pick branded dessert boxes for slices, tarts, cheesecake and mixed boxes. Slice boxes and small window formats suit counter sales and grab-and-go fridges.",
          "Use custom cookie boxes for stacked cookies, biscuits and macarons sold in sets, where a tuck end box or a sleeve-and-tray format keeps rows neat for gifting.",
          "Step up to custom chocolate boxes when the box is part of the gift. Rigid board with a fitted insert suits truffles and Easter or Christmas ranges that need to feel heavier in the hand.",
          "Reach for custom pastry boxes for croissants, danishes and catering assortments. These need the strongest grease barrier in the range because butter migrates fast.",
          "Consider custom cereal boxes if your bakery sells house granola or muesli on the shelf. It's a folding carton for dry goods, usually with a sealed inner bag, so it's closer to a retail box than a cake box.",
          "Not sure which one you need? Send a photo of the product and its measurements. We'll suggest a format in the quote."
        ]
      },
      {
        "heading": "Size Cake Boxes From the Board, Not the Tin",
        "paragraphs": [
          "A cake that slides is almost always sitting on a board smaller than the box. Bakers on cake forums describe the same fix again and again: make the board the same size as the box, or wedge the corners. One Australian cake supplies retailer's sizing notes say the same thing. Choose the box for the presentation board, not the cake tin.",
          "So we size cake boxes from three numbers:",
          "Board size. Australian bakers still buy boards in inches. A 10-inch board is 254 mm. Set the box's inside length and width at the board size plus 3 to 5 mm, so the board slides in but can't travel.",
          "Cake height. Measure from the board to the top of the cake.",
          "Tallest decoration. Add toppers, florals or piped peaks, then add about 20 to 25 mm so the lid never touches them.",
          "Worked example: an 8-inch cake on a 10-inch board, 110 mm tall, with a 40 mm topper. The inside of the box is about 258 x 258 mm, and the height is 110 + 40 + 25 = 175 mm. A standard stock cake box 6 inches (152 mm) high would crush that topper. A tall stock box 12 inches (305 mm) high would leave 130 mm of air above it and use far more board than you need.",
          "For tiered cakes, a box that opens at the front or side lets you slide the cake in rather than lower it from above. A non-slip mat under the board helps in a car, and it's cheaper than a reprint. The custom cake boxes page covers lid styles and tall builds in more detail."
        ],
        "table": {
          "headers": [
            "Board size",
            "Typical inside box size",
            "Height guide"
          ],
          "rows": [
            [
              "8 inch (203 mm)",
              "206 to 208 mm square",
              "Cake + tallest decoration + 20 to 25 mm"
            ],
            [
              "10 inch (254 mm)",
              "257 to 259 mm square",
              "Same rule"
            ],
            [
              "12 inch (305 mm)",
              "308 to 310 mm square",
              "Same rule; heavier board or E-flute base"
            ],
            [
              "Two-tier on 12 inch",
              "308 to 310 mm square",
              "Measure the full stack; stock tall boxes are 254 or 305 mm"
            ]
          ]
        }
      },
      {
        "heading": "Food-Grade Board for Every Bakery Box",
        "paragraphs": [
          "Bakery packaging uses paperboard far more than corrugated. Paperboard folds cleanly, prints sharp, and ships flat. Corrugated earns its place under heavy or tall cakes.",
          "SBS (solid bleached sulphate) paperboard is white all the way through. It gives the brightest colour, so pick it for pastel brand colours or anything that must match your shopfront.",
          "Kraft paperboard comes in brown, white and black. Brown kraft looks natural and hides small marks, but inks print darker on it and most digital presses can't print white on kraft. Black kraft with gold foil is a classic pairing for chocolate and gift boxes.",
          "Cardstock is the lighter card we use for cupcake inserts, dividers, sleeves and belly bands.",
          "Rigid board (greyboard, 1.5 to 3 mm, wrapped in printed art paper) is for gift and keepsake boxes, mainly chocolates and premium cookie sets.",
          "These are starting points. If you need an exact calliper for a specific cake weight, we confirm it with production before quoting."
        ],
        "table": {
          "headers": [
            "Bakery product",
            "Board we usually suggest",
            "Why"
          ],
          "rows": [
            [
              "Cupcakes, cookies, slices",
              "300 to 350 gsm SBS or kraft paperboard",
              "Light load, sharp print, folds flat"
            ],
            [
              "Donuts, pastries",
              "285 to 350 gsm food-grade paperboard with grease barrier",
              "Butter and frying oil move into plain board"
            ],
            [
              "Whole cakes up to 10 inch",
              "350 to 400 gsm paperboard",
              "Holds shape when carried by the base"
            ],
            [
              "Tall, tiered or 12 inch cakes",
              "E-flute corrugated (about 1.6 mm)",
              "Stops the base bowing under weight"
            ],
            [
              "Chocolate and gift sets",
              "Rigid greyboard 1.5 to 3 mm, or paperboard with cardstock insert",
              "Feels heavier, keeps pieces in place"
            ],
            [
              "Cereal and granola",
              "300 to 350 gsm SBS or kraft paperboard",
              "Shelf carton for dry goods with an inner bag"
            ]
          ]
        }
      },
      {
        "heading": "Food Safety Rules That Apply to Bakery Boxes",
        "paragraphs": [
          "Three rules matter when you buy printed boxes that touch food in Australia.",
          "FSANZ Standard 3.2.2, clause 9. Food Standards Australia New Zealand says food businesses must only use packaging that is fit for its intended purpose and not likely to contaminate food (FSANZ food packaging page, last updated 30 September 2025). That's why bakery boxes should be made from food-grade paperboard with inks suited to food packaging, not general print stock.",
          "The PFAS ban. From 1 July 2025, PFOS, PFOA and PFHxS were listed for prohibition on the IChEMS Register, covering import, manufacture and use. Each state has to adopt it in its own law, so coverage was uneven when we checked. Separately, APCO released a discussion paper in May 2026 proposing to widen its voluntary PFAS phase-out from fibre-based packaging to all food contact packaging. Our bakery boxes use grease-resistant board with no added PFAS. Ask any supplier to confirm the same for their grease barrier.",
          "Green claims. The ACCC expects environmental claims to be specific and provable. \"Recyclable in kerbside bins when clean\" is a claim you can back up. \"Eco-friendly\" on its own is vague. A box sold as compostable should carry certification to AS 4736 or AS 5810, and a film window or plastic lamination works against both claims.",
          "For direct food contact, tell us in the quote. A cake on a board touches the board, not the box, but an unwrapped cookie or croissant sits straight on the paperboard. Regulations change, so verify the current rules before printing claims on your boxes."
        ]
      },
      {
        "heading": "Windows, Inserts and Liners Across Your Range",
        "paragraphs": [
          "A window sells the product before the box opens, so it earns its cost on counter and fridge sales. It's the wrong call for cakes that travel chilled for an hour, because condensation fogs the film and hides the decoration you paid a decorator to finish. Use a solid lid there and print the lid instead.",
          "Inserts are worth paying for whenever pieces can touch each other. Cupcakes need one every time, and common inserts use cavities about 60 mm across for standard cases. Macarons and truffles need one to keep rows straight. Cookies stacked in a sleeve usually don't.",
          "Liners are the cheapest fix for grease. A sheet of custom parchment paper under croissants or a printed butter paper liner under slices catches butter before it reaches the box, and carries your logo inside the lid."
        ]
      },
      {
        "heading": "Design One Bakery Packaging Range That Matches",
        "paragraphs": [
          "Most bakeries don't need eight different box designs. They need one look that works on eight boxes.",
          "Here's how we'd approach it. Keep your logo position, colour palette and pattern the same on every box, and change only one panel per product (a flavour name, a coloured band or a window shape). Your counter reads as one brand, and adding a new product later means a new dieline, not a new design.",
          "Pick your board colour first, because it sets the palette. White SBS suits pastel and bright brands. Brown kraft suits rustic and sourdough bakeries, with dark one- or two-colour logos. Black kraft suits chocolate and gift lines with foil.",
          "Spend on finishes where people look longest. Foil on a chocolate box lid or spot UV on a cake box logo gets noticed. Soft-touch lamination on a cupcake box that's thrown out in an hour usually doesn't pay back. One finish used well beats three.",
          "For seasonal runs (Easter, Mother's Day, Christmas), print a short run of themed sleeves or custom stickers over your everyday box. You keep one main box in stock all year."
        ]
      },
      {
        "heading": "What Bakery Boxes Cost in Australia",
        "paragraphs": [
          "Bakery box prices swing more than most packaging, because a slice box and a two-tier cake box share little except the word \"box\". We checked public Australian listings on 17 November 2026 to give you a feel for the market:",
          "A plain stock 6-cupcake window box with insert (Detpak, via a reseller) was AUD 73.85 per carton of 100, tax excluded, so about $0.74 a box.",
          "A plain tall 10-inch cake box, 305 mm high with a window lid, was AUD 4.95 each from a cake supplies retailer.",
          "A single 285 gsm white 6-cupcake sample box from a Melbourne supplier listed at AUD 3.15.",
          "Plain stock donut cartons from an Australian wholesaler sat at roughly AUD 0.10 to 0.46 each ex GST when we checked for our donut page in November 2026.",
          "These are market prices, not our quotes. They're for plain stock boxes. A short Australian-made custom run costs more per box than a carton of plain stock, because you're paying for your size and your print.",
          "Five things set the price of custom printed bakery boxes:",
          "Quantity. Setup is shared across the run, so 500 boxes cost much less each than 50.",
          "Size and board. A 12-inch cake box in E-flute uses many times the material of a 300 gsm slice box.",
          "Print coverage. Outside only is cheapest. Printing inside the lid adds cost on short runs.",
          "Windows and inserts. Each adds a part and a step.",
          "Finishes. Foil, spot UV, embossing and lamination each need their own set-up.",
          "Every quote we send shows two or three quantities, including GST, so you can see where the price per box drops."
        ]
      },
      {
        "heading": "When a Stock Box Beats Custom Bakery Boxes",
        "paragraphs": [
          "We'd rather say this up front. If you sell fewer than about 50 of one item a month, a plain stock box with a printed sticker is often the smarter buy. Same if you're still testing a product or a size, since the box you think you need in week one is rarely the box you want in week six.",
          "Custom printing pays off when the box is seen a lot: a cake shop's celebration box, a cupcake six-pack that sells every day, or a gift box that sits on a shelf. A useful test is to order a free printed sample of your custom design and put it next to your current stock box. If the difference doesn't matter to your customers, keep the stock box a while longer."
        ]
      },
      {
        "heading": "How to Order Custom Printed Bakery Boxes",
        "paragraphs": [
          "Quote. Tell us the products, sizes (board size for cakes), pieces per box, quantity from 50, and whether you want a window or insert. We reply within 2 working hours.",
          "Dieline. We send a free flat template for each box, sized to your product.",
          "Artwork. Place your design on the dieline in CMYK, with Pantone codes if colours must match, or send your logo and we'll lay it out.",
          "Proof. Approve a free digital proof. Want to hold it first? The printed sample is free, and you pay shipping only.",
          "Production. Digital printing for short runs, offset for larger ones. 6 to 8 business days after approval.",
          "Delivery. Boxes arrive flat-packed, anywhere in Australia.",
          "Mother's Day, Easter and Christmas are the busiest weeks for bakery packaging across the market. For December cake and hamper orders, approve your proof in early November."
        ]
      },
      {
        "heading": "More Packaging for Bakeries and Cafés",
        "paragraphs": [
          "Most bakery orders include more than boxes. These category pages cover what usually ships on the same order:",
          "Savoury lines like burgers, sandwiches and coffee sit under custom food boxes, which use the same food-grade board.",
          "Tissue, stickers, butter paper and parchment are in packaging accessories for finishing a box or lining it.",
          "Single pastries, bread and grab-and-go sales suit custom paper bags, including printed food bags."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What Is the Minimum Order for Custom Bakery Boxes?",
        "answer": "Our minimum is 50 boxes per design, for every bakery box style. Short runs cost more per box because setup is shared across fewer boxes, so ask for prices at two or three quantities."
      },
      {
        "question": "How Long Do Custom Bakery Boxes Take in Australia?",
        "answer": "Production takes 6 to 8 business days after you approve your proof, then delivery time depends on your location. For Christmas, Easter or Mother's Day, approve your proof three to four weeks before you need the boxes."
      },
      {
        "question": "Are Your Bakery Boxes Food Safe?",
        "answer": "Yes. We use food-grade paperboard with a grease-resistant barrier and no added PFAS. FSANZ Standard 3.2.2 requires packaging that is fit for purpose and unlikely to contaminate food, so tell us if your product sits directly on the board."
      },
      {
        "question": "What Size Box Do I Need for a 10-Inch Cake?",
        "answer": "Size the box from the board. For a cake on a 10-inch (254 mm) board, the inside of the box is about 257 to 259 mm square. Set the height at cake height plus your tallest decoration plus 20 to 25 mm."
      },
      {
        "question": "Can I Get Bakery Boxes With a Window?",
        "answer": "Yes, on most styles, in any shape and position. A window suits counter and fridge sales. For chilled cakes on long trips, a solid printed lid avoids fogging."
      },
      {
        "question": "Can You Print My Logo on Kraft Bakery Boxes?",
        "answer": "Yes. Kraft prints well with dark logos, but colours look darker on brown board and white ink usually isn't possible with digital printing. If your logo is light or pastel, choose white SBS board."
      },
      {
        "question": "Can I Order Several Bakery Box Styles in One Order?",
        "answer": "Yes. Each design has a 50-box minimum, so a cake box, a cupcake box and a cookie box can go on one quote. Matching designs share artwork, which keeps set-up simple."
      },
      {
        "question": "Are Custom Bakery Boxes Recyclable?",
        "answer": "Clean paperboard boxes go in most kerbside recycling bins. Heavy grease, film windows and plastic lamination make recycling harder, so check your local council's rules. An unlaminated box with no window is the simplest to recycle."
      }
    ]
  },
  {
    "slug": "custom-candle-boxes",
    "aliases": [
      "candle-boxes"
    ],
    "title": "Custom Candle Boxes",
    "metaTitle": "Custom Candle Boxes Australia",
    "metaDescription": "Custom candle boxes sized around your jar, lid and wick. Folding carton, rigid or corrugated, from 50 units with a free dieline, proof and sample.",
    "heroDescription": "Custom candle boxes from Australian Custom Boxes are made in Australia and sized around your actual jar, lid and wick. Choose a printed paperboard carton, a rigid gift box or a corrugated shipping box, with inserts that hold glass still. Order from 50 boxes, with a free dieline, digital proof and printed sample.",
    "atAGlance": "Custom candle boxes are printed cartons, rigid gift boxes and corrugated shippers sized to your filled jar, lid and wick, with inserts that stop glass breaking in transit. Made in Australia from 50 boxes.",
    "heroImage": "/images/products/candle-boxes/Custom-Candle-Jar-Boxes/Candle Jar Boxes.webp",
    "startingPrice": "$0.55",
    "starting50Total": "$145.00",
    "minOrder": "50 units",
    "leadTime": "6–8 business days",
    "materialSummary": "300–350 gsm SBS/kraft cartons, 1.5–3 mm rigid greyboard, E/B-flute corrugated",
    "secondaryCta": {
      "text": "Explore custom rigid boxes",
      "href": "/custom-rigid-boxes"
    },
    "guideSections": [
      {
        "heading": "Custom Candle Boxes Sized Around Jar, Lid and Wick",
        "paragraphs": [
          "Start with a ruler, not a catalogue. Measure your filled candle jar with the lid on, at its widest point, then measure the height to the top of the lid. That number, not the jar maker's spec sheet, sets the inside of your box. Get it 2 mm too small and the lid won't close. Get it 10 mm too big and the jar slides, knocks and chips.",
          "We build every candle box from those measurements, then print your brand on it and send you a printed sample to test before the full run.",
          "From 50 boxes. Small enough for a first range, a market season or a Christmas scent.",
          "Three build types. Paperboard cartons for the shelf, rigid boxes for gifts, corrugated boxes for the courier.",
          "Inserts that stop glass moving. Cardstock or corrugated inserts hold each jar and keep two jars from touching.",
          "Free dieline, digital proof and printed sample. You test the fit with your own jar before you pay for the run. You only cover sample shipping.",
          "6 to 8 business days. Production starts when you approve the proof. Delivery is on top.",
          "Send us your jar size, lid height, weight and quantity. We reply with a recommended box and a price within 2 working hours."
        ]
      },
      {
        "heading": "How to Measure a Candle for Its Box",
        "paragraphs": [
          "Most fit problems come from measuring the wrong thing. Follow this order.",
          "Use a filled candle, not an empty jar. Labels, wooden lids and dust covers add millimetres.",
          "Measure several jars. Glass from the same mould varies slightly, so size to the largest one you have.",
          "Measure width or diameter at the widest point, often the lip or the lid rim.",
          "Measure height from the base to the top of the lid. For a pillar candle with no lid, measure to the tip of the wick, so the box top doesn't press it flat.",
          "Add clearance. For a snug paperboard carton with no insert, we start at 1 to 2 mm on width and depth and 2 to 3 mm on height. With an insert, we size the insert to the jar and the box to the insert.",
          "Here's a worked example. Say your 300 g soy candle sits in a jar 85 mm wide and 95 mm tall, and the lid adds 8 mm. The candle is 85 x 85 x 103 mm. A snug carton would start at about 87 x 87 x 106 mm inside. We'd confirm that on your printed sample before anything goes to production, because the sample is cheaper than a reprint.",
          "Always give us inside measurements and tell us whether the candle has a lid."
        ]
      },
      {
        "heading": "Which Candle Box Fits Your Candle",
        "paragraphs": [
          "Pick the box by what the candle is and how it reaches the buyer.",
          "If you sell freestanding candles with no vessel, choose custom pillar candle boxes. They're sized around the candle's height and wick so the wax doesn't scuff or the wick bend.",
          "For small candles sold in packs or on a counter, printed votive candle boxes work best, since they hold a single votive or tealight-sized candle in a compact carton.",
          "If your candle is poured into glass, a tin or a ceramic tumbler, start with custom candle jar boxes. This is the most common choice for soy candle brands selling to stockists and at markets.",
          "When the candle is a present, or you sell a set of two or three scents, choose luxury candle gift boxes. These can be rigid boxes with a lift-off lid and a shaped insert that keeps glass from touching glass.",
          "If you post candles to online customers, use corrugated candle shipping boxes. They're built to take courier handling, either on their own with an insert or as the outer box around your retail carton.",
          "For a broader range of rigid builds such as magnetic lids and drawers, see our custom rigid boxes. If you're putting a candle into a hamper or corporate gift, our custom gift boxes range covers multi-product kits."
        ]
      },
      {
        "heading": "Folding Carton, Rigid or Corrugated Candle Boxes",
        "paragraphs": [
          "The three builds do different jobs, and the price gap between them is large. Match the build to where the box spends its life.",
          "A folding carton is a flat-printed paperboard box that folds and tucks shut. Most candle cartons use a tuck end style (top and bottom flaps tuck in) or a reverse tuck end, where the flaps tuck from opposite sides. It's the cheapest way to get your brand on every candle, and it's what stockists expect on a shelf.",
          "A rigid box doesn't fold flat. It's built from greyboard, wrapped in printed paper, and keeps its shape. Buyers keep them, which is why gift candle brands use them.",
          "Corrugated board has a fluted layer between two liners. E-flute suits a single jar under about 1 kg. B-flute suits heavier jars and boxes holding several candles.",
          "Our rule: if the candle goes to a shop, use a carton. If it's a gift, consider rigid. If it goes in the post, it needs corrugated somewhere, either as the box itself or as the outer box."
        ],
        "table": {
          "headers": [
            "Build",
            "Material",
            "Thickness",
            "Best for",
            "Watch out for"
          ],
          "rows": [
            [
              "Folding carton",
              "SBS (solid bleached sulphate) paperboard or kraft paperboard",
              "300 to 350 gsm for most candle cartons (range 250 to 400 gsm)",
              "Shelf and market sales, single jars and pillars",
              "Not a shipping box on its own for glass"
            ],
            [
              "Rigid box",
              "Greyboard wrapped in printed art paper",
              "1.5 to 3 mm",
              "Gift sets, high-price candles, keepsake boxes",
              "Higher unit price, doesn't fold flat so takes more space"
            ],
            [
              "Corrugated",
              "E-flute (about 1.6 mm) or B-flute (about 3 mm), white or kraft",
              "As listed",
              "Couriered orders, heavy jars, multi-candle orders",
              "Thicker walls add to the outside size"
            ]
          ]
        }
      },
      {
        "heading": "Candle Boxes With Inserts That Stop Glass Breaking",
        "paragraphs": [
          "A candle that rattles in a sample box will arrive chipped from some couriers. Shake the box. If you hear or feel the jar move, you need an insert.",
          "Cardstock insert. A die-cut card piece with a round cut-out that grips the jar. Light, cheap and fine for a single candle in a carton.",
          "Corrugated insert. Stronger, for heavy jars or boxes that get posted.",
          "Divider. Separates two or three jars in a gift set, so there's no glass-on-glass contact.",
          "Loose void fill like paper or peanuts helps in an outer shipping box, but a fitted insert does the job without the mess. Before you sign off a spec, drop test a packed box with a filled jar from waist height onto a hard floor a few times.",
          "Keep the insert surface smooth where it touches the jar. Rough board edges can scuff printed or foil jar labels over a long trip. And check that the insert doesn't add so much height that the lid can't close.",
          "If you post candles in mailers, our custom mailer boxes with inserts page covers the corrugated options in more detail."
        ]
      },
      {
        "heading": "Shipping Candle Packaging Through Australia Post and Couriers",
        "paragraphs": [
          "Glass candles flip the usual postage advice. On our custom mailer boxes page we tell brands to shrink box height to cut cubic weight. With candles, real weight usually wins anyway.",
          "Australia Post charges on the higher of actual weight and cubic weight (length x width x height in metres x 250). For example, a single-candle B-flute mailer about 101 x 101 x 121 mm outside has a cubic weight of about 0.31 kg. A 300 g candle in its glass jar often weighs more than that on its own. A three-candle gift box at about 290 x 110 x 125 mm comes to roughly 1 kg cubic, while the three filled jars can weigh well over that.",
          "So don't trim protection to save postage. Spend those millimetres on an insert. Then check the box against your carrier's size limits and rates, because they change.",
          "Heat is the other risk, and a box can't fully solve it. One US shipping guide we checked in November 2026 puts the softening point of a standard container soy wax at around 32°C, with full melt at about 46 to 49°C. It says a van in direct summer sun can reach about 60°C inside. In an Australian summer, that means dispatching early in the week, avoiding weekend sits in depots, and telling customers a candle may arrive softened. White or light-coloured boxes absorb less sun than black ones, which helps a little, not a lot."
        ]
      },
      {
        "heading": "Candle Box Design Direction by Scent and Price",
        "paragraphs": [
          "Your box has to suggest a scent the buyer can't smell through cardboard. Colour, type and material do that work.",
          "Fresh, citrus and floral scents tend to sit on white board with light colours and lots of space.",
          "Woody, smoky and winter scents suit black kraft or deep colours with a gold or copper foil logo.",
          "Botanical, natural or \"small batch\" brands often choose brown kraft with one or two ink colours.",
          "At market stalls, test the design from two metres away. If the scent name isn't readable at that distance, make it bigger.",
          "Price sets the build. For example, a candle sold at a weekend market may only need a kraft sleeve or carton. A candle sold as a $90 gift usually justifies a rigid box with soft-touch lamination and a foil logo, because the box is part of what the buyer pays for."
        ]
      },
      {
        "heading": "Print and Finishes for Custom Candle Packaging",
        "paragraphs": [
          "We print digitally, offset or flexo, depending on run size and design. Digital suits short runs and many scents, because you can change the scent name between designs without plates. Offset suits bigger runs and colour-critical brands, with Pantone matching for a set brand colour. Flexo suits simple one or two colour logos on corrugated or kraft at volume.",
          "Brown kraft prints darker, because the ink sits on a brown base. Most digital printers can't print white ink on kraft, so a white logo won't show. Choose white board, or use foil on kraft instead.",
          "Finishes we offer:",
          "Matte or gloss lamination, which protects dark boxes from scuffs",
          "Soft-touch lamination, a velvety feel that suits gift candles",
          "Foil stamping in gold, silver or rose gold",
          "Spot UV, a gloss layer on one area such as the logo",
          "Embossing, a raised logo you can feel",
          "One finish done well usually beats three. If you want a window to show the wax colour, ask when you quote, as it isn't on our standard finishes list."
        ]
      },
      {
        "heading": "Candle Warning Labels and Box Copy in Australia",
        "paragraphs": [
          "Plan your box copy before you approve artwork, because adding text after the proof means a new proof.",
          "We checked the ACCC's Product Safety Australia site in November 2026. Two candle rules stood out. Candle wicks containing more than 0.06% lead (by weight of the wick) are permanently banned for sale in Australia, whether sold in a candle or separately. Candle holders and decorations that catch fire from the heat of the candle are also banned from supply. Ask your wick supplier for confirmation in writing.",
          "We didn't find a mandatory warning-label standard for candles on that site. You can still print safety directions as good practice. Common lines are: never leave a burning candle unattended, keep it away from children, pets and anything that can burn, and burn it on a heat-resistant surface. Get the exact wording checked for your product. Rules change, so verify current requirements with the ACCC and your state fair trading office before you print.",
          "Two more things to check:",
          "Net quantity. Candles sold by weight are usually marked with net weight (for example, \"300 g\"). Check the trade measurement rules with the National Measurement Institute (verify current).",
          "Exports. If you sell into the UK or EU, CLP rules can require hazard labelling for fragranced candles. Leave space for it on the base or side panel.",
          "A small custom sticker on the jar base is a tidy place for safety text, so the box can carry the brand story."
        ]
      },
      {
        "heading": "What Custom Candle Boxes Cost in Australia",
        "paragraphs": [
          "We don't publish fixed prices, because size, build and print change the number a lot. Here's what we found in public listings on 17 November 2026. This is market pricing, not our quote.",
          "What moves the price:",
          "Build type. A rigid box costs much more than a folding carton of the same size.",
          "Quantity. Setup is shared across more boxes, so 500 cost much less each than 50.",
          "Inserts. Each insert is a second die-cut part.",
          "Finishes. Foil, soft-touch and spot UV each add a step.",
          "Print sides. Printing inside the lid adds cost on short runs.",
          "Every Australian Custom Boxes quote includes GST and can show two or three quantities, so you can see where the unit price drops."
        ],
        "table": {
          "headers": [
            "Source (checked 17 Nov 2026)",
            "Box type",
            "Quantity",
            "Listed price per box"
          ],
          "rows": [
            [
              "noissue, custom candle boxes",
              "Printed paperboard, kraft or white",
              "50 / 100 / 1,000",
              "$2.40 / $2.05 / $1.42 (currency shown as \"$\", not labelled)"
            ],
            [
              "Australian mailer box printers (our November 2026 check)",
              "Digitally printed corrugated mailer, small",
              "100",
              "about $2.50 to $5"
            ],
            [
              "Offshore candle box maker (QinPrinting)",
              "Printed folding carton",
              "MOQ 500",
              "Quote only, priced ex works Shanghai in USD, freight and duties extra"
            ]
          ]
        }
      },
      {
        "heading": "Candle Boxes in 50 Units vs Offshore Minimums",
        "paragraphs": [
          "Small candle brands often get stuck on minimums. Of the candle box suppliers we checked in November 2026, Vivo Packaging listed a 1,000-unit MOQ with about 3 to 4 weeks by air or about 8 weeks by sea after sign-off. QinPrinting listed 500 units, 10 to 20 days of production, then 7 to 10 weeks by ocean freight to Australia.",
          "Our minimum is 50 boxes for every box type, with 6 to 8 business days of production in Australia after you approve the proof. That suits a new scent, a test with one stockist, or a Christmas or Mother's Day range you don't want to over-order.",
          "The honest trade-off: at several thousand boxes, the unit price from a large offshore run can be lower. If you know your volumes and can plan two to three months ahead, compare both."
        ]
      },
      {
        "heading": "How to Order Candle Packaging From Us",
        "paragraphs": [
          "Quote. Send jar or candle size with lid, weight, quantity (from 50) and where it's sold. We reply within 2 working hours.",
          "Dieline. We send a free flat template sized to your candle.",
          "Artwork. You place your design, or send your logo and we lay it out. Use CMYK, 3 mm bleed and 300 dpi images, or give Pantone codes.",
          "Proof and sample. Approve a free digital proof. Order a free printed sample (you pay shipping) and test it with a filled jar, lid on.",
          "Production. 6 to 8 business days after approval.",
          "Delivery. Boxes ship Australia-wide. Cartons and corrugated boxes arrive flat, ready to fold.",
          "For Christmas markets, approve your proof by early November at the latest. For Mother's Day in May, aim for early April."
        ]
      },
      {
        "heading": "When Custom Candle Boxes Are the Wrong Buy",
        "paragraphs": [
          "Sometimes a box adds cost without adding much. If you sell mostly at markets and your jar already has a printed label and lid, a printed sleeve or a sticker may do the job for less. If you're still changing jar suppliers, wait, because a new jar size means a new dieline. And if your candles only travel by courier and never sit on a shelf, one corrugated shipping box with an insert is usually cheaper than a carton inside a mailer."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What Is the Minimum Order for Custom Candle Boxes?",
        "answer": "Our minimum is 50 boxes for every candle box type, including cartons, rigid gift boxes and corrugated shipping boxes. Smaller runs cost more per box, so ask for prices at two quantities."
      },
      {
        "question": "What Size Candle Box Do I Need?",
        "answer": "Measure a filled candle with the lid on: width at the widest point and height to the top of the lid, or to the wick tip for a pillar. Add 1 to 2 mm on width and 2 to 3 mm on height for a snug carton, then test it on a printed sample."
      },
      {
        "question": "Can a Candle Carton Be Posted Without an Outer Box?",
        "answer": "A paperboard carton alone isn't built for courier handling with a glass jar. Post it inside a corrugated mailer, or use a corrugated candle shipping box with an insert instead."
      },
      {
        "question": "What Material Is Best for Candle Boxes?",
        "answer": "300 to 350 gsm SBS paperboard for retail cartons, 1.5 to 3 mm greyboard for rigid gift boxes, and E-flute or B-flute corrugated for shipping. Kraft paperboard suits natural-look brands."
      },
      {
        "question": "Do Candle Boxes Need Warning Labels in Australia?",
        "answer": "We didn't find a mandatory candle warning-label standard on the ACCC's Product Safety Australia site in November 2026, but printing safety directions is good practice. Lead-core wicks over 0.06% lead are banned. Verify current requirements before printing."
      },
      {
        "question": "How Long Do Custom Candle Boxes Take?",
        "answer": "Production takes 6 to 8 business days after you approve the proof, then delivery time depends on your location. Plan more time before Christmas and Mother's Day."
      },
      {
        "question": "Can You Make Candle Boxes With Inserts for Gift Sets?",
        "answer": "Yes. We make cardstock and corrugated inserts and dividers that hold each jar in place and keep glass from touching glass."
      },
      {
        "question": "Are Candle Boxes Recyclable?",
        "answer": "Paperboard and corrugated candle boxes can go in most kerbside recycling bins when clean and flattened. Heavy plastic lamination and large foil areas make recycling harder, so leave them off if recyclability matters most."
      }
    ]
  },
  {
    "slug": "custom-cosmetics-boxes",
    "aliases": [
      "custom-cosmetic-boxes",
      "cosmetics-boxes",
      "cosmetic-boxes"
    ],
    "title": "Custom Cosmetics Boxes",
    "metaTitle": "Custom Cosmetics Boxes Australia",
    "metaDescription": "Custom cosmetic boxes in SBS card or rigid board, with soft-touch, foil and spot UV. Sized for your INCI list. From 50 units, free dieline and sample.",
    "heroDescription": "Custom cosmetics boxes from Australian Custom Boxes are printed SBS paperboard cartons and rigid boxes made to fit your lipstick, serum, soap or perfume. Choose soft-touch, foil, spot UV or embossing, and leave room for your ingredient list. Order from 50 units with a free dieline, proof and printed sample.",
    "atAGlance": "Custom cosmetics boxes are printed SBS paperboard cartons and rigid boxes for skincare, makeup, soap and fragrance, with panel space for ingredient lists under Australia's cosmetics labelling standard. Made in Australia from 50 units.",
    "heroImage": "/images/products/cosmetics-boxes/Custom Skincare Boxes/Skincare-Boxes.webp",
    "startingPrice": "$0.55",
    "starting50Total": "$145.00",
    "minOrder": "50 units",
    "leadTime": "6–8 business days",
    "materialSummary": "300–400 gsm SBS paperboard, kraft paperboard & 1.5–3 mm rigid greyboard",
    "secondaryCta": {
      "text": "Compare custom rigid boxes",
      "href": "/custom-rigid-boxes"
    },
    "guideSections": [
      {
        "heading": "One Rule for Choosing Custom Cosmetic Boxes",
        "paragraphs": [
          "Here's the rule we give every beauty brand. If your customer will throw the box away within a week, print a folding carton. If they'll keep it on the dresser, build a rigid box.",
          "A folding carton is a single sheet of 300 to 400 gsm SBS paperboard, printed, cut, creased and glued, that ships flat and folds up in seconds. It suits lipstick, serums, foundation, soap and most skincare. A rigid box is 1.5 to 3 mm greyboard wrapped in printed art paper. It costs considerably more per unit and takes far more freight space, so we keep it for perfume, gift sets and anything priced to be given.",
          "From 50 units. Test a new shade, a launch or a stockist trial before you commit to thousands.",
          "Board matched to the product. SBS card for cartons, cardstock for inserts, kraft for natural-look ranges, greyboard for rigid.",
          "Room for the rules. Your free dieline is sized to your product, so you can plan a panel for the ingredient list, net quantity and barcode before artwork starts.",
          "Free dieline, digital proof and printed sample. You only pay sample shipping.",
          "6 to 8 business days of production after you approve the proof, made in Australia and delivered Australia-wide.",
          "Send us the size of your bottle, jar or bullet and the quantity. We reply with a price and a recommended format within 2 working hours."
        ]
      },
      {
        "heading": "Find the Cosmetic Box That Fits Your Product",
        "paragraphs": [
          "Seven products sit in this range, and each one solves a different problem. Start with what's going inside.",
          "If you make bars, go to our custom soap boxes. Choose them when the bar needs to breathe or be smelt on the shelf, because a die-cut window or open-end sleeve lets the scent through while the carton carries your ingredient list.",
          "For creams, serums and toners, printed skincare boxes are the right pick when you're selling a range of jars and dropper bottles that need to look like one family across several sizes.",
          "Fragrance needs more protection and more theatre. Choose custom perfume boxes when a glass bottle has to survive transit and still open like a gift, usually with a fitted insert and often in rigid board.",
          "Lipstick boxes are for the smallest cartons in the range, around 20 to 25 mm square. Pick them when the bullet case has no room for an ingredient list and the carton has to carry it.",
          "Bath bomb boxes suit fragile, powdery spheres that crumble if they rattle. Choose them when you need a snug cube, a window to show the colour, or a multi-pack insert for gift sets.",
          "Salon and online hair brands should look at hair extension boxes when wefts or bundles must stay flat and untangled, and the box is often kept for storage.",
          "Foundation boxes fit tall glass or pump bottles. Choose them when the bottle is heavy enough to need an auto lock base and a shade name that's readable from the front.",
          "Not sure which one fits? Send us a photo and the measurements, and we'll recommend one."
        ]
      },
      {
        "heading": "Carton or Rigid for Cosmetic Packaging Boxes",
        "paragraphs": [
          "Most beauty brands need both formats at different points: cartons for everyday SKUs, rigid for the hero product or the Christmas set. This table sets out where each one wins.",
          "Within cartons, the closure matters. Reverse tuck end boxes open at the top and bottom on opposite sides and suit light items under about 150 g. Straight tuck end cartons close both ends on the same side, which gives a cleaner front panel for retail. For glass jars and foundation bottles, auto lock bottom cartons give a base that pops into place and won't drop the bottle when it's lifted from the top. You'll find every closure style in our custom folding cartons range.",
          "When the box needs to be kept, look at custom rigid boxes, and especially magnetic closure boxes for fragrance and gift sets. If you're packing non-beauty lines for the same stockist, our retail boxes cover display and hang-sell formats.",
          "When not to go rigid: if the product retails under about $40 and sells through pharmacies or supermarkets, a rigid box usually eats the margin. A well-finished 350 gsm carton with foil does the job."
        ],
        "table": {
          "headers": [
            "Format",
            "Board",
            "Best for",
            "Watch out for"
          ],
          "rows": [
            [
              "Folding carton (tuck end)",
              "300 to 400 gsm SBS or kraft paperboard",
              "Lipstick, mascara, serum, foundation, soap, skincare jars",
              "Thin board dents in transit; heavy glass needs an auto lock base"
            ],
            [
              "Rigid box (lid and base, magnetic, drawer)",
              "1.5 to 3 mm greyboard wrapped in art paper",
              "Perfume, gift sets, hero products, PR kits",
              "Higher unit price; ships assembled or collapsible, so freight costs more"
            ],
            [
              "Mailer box",
              "E-flute corrugated, about 1.6 mm",
              "Direct-to-customer sets, subscription kits",
              "Too bulky for a single item on a retail shelf"
            ]
          ]
        }
      },
      {
        "heading": "Board Weights That Suit Each Beauty Product",
        "paragraphs": [
          "Board thickness should follow the product's weight and size, not the price point. Too thin and the carton crushes. Too thick on a tiny box and the folds fight back, so tuck flaps spring open.",
          "SBS (solid bleached sulphate) board is white all the way through, so cut edges stay clean and colours print bright. Kraft paperboard comes in brown, white and black. Brown kraft darkens every colour printed on it, and most digital presses can't lay down white ink, so a white logo on brown kraft usually isn't possible. Black kraft pairs well with gold or silver foil. Inserts are cut from cardstock, the lighter end of the same board family."
        ],
        "table": {
          "headers": [
            "Product",
            "Suggested board",
            "Why"
          ],
          "rows": [
            [
              "Lipstick, lip balm, mascara, sample vials",
              "300 gsm SBS",
              "Folds cleanly on panels as narrow as 20 mm"
            ],
            [
              "Serum, cream jar, foundation, toner (about 50 to 250 g)",
              "350 gsm SBS, auto lock base for glass",
              "Holds its shape on the shelf and in a satchel"
            ],
            [
              "Soap bars and bath bombs",
              "300 to 350 gsm SBS or kraft paperboard",
              "Kraft suits natural ranges; add a window or insert as needed"
            ],
            [
              "Tall perfume bottles, multi-item sets",
              "400 gsm SBS with insert, or rigid greyboard",
              "Stops heavy glass punching through the base"
            ]
          ]
        }
      },
      {
        "heading": "Will Your Ingredient List Fit on the Carton?",
        "paragraphs": [
          "Small cartons run out of room fast, and running out of label space is a common late change on beauty artwork. Here's a worked example.",
          "Take a lipstick carton of 22 x 22 x 80 mm and a formula with 25 ingredients, which comes to roughly 380 characters with commas and spaces. Keep text 3 mm clear of every fold and the back panel gives you 16 x 74 mm of usable space.",
          "Text running across the panel. At 6 pt, you fit about 17 characters a line. That's around 23 lines, or 57 mm of the 74 mm height. Worse, a single INCI name such as \"Caprylic/Capric Triglyceride\" is 28 characters, so long names break mid-word.",
          "Text running lengthwise. Turn the list 90 degrees and each line holds about 75 characters. The whole list fits in 5 lines, roughly 13 mm tall, and long names stay whole.",
          "Either way, one full side panel goes to ingredients. Net quantity, batch code, your business name and the barcode need another panel. An EAN-13 barcode at its smallest recommended size (80 percent) is about 30 x 21 mm including its quiet zones, which won't fit across a 22 mm panel. Your options are a slightly wider carton, an EAN-8 for small items, or the barcode on the product itself. Check current barcode sizes with GS1 Australia.",
          "We'd advise keeping ingredient text at about 6 pt or larger, since thinner strokes can break up on soft-touch and kraft. If the list still won't fit, a wider carton is cheaper than reprinting a run. For short-run changes, printed stickers can carry an updated list until your next order."
        ]
      },
      {
        "heading": "What Australian Cosmetic Labelling Rules Mean for the Box",
        "paragraphs": [
          "Ingredient labelling for cosmetics in Australia is set by the Consumer Goods (Cosmetics) Information Standard 2020, made under the Australian Consumer Law and enforced by the ACCC. It replaced the old Trade Practices (Consumer Product Information Standards) (Cosmetics) Regulations from 1991. We read the current instrument and the ACCC's product safety page on 17 November 2026. Here's what it asks of your packaging:",
          "The ingredient list goes on the container, and \"container\" includes a wrapper. For make-up and moisturisers, the ACCC says it usually appears on the outer packaging.",
          "If the container is too small or the wrong shape, the list must be shown another way that still informs the buyer.",
          "List ingredients in descending order by mass or volume. Or list those at 1 percent or more in descending order, then those under 1 percent in any order, then colour additives in any order.",
          "Use English names or INCI (International Nomenclature Cosmetic Ingredient) names. \"Fragrance\" or \"parfum\" can stand in for a scent blend.",
          "The list must be prominently shown and clearly legible. No point size is set.",
          "Free samples and testers are exempt. So are therapeutic goods, which the TGA regulates instead. If your carton says a product treats a condition, or it's a primary sunscreen, check with the TGA before artwork is final, because the labelling rules change.",
          "One more thing for the product side, not the box: if you import or manufacture cosmetics, your business must register with AICIS (the Australian Industrial Chemicals Introduction Scheme). There's no minimum quantity, and annual declarations are due by 30 November. Updated categorisation guidelines took effect on 1 September 2026.",
          "We print what you approve, and we're a box maker, not a regulator. Check legibility on your free printed sample, and have your label checked by a compliance adviser. Verify current rules before each new print run."
        ]
      },
      {
        "heading": "Finishes on Cosmetic Boxes and Where They Fail",
        "paragraphs": [
          "Beauty buyers touch the box before they buy, so the finish does real work. Each one also has a failure mode.",
          "Soft-touch lamination gives a velvety, matte feel. On black or deep navy, it shows fingerprints and scuffs in transit, so we suggest it for cartons that sit in an outer mailer or retail box.",
          "Matte or gloss lamination protects print from scuffs and stops dark solid colours cracking white along the folds. Gloss makes colours look deeper. Matte reads calmer and suits skincare.",
          "Foil stamping in gold, silver or rose gold suits logos and shade names. Keep fine lines and small serif text at a sensible size, since very thin foil detail can fill in.",
          "Spot UV adds a raised gloss layer to one area, like a logo on a soft-touch carton. It needs a separate artwork layer that lines up exactly with the print.",
          "Embossing lifts the logo so you can feel it. It shows on the inside of the panel too, so keep the ingredient list off the back of an embossed area.",
          "Print is CMYK by digital, offset or flexo, with Pantone matching when a brand colour must be exact. Inside print, such as a thank-you line under the tuck flap, adds cost on short runs, so ask for prices with and without it. One finish done well usually beats three. And if you want to print \"recyclable\" on the box, remember that plastic laminates can make recycling harder, and the ACCC expects green claims to be specific and provable."
        ]
      },
      {
        "heading": "What Custom Cosmetic Boxes Cost in Australia",
        "paragraphs": [
          "Unit price comes down to five things: quantity, carton size, board, number of finishes and whether you need an insert. Setup is the same for 50 boxes or 5,000, so small runs cost more per box.",
          "To give you a feel for market pricing, not our quote, we checked one Australian printer's public price list on 17 November 2026. Its stock-size cosmetic cartons in 310 gsm board, printed one side, came to about $1.64 each for 100 small cartons and $3.75 each for 50 larger cubes, inc GST. Those were fixed sizes with no foil or spot UV. Custom sizes, foil and inserts push the price up. Rigid boxes cost considerably more again.",
          "Minimums vary widely too. One Australian supplier we checked asks for 1,000 units with 3 to 4 weeks of air freight. Some online printers start at 25 units, often in set sizes only. Our minimum is 50 units in any size.",
          "Every Australian Custom Boxes quote includes GST and can show two or three quantities, so you can see where the price drops."
        ]
      },
      {
        "heading": "From Quote to Shelf in Six Steps",
        "paragraphs": [
          "Quote. Send the product size, weight, quantity (from 50) and the finish you're after. We reply within 2 working hours.",
          "Dieline. You get a free flat template sized to your primary container, the actual production bottle or jar. Measure the real container, not the supplier's nominal size, because caps and pumps vary.",
          "Artwork. Add 3 mm bleed, keep text 3 mm inside folds, use 300 dpi images and outline fonts. Mark foil and spot UV on separate layers.",
          "Proof. Check spelling, INCI names, shade names and barcode on the free digital proof. Want to hold it first? The printed sample is free; you pay shipping.",
          "Production. Printing, finishing, cutting and gluing take 6 to 8 business days after approval.",
          "Delivery. Cartons ship flat-packed Australia-wide. Rigid boxes ship assembled or collapsed, depending on style.",
          "Planning Christmas gift sets? Approve your proof at least four weeks before you need stock, since October to December books up fast."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What Is the Minimum Order for Custom Cosmetic Boxes?",
        "answer": "Our minimum is 50 units for every style, including rigid. Smaller runs cost more per box because setup is shared across fewer units, so ask for prices at two quantities."
      },
      {
        "question": "What Board Is Best for Cosmetic Boxes?",
        "answer": "For most cosmetic cartons, 300 to 350 gsm SBS paperboard. Use 300 gsm for lipstick and mascara, 350 gsm for jars and bottles, and 400 gsm or rigid greyboard for heavy glass and gift sets."
      },
      {
        "question": "Does the Ingredient List Have to Be on the Box?",
        "answer": "Under the Consumer Goods (Cosmetics) Information Standard 2020, the list must be on the container, which includes a wrapper. When the bottle or bullet is too small, the outer carton usually carries it. Testers and free samples are exempt. Verify current rules."
      },
      {
        "question": "How Do I Fit an Ingredient List on a Small Carton?",
        "answer": "Run the list lengthwise along the tallest panel, keep it at about 6 pt or larger, and move the barcode and batch code to another panel. If it still won't fit, widen the carton by a few millimetres."
      },
      {
        "question": "Should Perfume Go in a Carton or a Rigid Box?",
        "answer": "Rigid, if the bottle is heavy glass or the perfume is sold as a gift. A 400 gsm carton with a fitted insert works for lighter bottles and lower price points."
      },
      {
        "question": "How Long Do Custom Cosmetic Boxes Take?",
        "answer": "Production is 6 to 8 business days after you approve the proof, with delivery time on top. For Christmas and Mother's Day ranges, plan at least four weeks ahead."
      },
      {
        "question": "Can You Print a White Logo on Kraft Cosmetic Boxes?",
        "answer": "Usually not. Most digital printing can't lay down white ink on brown kraft, so white areas show as brown. Choose white SBS board or black kraft with foil instead."
      },
      {
        "question": "Can I Get a Sample of My Cosmetic Box First?",
        "answer": "Yes. A printed sample of your design is free, and you only pay shipping. Test the fit with your real bottle, and check the ingredient text is easy to read."
      }
    ]
  },
  {
    "slug": "custom-folding-cartons",
    "aliases": [
      "folding-cartons"
    ],
    "title": "Custom Folding Cartons",
    "metaTitle": "Custom Folding Cartons Australia | Australian Custom Boxes",
    "metaDescription": "Printed folding cartons in 250 to 400 gsm SBS or kraft. Tuck end, reverse tuck or auto-lock bottom, from 50 units. Free dieline, proof and sample.",
    "heroDescription": "Custom folding cartons from Australian Custom Boxes are printed paperboard boxes in 250 to 400 gsm SBS or kraft board. Pick a straight tuck, reverse tuck or auto-lock bottom closure, add a hang tab or window, and order from 50 units with a free dieline, digital proof and printed sample.",
    "atAGlance": "Custom folding cartons are printed 250 to 400 gsm SBS or kraft paperboard boxes with straight tuck, reverse tuck or auto-lock bottoms, shipped flat for retail and food. Made in Australia from 50 units.",
    "heroImage": "/images/products/folding-cartons/Custom Tuck Boxes/Custom-Tuck-Boxes.webp",
    "startingPrice": "$0.55",
    "starting50Total": "$145.00",
    "minOrder": "50 units",
    "leadTime": "6–8 business days",
    "materialSummary": "250–400 gsm white SBS or brown/white/black kraft paperboard",
    "secondaryCta": {
      "text": "Explore custom retail boxes",
      "href": "/custom-retail-boxes"
    },
    "guideSections": [
      {
        "heading": "Pick Your Folding Carton Closure Before Anything Else",
        "paragraphs": [
          "Start with the closure, because it decides how your carton holds weight, how fast you can pack it and what it costs. Three questions settle it:",
          "Is the product light (a lip balm, a tea sachet pack, a serum bottle)? A tuck end carton is enough.",
          "Does it have weight or sit upright on a shelf (a glass jar, a supplement tub)? Choose an auto-lock bottom.",
          "Will it hang on a peg hook rather than stand? Add a hang tab.",
          "A folding carton is a printed paperboard box that's cut, creased and glued along one side seam, then shipped to you flat. You fold it into shape when you pack it. That's the difference from a corrugated carton, which has a fluted middle layer and is built for posting and freight. In Australia people use \"carton\" for both, so it's worth being clear on the quote.",
          "From 50 units. Every style starts at 50 cartons, so you can test a design before a bigger run.",
          "Your size, to the millimetre. We build the dieline around your product's inside dimensions, not a stock size.",
          "Board from 250 to 400 gsm. White SBS for sharp colour, or brown, white or black kraft.",
          "Free dieline, digital proof and printed sample. You only pay sample shipping.",
          "6 to 8 business days. Production starts when you approve the proof, with delivery Australia-wide on top.",
          "Send your product size, weight and quantity. We reply with a price and a recommended closure within 2 working hours."
        ]
      },
      {
        "heading": "Which Folding Carton Style Fits Your Product",
        "paragraphs": [
          "Here's how we steer buyers. The weights are our starting guide, not a rating. Board weight, carton size and how the box is handled all shift them, so your printed sample is the real test.",
          "Our custom tuck boxes are the straight tuck style. They're the right pick when the product is light and you want the front panel uninterrupted for your logo, such as a boxed card set or a small tube.",
          "Choose reverse tuck end boxes when you want the cheapest everyday retail carton. The opposite-facing tucks keep the glue flap at the back and resist popping open on a shelf, which makes them a common choice for skincare and supplement cartons.",
          "When a product has weight, a tuck base is the weak point. Our tuck top auto lock boxes pair a reopenable tuck lid with a crash-lock base, so a candle jar or a 500 ml bottle sits on a flat, locked floor.",
          "If the base is the whole point, for example a heavy product that gets packed in volume, go to auto lock bottom cartons. The crash-lock base is pre-glued, so it springs into shape as you open the carton and needs no tape.",
          "Pick six corner boxes when the customer should lift the lid and see everything at once, like a gift set or folded apparel. For pegboard retail, printed hang tab boxes put a die-cut slot above the carton so it hangs at eye level. And choose custom hexagon boxes when shape matters more than packing speed, such as a seasonal gift range."
        ],
        "table": {
          "headers": [
            "Style",
            "How it closes",
            "Best for",
            "Packing",
            "Watch out for"
          ],
          "rows": [
            [
              "Straight tuck end (STE)",
              "Top and bottom tucks fold the same way",
              "Light items, roughly under 250 g, with a clean front panel",
              "Fast by hand",
              "Base can open under weight"
            ],
            [
              "Reverse tuck end (RTE)",
              "Top and bottom tucks fold opposite ways",
              "Light retail, cosmetic and supplement items",
              "Fast by hand, also suits machines",
              "Same base limit as STE"
            ],
            [
              "Tuck top auto lock",
              "Tuck lid, pre-glued crash-lock base",
              "Jars, bottles, heavier items up to about 1 kg",
              "Base pops into place when opened",
              "Extra glue points add a little cost"
            ],
            [
              "Auto lock bottom",
              "Pre-glued crash-lock base",
              "When the base carries the load",
              "Fastest to erect",
              "Plan the top closure on the quote"
            ],
            [
              "Six corner",
              "Tray glued at six points, hinged lid",
              "Gift sets, apparel, items lifted out from above",
              "Pops up from flat",
              "Uses more board than a tuck carton"
            ],
            [
              "Hexagon",
              "Six-sided body, folding lid",
              "Gifts, candles, confectionery",
              "Slower to fold",
              "Higher cost per box"
            ]
          ]
        }
      },
      {
        "heading": "Paperboard Weight for Folding Cartons by Product Weight",
        "paragraphs": [
          "Heavier board isn't automatically better. It costs more, it can crack along the folds if the grain direction runs the wrong way, and a tuck that's too stiff is hard to close. Match gsm to the job.",
          "The thickness of the board is called its caliper. You'll see American suppliers quote it in points (pt), while Australian printers quote gsm. If a supplier quotes 18 pt, ask for the gsm so you can compare like for like."
        ],
        "table": {
          "headers": [
            "Board",
            "Typical use",
            "Notes"
          ],
          "rows": [
            [
              "250 to 300 gsm SBS",
              "Small, light items such as lip balm, tea bags, cards",
              "Thin board flexes; keep cartons small"
            ],
            [
              "300 to 350 gsm SBS",
              "Most retail and cosmetic cartons",
              "Our usual starting point for folding cartons"
            ],
            [
              "350 to 400 gsm SBS",
              "Larger cartons, glass, auto-lock bottoms, hang tabs",
              "Stiffer panels, crisper edges"
            ],
            [
              "Kraft paperboard (same range)",
              "Natural-look tea, candle, soap and gift cartons",
              "Colours print darker on brown kraft"
            ]
          ]
        }
      },
      {
        "heading": "SBS, Kraft or Black Kraft Carton Board",
        "paragraphs": [
          "SBS (solid bleached sulphate) is white all the way through, with a smooth coated face. It gives the truest colour, so it's the board to use when your brand pink or navy must match last year's run.",
          "Brown kraft looks earthy and hides scuffs. The trade-off is colour: ink sits on top of the brown, so everything prints darker and duller, and most digital presses can't lay down white ink on kraft. A white logo on brown kraft usually isn't possible. White kraft sits in between, and black kraft suits gold or silver foil.",
          "Not sure? Order free printed samples on two boards (you only pay shipping) and hold them next to your product."
        ]
      },
      {
        "heading": "Hand Packing or Machine Filling Changes the Bottom",
        "paragraphs": [
          "Here's a question most suppliers never ask: who's packing your cartons?",
          "If you pack 200 orders a week by hand, straight tuck and reverse tuck cartons are fast. You push the base tucks in, drop the product in and close the lid, with no glue or tape. Auto-lock bottoms are faster again, because one squeeze of the flat carton pops the base into place.",
          "On an automated packing line, auto-lock and reverse tuck styles are the usual choice, and the line may seal the top with glue rather than a tuck. Tell us how you pack so the dieline matches your process.",
          "Crash-lock bases also stack better. If cartons sit in a tall pile in a warehouse or on a pallet, a locked floor holds its shape where a tuck base can bow."
        ]
      },
      {
        "heading": "Hang Tabs, Windows and Glue Lines on Printed Cartons",
        "paragraphs": [
          "These three add-ons change how a carton is made, so decide on them before artwork.",
          "Hang tabs. The tab extends from the back panel with a euro slot or round hole for a peg hook. On heavier products we suggest a folded, double-thickness tab so the hole doesn't tear. A hang tab needs board at the stiffer end of the range, around 350 gsm.",
          "Windows. A die-cut opening lets shoppers see the product. It can be left open or covered with a clear film patch glued inside the carton (window patching). The film adds a production step and a little cost, and it makes the carton harder to recycle, so only add one if seeing the product helps it sell. Tell us on your quote request and we'll confirm the window for your style and size.",
          "Glue lines. Every folding carton has at least one glue line, the side seam where the glue flap joins the carton body. Tuck end cartons have just that one. Auto-lock bottoms add extra glue points on the base, and six corner trays are glued at the corners. More glue points mean a little more cost and time, which is why a tuck carton is the cheapest style to make."
        ]
      },
      {
        "heading": "Printing and Finishes for Printed Folding Cartons",
        "paragraphs": [
          "Digital printing suits short runs and designs with lots of colours. There are no plates, so setup stays low and you can change designs between orders. Offset printing suits bigger runs and gives the sharpest detail and closest Pantone matching, with a higher setup cost that's spread across more cartons. Flexo is the cheaper route for very large runs of simple one or two colour artwork. All three print in CMYK, and we match Pantone colours when you need exact brand colours.",
          "Finishes we offer:",
          "Matte or gloss lamination protects the print from scuffs on the shelf.",
          "Soft-touch lamination gives a velvety feel that suits beauty cartons.",
          "Foil stamping adds a metallic logo, and works well on black kraft.",
          "Spot UV puts a gloss layer on one area, like a logo on a matte carton.",
          "Embossing lifts the logo so you can feel it.",
          "One finish done well usually beats three. Each adds a tool or a step, and lamination on heavy board makes accurate score lines matter even more, or the folds can crack."
        ]
      },
      {
        "heading": "What Custom Folding Cartons Cost in Australia",
        "paragraphs": [
          "Price per carton comes down to quantity first, then size, board, closure style, print method and finishes. A straight tuck carton in 300 gsm SBS with no finish is the cheapest build. A hexagon carton with soft-touch and foil sits at the top.",
          "To give you a real number, we checked one Australian online printer's public price list on 17 November 2026. For small, fixed-size, digitally printed tuck-style cartons in 310 gsm board, single-sided:",
          "100 cartons at 35 x 35 x 110 mm: about $1.64 each ($163.55 inc GST)",
          "100 cartons at 60 x 60 x 120 mm: about $2.84 each",
          "50 cartons at 70 x 70 x 70 mm: about $3.75 each",
          "That's market pricing, not our quote. Those cartons come in set sizes only, and custom sizes, heavier board, auto-lock bases or finishes all change the price. Treat it as a rough guide to where short runs sit.",
          "Every Australian Custom Boxes quote includes GST and shows two or three quantities, so you can see where the unit price drops."
        ]
      },
      {
        "heading": "50 Cartons in Australia or 500 From Offshore",
        "paragraphs": [
          "Overseas carton printers often look cheaper per box. Check the full picture first. One large overseas printer we checked in November 2026 lists a 500-piece minimum for its tuck top auto bottom cartons and quotes 10 to 20 days after proof approval. Its prices are ex-works Shanghai, so freight, import costs and transit time come on top.",
          "That can make sense for a proven product at volume. For a launch, a new size or a seasonal run, it ties up cash in cartons you may change after the first batch.",
          "Our minimum is 50 cartons, production is 6 to 8 business days after you approve the proof, and cartons are made in Australia and delivered Australia-wide. Order 50 or 100, check them on the shelf, then scale."
        ]
      },
      {
        "heading": "When a Folding Carton Is the Wrong Box",
        "paragraphs": [
          "We'd rather tell you now than after the run.",
          "Posting the carton on its own? A paperboard folding carton isn't a shipping box. For e-commerce, put it inside a corrugated shipper, or use a corrugated mailer instead.",
          "Heavy products: above about 1 kg, even an auto-lock base in 400 gsm is working hard. Look at corrugated or rigid packaging.",
          "Liquids that might leak: paperboard isn't waterproof. Seal the bottle or jar first.",
          "Keepsake or luxury gifts: if the box should last for years, rigid greyboard (1.5 to 3 mm) feels more substantial than any folding carton.",
          "For shelf-led ranges beyond cartons, see our custom retail boxes."
        ]
      },
      {
        "heading": "Artwork and Dieline Rules for Tuck End Cartons",
        "paragraphs": [
          "We send a free dieline: a flat template of your carton showing every panel, tuck flap, dust flap, glue flap, cut and score line. Put your artwork on it, or send us your logo and colours and we'll lay it out.",
          "If you design it yourself:",
          "Add 3 mm bleed past every cut line.",
          "Keep text and logos at least 3 mm inside folds and cuts.",
          "Leave the glue flap free of ink, or the glue may not hold.",
          "Check which way the top tuck opens, so your logo isn't upside down when the lid lifts.",
          "Use CMYK, or give Pantone codes for exact colours, with images at 300 dpi.",
          "Send a vector PDF or AI file where you can.",
          "Always give us inside dimensions (length x width x depth). Mixing up inside and outside sizes is the most common reason a carton doesn't fit. Add about 1 to 2 mm clearance on each side for a snug retail fit, more if there's an insert."
        ]
      },
      {
        "heading": "Ordering Custom Folding Cartons Step by Step",
        "paragraphs": [
          "Quote. Send product size, weight, quantity (from 50) and how you'll pack. We reply within 2 working hours with a recommended closure and board.",
          "Dieline. We send a free template sized to your product.",
          "Artwork. You supply the design, or we lay it out.",
          "Proof. You approve a free digital proof. A free printed sample is available, and you only pay shipping.",
          "Production. Printing, die-cutting, creasing and gluing take 6 to 8 business days after proof approval.",
          "Delivery. Cartons arrive flat, glued along the side seam, packed in outer cartons and ready to fold. Flat cartons take a fraction of the shelf space of assembled boxes."
        ]
      },
      {
        "heading": "Food Cartons, PFAS and Honest Recycling Claims",
        "paragraphs": [
          "If the carton holds food, such as tea, cereal, biscuits or chocolate, ask for food-grade paperboard. Our food board is grease-resistant with no added PFAS. Australia banned the manufacture, import and use of three PFAS chemicals (PFOS, PFOA and PFHxS), including in packaging, from 1 July 2025 (verify current rules for your product). For takeaway and bakery formats, see our custom food boxes.",
          "On recycling, an uncoated paperboard carton is the simplest to recycle. Plastic lamination and film windows make it harder. Be specific on pack: the ACCC expects green claims to be backed by evidence, so \"Recycle me: flatten and place in your kerbside bin\" is safer than \"eco-friendly\". We don't hold FSC certification, so we can't supply FSC-labelled cartons, and using the Australasian Recycling Label requires APCO membership."
        ]
      },
      {
        "heading": "Who Buys Printed Folding Cartons",
        "paragraphs": [
          "Folding cartons suit product brands moving off stock boxes. Think supplements, candles, tea and coffee, small electronics and toys. Skincare and beauty is a natural fit, and our custom cosmetics boxes cover serum, lipstick and soap formats. Agencies order them for client launches because they need an accurate dieline and Pantone matching. Marketing teams use short runs of 50 to 200 for PR kits and trade samples."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What Is a Folding Carton?",
        "answer": "A folding carton is a printed paperboard box, usually 250 to 400 gsm, that's die-cut, creased and glued along one side seam, then delivered flat. You fold it into shape when packing. It's used for retail products such as cosmetics, supplements and tea. A corrugated carton has a fluted middle layer and is built for shipping instead."
      },
      {
        "question": "What Is the Difference Between Straight Tuck and Reverse Tuck End?",
        "answer": "On a straight tuck end (STE) carton, the top and bottom tucks fold toward the same panel. On a reverse tuck end (RTE) carton, they fold in opposite directions. RTE is the common everyday retail carton. STE keeps the front panel clean, which suits light items where the front display matters most."
      },
      {
        "question": "When Should I Choose an Auto Lock Bottom?",
        "answer": "Choose an auto-lock (crash-lock) bottom when the product has weight, is glass, or stands upright on a shelf. The pre-glued base locks into place when you open the flat carton, so it packs fast and holds a flat floor. It costs a little more than a tuck base because of the extra glue points."
      },
      {
        "question": "What Is the Minimum Order for Custom Folding Cartons?",
        "answer": "Our minimum is 50 cartons for every style. Smaller runs cost more per carton because setup is shared across fewer boxes, so ask us for prices at two or three quantities."
      },
      {
        "question": "How Long Do Custom Folding Cartons Take?",
        "answer": "Production takes 6 to 8 business days after you approve your proof, then delivery time depends on your location. Plan extra time ahead of October to December."
      },
      {
        "question": "What gsm Should My Folding Carton Be?",
        "answer": "Most folding cartons work in 300 to 350 gsm SBS. Use 250 to 300 gsm for very small, light items, and 350 to 400 gsm for larger cartons, glass products, hang tabs and auto-lock bottoms."
      },
      {
        "question": "Can I Post Folding Cartons Without an Outer Box?",
        "answer": "We don't recommend it. Paperboard cartons are built for the shelf, not the post. Pack them in a corrugated shipper, or choose a corrugated mailer for direct-to-customer orders."
      },
      {
        "question": "Are Your Folding Cartons Food Safe?",
        "answer": "We offer food-grade, grease-resistant paperboard with no added PFAS for food cartons. Tell us the food type on your quote request, so we specify the right board."
      }
    ]
  },
  {
    "slug": "custom-gift-boxes",
    "aliases": [
      "gift-boxes"
    ],
    "title": "Custom Gift Boxes",
    "metaTitle": "Custom Gift Boxes Australia, From 50 Units | ACB",
    "metaDescription": "Custom printed gift boxes in rigid, mailer or carton styles. 6 to 8 business days after proof, from 50 units, free dieline and sample. Get a quote.",
    "heroDescription": "Custom gift boxes from Australian Custom Boxes are printed with your logo and built around what goes inside: rigid greyboard for keepsake gifts, corrugated mailers for gifts that travel, paperboard cartons for bigger runs on a budget. Order from 50 units, with a free dieline, digital proof, and printed sample.",
    "atAGlance": "Custom gift boxes are printed rigid, mailer or paperboard boxes built around the gift, for corporate, Christmas and subscription orders, planned around Australia Post cut-offs. Made in Australia from 50 units.",
    "heroImage": "/images/products/gift-boxes/Custom Corporate Gift Boxes/Rigid Corporate Gift Boxes.webp",
    "startingPrice": "$1.65",
    "starting50Total": "$325.00",
    "minOrder": "50 units",
    "leadTime": "6–8 business days",
    "materialSummary": "1.5–3 mm rigid greyboard, E/B-flute mailers & 300–350 gsm SBS cartons",
    "secondaryCta": {
      "text": "Explore luxury rigid styles",
      "href": "/custom-rigid-boxes"
    },
    "guideSections": [
      {
        "heading": "Custom Gift Boxes Planned Back From Your Date",
        "paragraphs": [
          "Your gifts need to be in 200 inboxes, including Perth and Darwin, before Christmas. The date that matters isn't 25 December. It's the Australia Post cut-off, which in 2026 is Friday 18 December for metro Parcel Post from Sydney or Melbourne to WA, and Wednesday 16 December to the NT.",
          "Count back from there and the box order is due much sooner than most teams expect. We plan every gift box order that way.",
          "6 to 8 business days. Production starts the day you approve your proof. Delivery time sits on top.",
          "From 50 units. The same minimum for rigid, mailer and carton styles, so a 60-person team gift is a normal order.",
          "Free dieline, digital proof and printed sample. You check fit and colour before the run. You only pay sample shipping.",
          "Quote reply within 2 working hours. Send item sizes, quantity and your deadline.",
          "Made in Australia. Delivered Australia-wide."
        ]
      },
      {
        "heading": "Which Gift Box Fits Your Order",
        "paragraphs": [
          "Start with the occasion and how the gift reaches the person. That narrows the choice to one or two products.",
          "Choose custom corporate gift boxes when the box carries your company's brand to clients, staff or event guests, and every unit in the batch has to look the same. This is where onboarding packs, long-service gifts, conference kits and corporate hamper boxes sit.",
          "Pick custom Christmas gift boxes when the design is seasonal and the deadline is fixed. They suit retail Christmas ranges and end-of-year client gifts, and they're the order to book earliest.",
          "Go with printed subscription boxes when you send a gift-style box on repeat, monthly or quarterly. Colour needs to match from batch to batch, so Pantone matching matters more here than anywhere else in this range.",
          "Some gift orders are really a format question. If the box will be kept on a desk or shelf, magnetic closure gift boxes give the clean snap shut people associate with a proper present. Candle brands building a Christmas set usually want candle gift boxes sized around the jar, with an insert to stop glass moving. For events where people carry the gift away, branded gift paper bags are often the better buy than a box. And a sheet of custom printed tissue paper inside a plain-printed box costs far less than printing the inside panels.",
          "Need the full set of luxury formats, including drawer, lid and base and collapsible styles? See our custom rigid boxes range."
        ]
      },
      {
        "heading": "Rigid, Mailer or Folding Carton Gift Boxes",
        "paragraphs": [
          "This choice moves the price more than any other. The short rule: if the box is part of the gift, go rigid. If it has to survive the post on its own, go mailer. If you need a lot of them at a low unit cost, go folding carton.",
          "Rigid board is thick. A 2 mm greyboard wall, plus the wrap and a lid that overlaps the base, adds several millimetres to every outside measurement. That matters when you're fitting boxes into an outer shipping carton, so give us inside sizes and we'll work out the outside.",
          "When the gift is posted, many teams pair a rigid box with a plain or printed outer. Our custom mailer boxes are the usual outer, and they can carry their own branding for the moment the parcel arrives."
        ],
        "table": {
          "headers": [
            "Gift box type",
            "Material",
            "Best for",
            "Watch out for"
          ],
          "rows": [
            [
              "Rigid gift box (magnetic, lid and base, drawer)",
              "Greyboard (chipboard) 1.5 to 3 mm, wrapped in printed art paper",
              "Client and VIP gifts, awards, bottles, anything meant to be kept",
              "Highest unit cost and bulk; needs an outer carton to post safely"
            ],
            [
              "Mailer gift box",
              "Corrugated E-flute (about 1.6 mm) or B-flute (about 3 mm), white or kraft",
              "Gifts posted straight to homes, subscription and PR kits",
              "Feels less formal than rigid; print inside costs extra on short runs"
            ],
            [
              "Folding carton gift box",
              "Paperboard (SBS) 300 to 350 gsm, or kraft paperboard",
              "Event giveaways, chocolates, small retail gift sets",
              "Light protection only; not for glass or heavy items in the post"
            ]
          ]
        }
      },
      {
        "heading": "Christmas 2026 Gift Box Timeline, Worked Backwards",
        "paragraphs": [
          "Here's a worked example. Say you're sending 200 client gift boxes from Sydney, some to Perth, by Australia Post Parcel Post. These are example planning figures; your own freight and packing times may differ.",
          "Fri 18 Dec: last day to lodge. Australia Post's 2026 metro cut-off for Parcel Post from NSW to WA (checked 17 November 2026). Same-state sends get until Tue 22 Dec. NT is Wed 16 Dec.",
          "Fri 11 Dec: boxes in your office. Packing 200 gift boxes by hand takes about a week once you count inserts, cards, tissue and taping outers.",
          "Fri 4 Dec: boxes leave production. Allow up to 5 business days for delivery to a metro address, longer for regional areas and WA.",
          "Fri 20 Nov: proof approved. That gives the full 10 business days of production. The 8-day best case moves this to Tue 24 Nov, but don't plan on it.",
          "Tue 17 to Wed 18 Nov: artwork and dieline back to us. One round of changes and a sign-off from whoever owns the brand.",
          "So for interstate Christmas gifts, proof approval needs to land roughly four weeks before the posting cut-off. Add another week if you want to hold a printed sample first, and more again if a client or legal team has to approve the artwork. Approval delays hold up more gift orders than production does.",
          "The same maths works for any date: an EOFY thank-you in late June, a product launch, a conference. Give us the date the gift must be in someone's hands and we'll tell you the latest day to approve."
        ]
      },
      {
        "heading": "Inserts and Kitting for Branded Gift Boxes",
        "paragraphs": [
          "Choose the items first, then size the box. A 750 ml wine bottle or an A5 notebook will decide the inside dimensions, and finding that out after the boxes arrive is an expensive mistake.",
          "Inserts hold each item in place and make the box look intentional when the lid comes off. We cut them from cardstock for light items such as cards and small accessories, or corrugated board when a bottle or jar needs real support. A die-cut insert gives each item its own cavity. A simple divider is cheaper and works when items are similar in size.",
          "Plan the packing as its own job. Someone has to fold or open each box, fit the insert, place the items, add a message card and close it. For 30 boxes that's an afternoon. For 200 it's closer to a week of someone's time, so decide early who does it and where.",
          "Three more habits that save grief:",
          "Order 10 to 15% spares. New clients appear in December, and a box gets dented in transit.",
          "Keep chocolate and other heat-sensitive items out of December parcels unless you can ship them fast. Depots and trucks get hot.",
          "Collect recipient addresses before artwork, not after production."
        ]
      },
      {
        "heading": "Print and Finishes for Custom Printed Gift Boxes",
        "paragraphs": [
          "On a rigid box, the print sits on the art paper wrapped around the greyboard. On a mailer or carton it goes straight onto the board. Either way, you can have full colour CMYK, Pantone matching for brand colours, and on most styles, print inside as well as out.",
          "Digital printing suits most gift runs under a few hundred units and lets you change the design between orders. Offset gives sharper detail and closer colour on bigger runs. Flexo is for large, simple one or two colour jobs, such as a logo on kraft.",
          "Finishes are where gift packaging earns its keep:",
          "Soft-touch lamination for a velvety feel on dark boxes.",
          "Matte or gloss lamination to stop scuffs, which show fast on black and navy.",
          "Foil in gold, silver or rose gold, usually on the logo.",
          "Embossing so the logo can be felt.",
          "Spot UV to make one element shine against a matte box.",
          "Foil and embossing need a vector logo (AI, EPS or vector PDF). A logo saved from your website won't work. One finish done well usually beats three, and each one adds a setup step and cost.",
          "Personalised gifts don't always need personalised boxes. A printed belly band or message card can carry a name or a team message, while the box stays the same for everyone. If you plan to tie ribbon around a rigid or magnetic box yourself, tell us so the design leaves room for it."
        ]
      },
      {
        "heading": "What Custom Gift Boxes Cost in Australia",
        "paragraphs": [
          "Unit price comes from five things: the box type, its size, the quantity, how much is printed, and the finishes. Rigid costs the most because of the greyboard core and wrapped art paper. Mailers sit in the middle. Folding cartons are usually the cheapest per unit at volume.",
          "To give you a feel for the market, we checked public Australian listings on 17 November 2026. One stock black magnetic lid gift box (300 x 238 x 100 mm) with a screen-printed logo was listed at about $14.91 each at 50 units and $13.64 at 100. At 1,000 or more it fell to about $11.78 (we converted the ex-GST list prices to inc GST). That's a stock box with a logo, not a fully printed custom size. Small digitally printed mailer boxes in runs of 100 sat at around $2.50 to $5 each in our November 2026 check. This is market pricing, not our quote.",
          "Minimums vary just as widely. Public listings we checked ranged from 25 units to 1,000 units, with one high-minimum supplier quoting 3 to 4 weeks by air freight or about 8 weeks by sea after sign-off.",
          "Our minimum is 50 units for every gift box style, with 6 to 8 business days of production after you approve your proof. Every quote includes GST and shows two or three quantities, so you can see where the price drops."
        ]
      },
      {
        "heading": "When a Custom Gift Box Is the Wrong Buy",
        "paragraphs": [
          "If your deadline is under two weeks away and the gifts have to post interstate, a custom printed box probably won't make it once production and freight are counted. A stock box with a printed sticker, or a custom stickers seal on plain packaging, is the honest answer.",
          "If you need fewer than 50, our minimum won't suit you.",
          "And if most recipients will open the gift at a single event and leave the box behind, a printed gift bag does the same job for less. Save rigid boxes for gifts people will keep.",
          "On recycling: magnets, heavy lamination and large foil areas all make a box harder to recycle. If recyclability matters to your company's commitments, choose an unlaminated paperboard or corrugated box, and keep any claim you print specific. The ACCC expects green claims to be backed by evidence."
        ]
      },
      {
        "heading": "How to Order Custom Gift Boxes",
        "paragraphs": [
          "Quote. Send the items going in the box (or their sizes), the quantity from 50, and your deadline. We reply within 2 working hours with a recommended style and price.",
          "Dieline. We send a free flat template sized to your items, with inserts marked.",
          "Artwork. Place your design on the dieline, or send your logo and brand colours and we'll lay it out.",
          "Proof and sample. Approve a free digital proof. Want to hold one first? A printed sample is free; you pay shipping.",
          "Production. 6 to 8 business days from proof approval.",
          "Delivery. Australia-wide. Metro deliveries usually arrive sooner than regional areas and WA.",
          "Find the rest of what goes in a gift order, including tissue and stickers, in our packaging accessories range."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What Is the Minimum Order for Custom Gift Boxes?",
        "answer": "Our minimum is 50 units for every gift box style, including rigid, magnetic, mailer and folding carton boxes. Smaller runs cost more per box because setup is shared across fewer units, so ask for prices at two quantities."
      },
      {
        "question": "How Long Do Custom Gift Boxes Take?",
        "answer": "Our lead time is 6 to 8 business days of production after you approve your proof, then delivery time is added. For Christmas, count back from the Australia Post cut-off for your furthest recipient, not from 25 December."
      },
      {
        "question": "When Should I Order Christmas Gift Boxes?",
        "answer": "For 2026 interstate gifts, approve your proof by about Friday 20 November to post by the Friday 18 December WA cut-off, assuming a week of packing. Allow another week for a printed sample."
      },
      {
        "question": "Rigid or Cardboard Gift Boxes, Which Is Better?",
        "answer": "Rigid greyboard boxes (1.5 to 3 mm) feel like part of the gift and get kept. Corrugated mailers protect better in the post and cost less. Paperboard cartons are the budget option for light items."
      },
      {
        "question": "Can You Make Inserts to Hold Our Gift Items?",
        "answer": "Yes. We make cardstock or corrugated inserts cut to your items, from simple dividers to die-cut cavities. Send the item sizes with your quote request."
      },
      {
        "question": "Can I See a Sample Before the Full Order?",
        "answer": "Yes. A printed sample of your design is free; you only pay shipping. Use it to check fit, colour and finish before the run."
      },
      {
        "question": "Can You Print Our Logo in Foil?",
        "answer": "Yes. Foil comes in gold, silver and rose gold. Send a vector logo file, since a website image won't give a clean foil edge."
      },
      {
        "question": "Do You Deliver Gift Boxes Australia-Wide?",
        "answer": "Yes. We manufacture in Australia and deliver Australia-wide. Regional areas and WA take longer than metro, so build that into your plan. [HEADING2] Get a Gift Box Quote Before Your Cut-Off Send us three things: what's going in the box, how many you need (from 50) and the date the gifts must arrive. We'll recommend rigid, mailer or carton, give you the latest proof approval date, and send a quote with a free dieline within 2 working hours."
      }
    ]
  },
  {
    "slug": "custom-paper-bags",
    "aliases": [
      "paper-bags"
    ],
    "title": "Custom Paper Bags",
    "metaTitle": "Custom Paper Bags Australia, Printed With Your Logo",
    "metaDescription": "Custom printed paper bags in kraft or art paper with twisted, flat, rope or ribbon handles. From 50 bags, free proof and sample. Quote in 2 hours.",
    "heroDescription": "Custom paper bags from Australian Custom Boxes are printed carry bags made in Australia, in brown or white kraft, laminated art paper or greaseproof food paper, with twisted, flat, rope or ribbon handles. Order from 50 bags, check a free digital proof, and hold a free printed sample before the run.",
    "atAGlance": "Custom paper bags are printed kraft, art paper or greaseproof bags with twisted, flat, rope or ribbon handles, with unlaminated options for SA and ACT bag bans. Made in Australia from 50 bags.",
    "heroImage": "/images/products/paper-bags/Custom Luxury Paper Bags/Luxury Paper Bags.webp",
    "startingPrice": "$0.18",
    "starting50Total": "$60.00",
    "minOrder": "50 units",
    "leadTime": "6–8 business days",
    "materialSummary": "100–120 gsm brown/white kraft, 157–190+ gsm art paper, greaseproof SOS food paper",
    "secondaryCta": {
      "text": "Explore custom gift boxes",
      "href": "/custom-gift-boxes"
    },
    "guideSections": [
      {
        "heading": "Custom Paper Bags Priced by Handle and Paper Weight",
        "paragraphs": [
          "Two bags can both be called custom paper bags and sit a dollar or more apart per unit. A 110 gsm brown kraft bag with a flat paper handle is the cheapest way to send a customer out the door with your logo. A 190 gsm laminated art paper bag with satin ribbon handles is what a jeweller or perfume brand hands over. Most of the price gap comes from two decisions: the handle and the paper weight.",
          "So we start there. Tell us what goes in the bag, how heavy it is and where it's handed out, and we'll recommend a paper, a handle and a size before you think about artwork.",
          "Free dieline. A flat template of your bag showing every panel, gusset and fold line.",
          "Free digital proof. You see exactly where your logo sits on every panel before anything is printed.",
          "Free printed sample. Hold your actual bag in your hand before the full run. You only pay sample shipping.",
          "Quote within 2 working hours. Send your size and quantity, and we reply the same working day.",
          "From 50 bags. Test a design or a new store with a short run before you commit to thousands.",
          "6 to 8 business days. Production starts when you approve your proof, with delivery time on top.",
          "Made in Australia. Delivered Australia-wide, with Pantone colour matching for brand colours."
        ]
      },
      {
        "heading": "Which Custom Paper Bag Fits Your Shop",
        "paragraphs": [
          "Start with what the bag has to do, then pick the matching style. Each one has its own page with sizes and options.",
          "If you sell jewellery, fragrance, cosmetics or fashion at a higher price point, choose custom luxury paper bags, built on laminated art paper with ribbon or rope handles and finishes such as foil. Check the SA and ACT rule further down before ordering them for stores there.",
          "For boutiques that want a soft, gift-style carry, paper bags with string handles use rope or string threaded through punched holes, which suits lighter items and a handmade look.",
          "When cost per bag and a natural look matter most, custom kraft paper bags in brown or white kraft are the working choice for cafes, markets and pharmacies.",
          "If your customers carry heavier purchases such as books, bottles or homewares, start with printed paper bags with handles, where the handle style and reinforcement patch are matched to the load.",
          "For a shop counter running hundreds of sales a week, custom retail paper bags are sized in a small, medium and large set so staff always have the right bag.",
          "When the bag is part of the present, such as Christmas, events or corporate gifting, pick custom gift paper bags with full-colour artwork and a gift-wrap feel.",
          "Cafes, bakeries and takeaway shops should choose custom food paper bags, made from greaseproof food paper so buttery pastries and hot snacks don't stain through."
        ]
      },
      {
        "heading": "Twisted, Flat, Rope or Ribbon Handles Compared",
        "paragraphs": [
          "The handle sets the cost, the carrying weight and how the bag feels in the hand. We make bags with four handle styles: twisted paper, flat paper, rope or string, and ribbon. The paper weights and load ratings in the table are typical market specs from Australian suppliers we checked in November 2026, not our spec sheet.",
          "A torn handle is the classic paper bag complaint, and it usually isn't the handle that fails. It's the glue point or the missing reinforcement patch behind it. For loads over a few kilograms, ask for a reinforcement patch inside the top fold and a heavier paper rather than a fancier handle."
        ],
        "table": {
          "headers": [
            "Handle",
            "How it's made",
            "Typical paper",
            "Where it fits",
            "Trade-off"
          ],
          "rows": [
            [
              "Flat paper handle",
              "A paper tape loop, often double layer around 25 mm wide, glued inside the top return",
              "100 to 120 gsm kraft",
              "High-volume retail, takeaway, markets",
              "Cheapest, but it looks plain and can cut into hands on heavy loads"
            ],
            [
              "Twisted paper handle",
              "Twisted paper cord glued inside the top fold",
              "110 to 120 gsm kraft",
              "Everyday shopping bags; one Australian supplier rates its twisted cord bags at 8 to 13 kg by size",
              "Machine-made and economical, with a slightly more finished look than flat"
            ],
            [
              "Rope or string handle",
              "Paper rope, cotton string or polypropylene (PP) rope knotted through punched holes",
              "157 gsm and heavier art paper, often laminated",
              "Boutiques, gifting, events",
              "Holds well, but PP rope is plastic and makes the bag harder to recycle"
            ],
            [
              "Ribbon handle",
              "Satin or grosgrain ribbon through punched holes",
              "157 to 190 gsm art paper",
              "Jewellery, fragrance, luxury paper bags",
              "Costs more than glued flat or twisted handles in the listings we checked, and loose knots can slip"
            ]
          ]
        }
      },
      {
        "heading": "Paper Weight in gsm and What It Carries",
        "paragraphs": [
          "We make paper bags in three papers: kraft (brown and white), coated art paper with lamination, and greaseproof food paper. Paper weight is measured in gsm (grams per square metre). The weights below are typical market specs from Australian sellers we checked in November 2026. We confirm the exact gsm for your bag on the quote:",
          "Kraft paper, 100 to 120 gsm: Brown kraft and white kraft for everyday carry bags. One national printer lists 110 gsm brown and 120 gsm white kraft.",
          "Coated art paper, 157 gsm: Usually gloss or matt laminated and printed all over, common on boutique and wine bags.",
          "Art paper, 190 gsm and up: Matt laminated with ribbon or paper tape handles, for luxury paper bags.",
          "Heavier paper resists side-wall tears and keeps its shape on the counter. It does not fix grease or moisture. A greasy pastry soaks through 150 gsm kraft just as it does through 100 gsm, so food bags need a grease-resistant paper rather than more weight. That's why our food bags use greaseproof food paper. There's no black kraft in our bag range, so for a dark bag choose art paper printed in a solid colour."
        ]
      },
      {
        "heading": "State Plastic Bag Bans Behind the Switch to Paper",
        "paragraphs": [
          "Every Australian state and territory bans lightweight plastic shopping bags, and several now go further. This is why so many shops are moving to branded paper bags. We checked these rules in November 2026. Bans change often, so confirm the current rule with your state government before you print.",
          "The row that catches retailers out is the last column. A glossy laminated \"luxury\" bag counts as a plastic-laminated paper bag in South Australia and the ACT. Our art paper bags are laminated, so we don't recommend them as shopping bags for stores in South Australia or the ACT. For those states, choose our brown or white kraft bags, which carry no plastic film, and lift the look with a full-colour print or a ribbon handle instead. Laminated art paper bags still suit shops in the other states, and SA allows empty laminated bags sold as gift bags. Tell us where the bags will be handed out when you ask for a quote."
        ],
        "table": {
          "headers": [
            "State or territory",
            "What is banned",
            "Since",
            "Plastic-laminated paper bags"
          ],
          "rows": [
            [
              "NSW",
              "Lightweight plastic bags up to 35 microns, including biodegradable and compostable",
              "1 June 2022",
              "No specific rule found. The NSW Plastics Plan (March 2026) names heavyweight plastic shopping bags for phase-out, date not yet set"
            ],
            [
              "VIC",
              "Lightweight plastic bags up to 35 microns, including biodegradable and compostable",
              "1 November 2019",
              "No specific rule found"
            ],
            [
              "QLD",
              "Plastic film bags must be at least 35 microns, contain 80% recycled content and carry 10 kg for 125 uses",
              "Lightweight ban 2018, tighter rules 1 September 2023",
              "No specific rule found; paper is listed as an alternative"
            ],
            [
              "WA",
              "All plastic shopping bags with handles, whatever the thickness",
              "1 July 2022",
              "Verify with the WA government"
            ],
            [
              "SA",
              "Heavyweight plastic bags over 35 microns, plus plastic-laminated paper and cardboard shopping bags",
              "1 September 2024",
              "Banned, except empty laminated bags sold for gift giving"
            ],
            [
              "ACT",
              "Plastic bags over 35 microns, plus plastic-laminated paper and cardboard bags",
              "1 January 2024",
              "Banned; handleless bags are exempt"
            ],
            [
              "NT",
              "Lightweight plastic bags under 35 microns",
              "September 2011",
              "No specific rule found"
            ],
            [
              "TAS",
              "Lightweight plastic bags under 35 microns",
              "November 2013",
              "No specific rule found; Hobart has its own council by-laws"
            ]
          ]
        }
      },
      {
        "heading": "Printing Logos on Kraft and White Paper Bags",
        "paragraphs": [
          "Kraft and white paper print very differently, and it's the most common surprise on a first order.",
          "White kraft and white art paper give the truest colour. If your logo uses a set brand colour such as a teal or a pale pink, print it on white and give us the Pantone code.",
          "Brown kraft shows through the ink, so colours print darker and duller. Most printers can't put white ink on kraft, which means a white logo turns brown. Bold one or two colour logos in black, navy or deep red look best on brown.",
          "We print with digital, offset and flexo, depending on quantity and design. Digital suits short runs and full-colour artwork. Offset gives sharp detail and accurate Pantone matching on bigger runs. Flexo is the economical route for simple one or two colour logos on kraft at high volume. Each spot colour (a single flat ink) is usually its own setup, so a one or two colour logo keeps setup down.",
          "Finishes such as foil stamping, spot UV, embossing and matte, gloss or soft-touch lamination can lift a gift or luxury bag. Remember the laminate rule above: for SA and ACT shopping bags, skip film lamination and pick a kraft bag."
        ]
      },
      {
        "heading": "Sizing a Branded Paper Bag Around Your Product",
        "paragraphs": [
          "Paper bags are measured as width x gusset x height. The gusset is the folded side panel that gives the bag depth, and getting it wrong is why a boxed product won't slide in or a bag splits at the corner.",
          "A working method:",
          "Measure your largest item, including any box or tissue paper around it.",
          "Add about 10 mm each side to the width so it slides in without forcing.",
          "Set the gusset at the item's depth plus about 20 mm.",
          "Add 40 to 60 mm to the height so the top fold and handles clear the product.",
          "For example, a hypothetical candle gift box measuring 250 x 80 x 300 mm needs a bag of about 270 x 100 x 350 mm. Handle height sits on top of that, and one supplier's twisted cord handles add 9 cm. If you sell three or four product sizes, a set of three bag sizes usually covers the range. Your free dieline shows every panel at full size, so you can check fit on screen before the printed sample arrives."
        ]
      },
      {
        "heading": "What Custom Printed Paper Bags Cost in Australia",
        "paragraphs": [
          "Bag price comes down to five things: quantity, paper and gsm, handle style, print colours and coverage, and finishes. In the listings we checked, ribbon and rope handles cost more than glued flat or twisted handles on the same size bag.",
          "Here's what public listings from Australian sellers showed when we checked in November 2026. This is market pricing, not our quote, and the GST basis varies by seller.",
          "Minimums and lead times swing just as much. Published minimums for printed bags ran from no minimum (with a setup fee) to 250, 2,000 and 25,000 bags. Published lead times ran from 1 to 3 weeks by air for offshore printing, 3 to 8 weeks at one Australian retailer, and about 12 to 14 weeks for imported runs. Our minimum is 50 bags, and production takes 6 to 8 business days after proof approval. Every quote shows prices at two or three quantities, with GST included."
        ],
        "table": {
          "headers": [
            "Bag type",
            "Market price range",
            "Notes from public listings"
          ],
          "rows": [
            [
              "Plain stock kraft, flat or twisted handle",
              "About $0.17 to $0.52 per bag",
              "Sold by the carton of 200 to 300; no logo"
            ],
            [
              "Plain stock art paper, rope or ribbon handle",
              "About $1.15 to $1.85 per bag",
              "Packs of 100 to 150; no logo"
            ],
            [
              "Printed full colour, short run",
              "About $5.20 to $16.50 per bag",
              "Per-bag price ladders from a promotional reseller; setup charged per logo"
            ],
            [
              "Printed, large imported runs",
              "Price on application",
              "Minimums of 2,000 bags, and 25,000 for custom food SOS bags at one supplier"
            ]
          ]
        }
      },
      {
        "heading": "Ordering Custom Paper Bags With Free Proof and Sample",
        "paragraphs": [
          "Quote. Send your item size and weight, quantity, handle and paper preference. We reply within 2 working hours.",
          "Dieline. We send a free flat template sized to your bag.",
          "Artwork. Place your design on the dieline, or send your logo and colours and we'll lay it out. Use vector files (PDF or AI) where you can, 300 dpi images at full size, and 3 mm bleed.",
          "Proof. Check the free digital proof for spelling and colour, and confirm which side faces out.",
          "Sample. Ask for a free printed sample to test the handle and fit. You pay shipping only.",
          "Production and delivery. Production takes 6 to 8 business days after proof approval. Bags are made in Australia and shipped flat Australia-wide, with delivery time on top.",
          "One Australian bag supplier notes Christmas production slots filling from September, so approve your proof early if the bags are for a November or December launch."
        ]
      },
      {
        "heading": "When a Paper Bag Is the Wrong Pick",
        "paragraphs": [
          "Paper doesn't suit everything, and we'd rather tell you now. Uncoated paper softens in rain, so open-air markets in wet months may need a reusable woven or fabric bag. Items over about 10 kg, or with sharp corners, are better in a box. Our custom gift boxes suit presentation pieces. Our custom food boxes carry hot, saucy or stacked meals that would soak through a bag."
        ]
      },
      {
        "heading": "Paper Bags With Logo and Matching Accessories",
        "paragraphs": [
          "A branded bag looks finished when what's inside matches it. Wrap purchases in custom tissue paper, seal the top fold with custom stickers, and browse the full packaging accessories range to keep colours consistent across the order.",
          "On recyclability, uncoated kraft bags with paper handles go in most kerbside recycling bins. Film lamination, PP rope and ribbon make recycling harder, so remove ribbon handles before recycling. The ACCC expects green claims to be specific, so \"Recycle me: kerbside paper\" is safer than \"eco-friendly\". For food bags, Australia restricted the PFAS chemicals PFOS, PFOA and PFHxS from 1 July 2025 (verify current). Our food bags use greaseproof food paper. Ask us for the paper's food-contact details on your quote."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What Is the Minimum Order for Custom Paper Bags?",
        "answer": "Our minimum is 50 bags for every style. Elsewhere in Australia, published minimums run from zero (with a setup fee) up to 2,000 or more bags. Ask for prices at two or three quantities so you can see where the unit price drops."
      },
      {
        "question": "How Much Do Custom Printed Paper Bags Cost?",
        "answer": "In November 2026, public Australian listings showed plain kraft bags at about $0.17 to $0.52 each by the carton, and short-run full-colour printed bags at about $5.20 to $16.50 each. That's market pricing, not our quote. Quantity and print coverage move the final price most."
      },
      {
        "question": "Which Handle Is Strongest on a Paper Bag?",
        "answer": "Rope and twisted handles glued or knotted with a reinforcement patch carry the most. One Australian supplier rates twisted cord kraft bags at 8 to 13 kg depending on size. Most handle failures come from the glue point, not the handle itself."
      },
      {
        "question": "Can You Print White Ink on Kraft Paper Bags?",
        "answer": "Most printers can't print white on brown kraft, so white areas show as brown. If your logo relies on white or pale colours, choose white kraft or white art paper."
      },
      {
        "question": "Are Laminated Paper Bags Banned in Australia?",
        "answer": "Plastic-laminated paper shopping bags are banned in South Australia (from 1 September 2024) and the ACT (from 1 January 2024), with exemptions such as empty gift bags sold in SA. Other states had no specific rule when we checked in November 2026. Our art paper bags are laminated, so for SA and ACT stores we recommend our unlaminated kraft bags. Confirm current rules with your state."
      },
      {
        "question": "Are Paper Bags Recyclable in Australia?",
        "answer": "Uncoated kraft or paper bags with paper handles go in most kerbside recycling bins when clean. Lamination, plastic rope and ribbon make recycling harder."
      },
      {
        "question": "What Size Paper Bag Do I Need?",
        "answer": "Measure your largest item, add about 10 mm each side to the width, add 20 mm to the depth for the gusset and 40 to 60 mm to the height. We check it on your free dieline."
      },
      {
        "question": "Can I Get a Sample Before Ordering Branded Paper Bags?",
        "answer": "Yes. Printed samples are free, and you only pay shipping. Use one to test the handle, the fit and the colour before the full run."
      }
    ]
  },
  {
    "slug": "custom-retail-boxes",
    "aliases": [
      "retail-boxes"
    ],
    "title": "Custom Retail Boxes",
    "metaTitle": "Custom Retail Boxes Australia, From 50 Units | ACB",
    "metaDescription": "Custom retail boxes in SBS paperboard, kraft or rigid board, sized to your product. From 50 units, 6 to 8 day production, free dieline and sample.",
    "heroDescription": "Custom retail boxes from Australian Custom Boxes are printed paperboard, kraft and rigid boxes made to your product's exact size. Add windows, hang tabs, foil or spot UV, and order from 50 units. Every order comes with a free dieline, digital proof and printed sample, with production in 6 to 8 business days.",
    "atAGlance": "Custom retail boxes are printed paperboard, kraft and rigid boxes made to your product's exact size for Australian shelves, with windows, hang tabs, foil or spot UV. From 50 units, not offshore 1,000-unit minimums.",
    "heroImage": "/images/products/retail-boxes/Custom Display Boxes/Custom Display Boxes.webp",
    "startingPrice": "$0.55",
    "starting50Total": "$145.00",
    "minOrder": "50 units",
    "leadTime": "6–8 business days",
    "materialSummary": "250–400 gsm SBS paperboard, kraft board, E-flute corrugated & 1.5–3 mm rigid greyboard",
    "secondaryCta": {
      "text": "Explore custom folding cartons",
      "href": "/custom-folding-cartons"
    },
    "guideSections": [
      {
        "heading": "Custom Retail Boxes From 50 Units, Sized to Fit",
        "paragraphs": [
          "Here's the price problem with retail packaging in Australia. The cheap online printers will take an order of 25 or 50 boxes, but only in a handful of fixed sizes. The custom factories will make any size and finish you want, but often from 1,000 units with three to eight weeks of freight on top. A small brand landing its first stockist usually needs something in between.",
          "That's the gap we fill. You get a box made to your product, with the board and finishes you choose, from 50 units.",
          "50 units minimum, any size. Every box is cut to your product's measurements, not picked from a size list.",
          "6 to 8 business days. Production starts when you approve your proof. Delivery is on top.",
          "Free dieline, digital proof and printed sample. Hold a real printed box before you pay for the run. You only cover sample shipping.",
          "Shelf features included in the quote. Windows, hang tabs, inserts and display lids are listed and priced in your quote.",
          "Made in Australia. Boxes ship flat, Australia-wide.",
          "Send us the product size, the quantity and where it will sell. We reply with a recommended box and a price within 2 working hours."
        ]
      },
      {
        "heading": "Which Retail Box Fits Your Product",
        "paragraphs": [
          "Start with how the product will be sold, then the product itself. Six formats cover most retail jobs we quote.",
          "If you sell children's products, custom toy boxes are the place to start. They suit a tuck end carton with a window so parents can see the toy, or a hang tab version for peg hooks. Heavier toys move up to E-flute corrugated.",
          "For card games, puzzles and board games, choose printed game boxes. A card deck fits a 300 to 350 gsm tuck box. A board game that will be opened hundreds of times needs a two-piece rigid lid and base, made from 1.5 to 3 mm greyboard wrapped in printed paper.",
          "When you're selling many small items from one spot, such as lip balms, sachets or snack bars by the till, go for countertop display boxes. The lid folds back into a printed header, so the shipper becomes the display.",
          "Pick gable boxes with a carry handle when the customer will carry the box out of the shop, such as gift sets, party favours or small treats. If food goes inside, we use food-grade board with no added PFAS.",
          "For bottled oils and tinctures, custom CBD oil boxes hold a dropper bottle upright with a cardstock insert. Read the TGA section below before you plan the artwork.",
          "Choose branded tissue boxes for facial tissue, wipes or hotel amenity ranges. They use a perforated tear-out panel so the box dispenses cleanly.",
          "Not on this list? Plain tuck end cartons, reverse tuck and auto lock bottoms sit in our custom folding cartons range, and a hang tab carton for peg hooks lives there too. Beauty brands should compare our cosmetics packaging boxes, which are sized for jars, tubes and droppers."
        ]
      },
      {
        "heading": "What Custom Retail Boxes Cost in Australia",
        "paragraphs": [
          "We don't publish a fixed price list, because size, board and finish change the number too much. To give you a real anchor, we checked public online prices from an Australian printer of small product boxes in November 2026. These are market prices, not our quote.",
          "Those prices come with limits. That printer offers six fixed sizes, no foil or embossing, and no custom sizes. Another national online printer starts at 25 units but prints the outside only, again in six sizes.",
          "What moves the price on a custom retail box:",
          "Quantity. Setup is shared across the run, so 250 boxes cost much less each than 50.",
          "Size and board weight. More board, or heavier gsm, costs more.",
          "Structure. A window patch, hang tab, insert or display header adds a cutting or gluing step.",
          "Print sides. Printing inside as well as outside adds cost on short runs.",
          "Finishes. Foil, spot UV and embossing each need their own tool.",
          "Every Australian Custom Boxes quote is in AUD inc GST and shows two or three quantities, so you can see where the unit price drops."
        ],
        "table": {
          "headers": [
            "Example order (market pricing, not our quote)",
            "Board",
            "Price inc GST",
            "Per box"
          ],
          "rows": [
            [
              "50 boxes, 40 x 40 x 120 mm, printed outside",
              "310 gsm coated artboard",
              "$115.38",
              "$2.31"
            ],
            [
              "50 boxes, 60 x 60 x 120 mm, printed outside",
              "310 gsm coated artboard",
              "$187.64",
              "$3.75"
            ],
            [
              "100 boxes, 90 x 50 x 90 mm, printed outside",
              "310 gsm coated artboard",
              "$283.98",
              "$2.84"
            ]
          ]
        }
      },
      {
        "heading": "SBS Paperboard GSM for Retail Boxes",
        "paragraphs": [
          "Most retail boxes are folding cartons made from SBS (solid bleached sulphate) paperboard, a white board with a smooth printing surface. Weight is given in gsm, grams per square metre. Heavier board feels stiffer in the hand and resists crushing on the shelf, but it costs more and needs wider folds.",
          "Our rule of thumb: match the board to the product's weight and how often the box gets handled.",
          "If you need an exact calliper for a retailer spec sheet, tell us and we'll confirm it with production."
        ],
        "table": {
          "headers": [
            "Board",
            "Thickness",
            "Best for",
            "Watch out for"
          ],
          "rows": [
            [
              "SBS paperboard, 250 to 300 gsm",
              "Light",
              "Small, light items such as tea sachets, cards, lip balm",
              "Creases if the product is heavy or the box is squeezed"
            ],
            [
              "SBS paperboard, 300 to 350 gsm",
              "Standard",
              "Most retail cartons: cosmetics, CBD bottles, small toys, tissue boxes",
              "The default for good reason; start here"
            ],
            [
              "SBS paperboard, 350 to 400 gsm",
              "Heavy",
              "Hang tab boxes, display boxes, heavier jars, boxes handled often",
              "Thicker folds can crack dark ink, so ask about lamination"
            ],
            [
              "Kraft paperboard (brown, white, black)",
              "Same range",
              "Natural-look and gift retail, foil on black kraft",
              "Colours print darker on brown, and white ink usually isn't possible"
            ],
            [
              "Rigid greyboard, wrapped",
              "1.5 to 3 mm",
              "Board games, keepsake and gift boxes",
              "Higher unit cost, ships bulkier"
            ],
            [
              "E-flute corrugated",
              "About 1.6 mm",
              "Heavier toys, display boxes carrying weight",
              "Print looks less crisp than on SBS"
            ]
          ]
        }
      },
      {
        "heading": "Windows, Hang Tabs and Shelf Presence",
        "paragraphs": [
          "A shopper decides fast, usually without picking the box up. Three structural choices do most of the work.",
          "Windows let buyers see the product without opening the box. They make sense when the product itself sells, such as a toy, a candle colour or a textured soap. A clear film patch keeps dust out. If you want a plastic-free box, use a die-cut opening with no film, and accept that the product can be touched. Keep windows away from fold lines, or the panel loses strength.",
          "Hang tabs turn a carton into peg-hook packaging. The tab carries the whole weight of the product, so the heavier the item, the heavier the board. As a starting point we suggest 350 gsm or more for anything over a few hundred grams, plus a loaded test with your printed sample before the full run.",
          "Shelf presence comes from the front panel. Print your sample at full size, stand it on a shelf across the room and check you can read the brand and product name. If you can't, the logo is too small or the background too busy.",
          "Leave room for a barcode on the base or back panel, clear of folds and glue flaps. Retailers scan the barcode on every unit, and a barcode that wraps over a fold may not scan at the register."
        ]
      },
      {
        "heading": "Retail Packaging for Shelves, Counters or Online",
        "paragraphs": [
          "Where the box sells changes what it needs.",
          "Shelf retail needs a strong front panel, a barcode and a box that stands up straight when it's stacked. Big grocery chains such as Woolworths and Coles set their own shelf-ready packaging requirements for dimensions, opening method and stacking strength, so get your buyer's spec sheet before you approve a dieline.",
          "Counter retail needs a display box that holds a set number of units and looks tidy when half empty. Ask us to print the inside of the tray, because shoppers see it as stock sells down.",
          "Online sales add shipping. A paperboard retail box inside a plain shipper protects the print. A retail box posted on its own will scuff and dent.",
          "At the till, many shops hand the box over in a bag. If that's your plan, match the colours with our custom paper bags on the same artwork."
        ]
      },
      {
        "heading": "Toy Box Labelling Basics in Australia",
        "paragraphs": [
          "Toy packaging carries legal weight, and we'd rather you hear it now than from a retailer's compliance team.",
          "The ACCC enforces a mandatory standard for toys for children up to and including 36 months, the Consumer Goods (Toys for Children up to and including 36 Months of Age) Safety Standard 2023. It points to AS/NZS ISO 8124.1:2023 and equivalent standards. Small parts are tested with a cylinder 31 mm wide and 57 mm long. The standard can apply even when a toy is labelled for older children, if it is commonly seen as suitable for under-threes. (Source: productsafety.gov.au, page updated 25 March 2025, checked November 2026. Verify current.)",
          "Toys that contain button batteries or coin batteries fall under separate mandatory standards that also cover packaging design and warnings. If your toy uses one, plan panel space for those warnings before you finalise artwork.",
          "What this means for your box: the age grading and any warnings belong on the pack, and they need space on the dieline. We print what you approve. We don't test toys or certify compliance, so check the standard, or ask a testing lab, before you sign off the proof."
        ]
      },
      {
        "heading": "CBD Oil Boxes and Current TGA Rules",
        "paragraphs": [
          "This is the strictest category we print for, and the rules affect the box itself as well as the bottle.",
          "In Australia, CBD products are regulated by the TGA (Therapeutic Goods Administration). The TGA moved some low-dose CBD to Schedule 3 (Pharmacist Only Medicine), capped at 150 mg a day for adults. Only products approved and listed on the ARTG (Australian Register of Therapeutic Goods) can be sold that way. When we checked in November 2026, the TGA page said no ARTG product met the Schedule 3 criteria. Other medicinal cannabis is prescription-only, through the Special Access Scheme or Authorised Prescribers.",
          "The detail that matters for packaging: the TGA says advertising medicinal cannabis to the public is prohibited, and the legal meaning of advertising includes words and images on a product's label or package. The TGA lists names, the letters CBD or THC, and cannabis leaf graphics as things that can count. The Schedule 3 decision also set limits on pack size and child-resistant closures. The child-resistant part is the bottle cap, not the carton.",
          "So get regulatory advice before you design. We'll print the carton exactly to your approved artwork, but we can't tell you what your label must say. (Sources: TGA, checked November 2026. Verify current.)"
        ]
      },
      {
        "heading": "Print and Finishes for Custom Printed Retail Boxes",
        "paragraphs": [
          "Digital printing suits most first runs. There are no plates, so 50 boxes don't carry a big setup cost, and you can change designs between orders. Offset printing takes over on bigger runs, with sharper detail and closer Pantone matching. Flexo is for very large runs of simple one or two colour designs.",
          "Finishes for retail cartons:",
          "Matte or gloss lamination protects the print from shelf scuffs and fingerprints.",
          "Soft-touch lamination adds a velvety feel, popular for cosmetics and gifts.",
          "Foil puts metallic gold, silver or rose gold on a logo.",
          "Spot UV adds a shiny layer to one area, such as a logo on a matte box.",
          "Embossing raises the logo so shoppers can feel it.",
          "One finish done well beats three fighting each other. If recyclability is the priority, skip the plastic lamination and print with water-based inks."
        ]
      },
      {
        "heading": "When a Retail Box Is the Wrong Choice",
        "paragraphs": [
          "We'd rather lose an order than sell the wrong box.",
          "If one of the online printers' fixed sizes fits your product snugly, and you only need 25 boxes with no foil, their template box may cost you less. If the box has to survive the post on its own, a corrugated mailer is the better build. A keepsake gift that should never be thrown away suits a rigid box over a folding carton. And if the product leaks, sealing it comes first, because paperboard isn't waterproof."
        ]
      },
      {
        "heading": "How to Order Retail Packaging From 50 Units",
        "paragraphs": [
          "Quote. Send the product size, quantity (from 50) and where it sells. We reply within 2 working hours.",
          "Dieline. We send a free flat template sized to your product, showing every panel, fold and window.",
          "Artwork. Place your design on the dieline, or send your logo and we'll lay it out. Use CMYK, add 3 mm bleed and give Pantone codes for exact colours.",
          "Proof and sample. Approve a free digital proof. Ask for a free printed sample (you pay shipping) to check fit, window position and hang tab strength.",
          "Production. 6 to 8 business days after proof approval.",
          "Delivery. Flat-packed, Australia-wide.",
          "October to December fills up fast. If your boxes need to be on a shelf for Christmas, approve the proof at least four weeks ahead."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What Is the Minimum Order for Custom Retail Boxes?",
        "answer": "Our minimum order is 50 units for every retail box type, in any custom size. Smaller runs cost more per box because setup is shared across fewer boxes, so ask us to quote two quantities."
      },
      {
        "question": "How Much Do Custom Retail Boxes Cost in Australia?",
        "answer": "In November 2026, public online prices for small printed product boxes in fixed sizes sat around $2.30 to $3.75 each inc GST for 50 to 100 units. That's market pricing, not our quote. Custom sizes, windows and foil change the number, so send us your spec for a real price."
      },
      {
        "question": "What GSM Should a Retail Box Be?",
        "answer": "Most retail cartons use 300 to 350 gsm SBS paperboard. Go to 350 to 400 gsm for hang tab boxes, display boxes and heavier products, and down to 250 to 300 gsm for small, light items."
      },
      {
        "question": "Can You Add a Window or Hang Tab?",
        "answer": "Yes. Both are built into the dieline. Windows can have a clear film patch or be a plain die-cut opening, and hang tabs work best on 350 gsm or heavier board."
      },
      {
        "question": "How Long Does Retail Packaging Take?",
        "answer": "Production takes 6 to 8 business days after you approve the proof, then delivery time depends on your location. Allow four weeks or more before Christmas launches."
      },
      {
        "question": "Do You Make Toy Boxes That Meet Australian Safety Rules?",
        "answer": "We print the box and leave space for the age grading and warnings your toy needs. Compliance with the ACCC toy standards sits with the toy supplier, so check the current standard before you approve artwork."
      },
      {
        "question": "Can You Print CBD Oil Boxes?",
        "answer": "Yes, to your approved artwork. The TGA treats words and images on CBD packaging as possible advertising, so get regulatory advice on the wording and graphics first."
      },
      {
        "question": "Can I Get a Sample Before the Full Run?",
        "answer": "Yes. Printed samples of your design are free, and you only pay shipping. Use one to check fit, colour, window position and how the box sits on a shelf."
      }
    ]
  },
  {
    "slug": "custom-rigid-boxes",
    "aliases": [
      "rigid-boxes"
    ],
    "title": "Custom Rigid Boxes",
    "metaTitle": "Custom Rigid Boxes at Wholesale Rates",
    "metaDescription": "Get Custom rigid boxes manufactured in australia in any shape,style and size.Order now printed rigid boxes at wholesale rates with free shipping all over australia.",
    "heroDescription": "Custom rigid boxes from Australian Custom Boxes are built on 1.5 to 3 mm greyboard and wrapped in printed art paper. Choose magnetic closure, drawer, lid and base or collapsible styles, add a card insert and foil. Made in Australia from 50 units, with a free dieline, digital proof and printed sample.",
    "atAGlance": "Custom rigid boxes are 1.5 to 3 mm greyboard boxes wrapped in printed art paper, in magnetic, drawer, lid-and-base or collapsible styles. Australian-made from 50 units, versus typical offshore minimums of 300 to 1,000.",
    "heroImage": "/images/products/rigid-boxes/Custom Magnetic Closure Boxes/Magnetic Closure Boxes.webp",
    "startingPrice": "$1.95",
    "starting50Total": "$325.00",
    "minOrder": "50 units",
    "leadTime": "6–8 business days",
    "materialSummary": "1.5–3 mm (1,000–1,500 gsm) rigid greyboard wrapped in printed art paper",
    "secondaryCta": {
      "text": "Explore shipping mailers for outer protection",
      "href": "/custom-mailer-boxes"
    },
    "guideSections": [
      {
        "heading": "Custom Rigid Boxes Made in Australia",
        "paragraphs": [
          "Here's a job we see in many forms (this one is an example). A skincare brand has 80 gift sets to hand out at a launch event in five weeks. The overseas rigid box makers it contacted want 300 to 1,000 units and quote two to three months once freight is added. So the brand either orders four times what it needs, or hands out its best product in a plain carton.",
          "We make custom rigid boxes in Australia, starting at 50 units. That's enough for an event, a PR send or a first run of a gift set, without a pallet of spare boxes in your storeroom.",
          "50-unit minimum on every rigid style, so a launch run costs what a launch needs.",
          "6 to 8 business days of production after you approve the proof, with Australia-wide delivery on top.",
          "1.5 to 3 mm greyboard (roughly 1,000 to 1,500 gsm), wrapped in art paper printed in CMYK or matched to your Pantone colours.",
          "Free dieline, digital proof and printed sample. You check fit and colour in your hand first and only pay sample shipping.",
          "Quote reply within 2 working hours.",
          "Send us your product size, quantity and the date you need boxes by. We'll tell you which style fits and whether the date works."
        ]
      },
      {
        "heading": "Which Custom Rigid Box Style Fits Your Product",
        "paragraphs": [
          "Start with how the box will be opened and kept. Style comes second.",
          "A rigid box (also called a set-up box) is a box made from thick greyboard that holds its shape without folding or locking tabs. The board is cut, the corners are joined, and printed paper is glued over every outside surface and folded in over the edges. It is a presentation box first, and often a keepsake. People keep it, which is why brands pay more for it than for a folding carton.",
          "Choose magnetic closure boxes when the box will be opened again and again, such as a gift set, a PR kit, or a watch box. Thin magnets sit under the wrap in the lid flap and the front wall, so the lid closes with a soft click and opens with one hand. One limit: everything must sit inside the walls, because the hinged lid can't sit over a tall product.",
          "Choose luxury boxes with lids when you want a lift-off reveal, the product sits taller than the base, or you're building a hamper. This two-piece lid and base build is usually the lowest-cost rigid style. It takes a deep insert well and looks right stacked on a shelf. Variants include a full cover lid, a partial cover lid, and a shoulder and neck box, where a raised inner collar shows a contrasting colour when the lid comes off.",
          "Choose rigid sliding drawer boxes for jewellery, chocolates, tea or anything you want revealed slowly. A wrapped tray slides out of a sleeve, often with a ribbon pull. The tray has to slide without sticking or falling out, so the fit is tighter than a lid box and the price is usually higher.",
          "Choose collapsible rigid boxes when freight or storage is the problem. They ship flat and fold up at your packing bench, often with built-in adhesive strips. The trade-off is a visible fold line on the inside walls, which most customers never notice.",
          "Choose custom presentation boxes for awards, pens, watches, corporate sets and book-style hinged boxes that open like a cover, where the insert cavity does most of the work.",
          "Choose rigid match boxes for small items: sample kits, business cards, jewellery or wedding favours. It's the matchbox shape (a small sleeve and a push-out tray) made from rigid board, so it feels heavier than its size."
        ]
      },
      {
        "heading": "Greyboard, Wrap Paper and Board Thickness",
        "paragraphs": [
          "Thicker isn't always better. Match board to load. A 3 mm board on a small jewellery box looks clumsy and adds weight. A 1.5 mm board on a box carrying three glass jars will bow under the lid.",
          "Every rigid box we make has the same two parts:",
          "The core is greyboard (some suppliers call it chipboard), a dense recycled-fibre board from 1.5 to 3 mm thick.",
          "The wrap is art paper printed with your design, glued over the greyboard and folded inside. The wrap carries the print and the finish, so all the colour and texture lives here.",
          "Use this as a starting point. Production confirms the exact thickness once we see your product size and weight.",
          "Two build details separate a sharp rigid box from a sloppy one. First, corners: a V-groove (a narrow channel cut along the fold line) gives crisp, square corners, while a die-scored fold gives a softer edge. Check the corners on your printed sample, especially on dark wraps, where a rounded or split corner shows straight away. Second, wrap tolerance: the wrap has to land within about 1 mm, or the lid won't close cleanly. That's why we size from your product and send a printed sample before the run."
        ],
        "table": {
          "headers": [
            "Board",
            "Suits",
            "Watch for"
          ],
          "rows": [
            [
              "1.5 mm greyboard",
              "Match boxes, jewellery, cards, small single items",
              "Can bow on wide lids, so larger boxes move up a grade"
            ],
            [
              "2 mm greyboard",
              "Skincare sets, candle jars, presentation boxes, most magnetic boxes",
              "The everyday choice for mid-size gift boxes"
            ],
            [
              "2.5 to 3 mm greyboard",
              "Bottles, hampers, multi-jar sets, large drawer boxes",
              "Heavier box, higher freight; adds about 5 to 6 mm to outside sizes"
            ]
          ]
        }
      },
      {
        "heading": "Inserts That Stop the Rattle",
        "paragraphs": [
          "Shake the sample. If the product moves, the box feels cheap, however good the print is. The insert fixes that.",
          "We make card inserts from cardstock: a die-cut platform with a shaped hole for each item, or a folded card tray with dividers. Card inserts are light, take print, and recycle with the box. Size the insert first, then the box around it. Most fit problems in a first order come from doing it the other way round.",
          "EVA foam is the other common option across the market. It grips heavy or oddly shaped items like bottles and electronics, but it isn't kerbside recyclable in most councils, and it can undo a \"recyclable\" message on your packaging. Moulded pulp is a paper-based alternative some brands use. If your product needs foam, tell us in your quote request and we'll confirm the options."
        ]
      },
      {
        "heading": "Finishes and Design Direction for Luxury Rigid Boxes",
        "paragraphs": [
          "The wrap is a large flat surface, so finishes show more on a rigid box than on almost any other format. Use one or two well.",
          "Soft-touch lamination gives a velvety matte feel. It's the usual base for black or deep-colour boxes.",
          "Matte or gloss lamination protects the print from scuffs and fingerprints.",
          "Foil stamping in gold, silver or rose gold suits a logo on the lid.",
          "Spot UV adds a raised gloss layer on one area, such as a pattern on a matte wrap.",
          "Embossing raises the logo so it can be felt. Pair it with foil for the most contrast.",
          "What tends to work on rigid boxes is restraint. Use a solid dark or muted wrap with one foil logo and a printed pattern inside the lid for the reveal. Put the busy information (ingredients, care notes) on a card inside, not on the box. Offset printing gives the most consistent large colour areas; digital printing suits short runs and designs that change between orders. Either way, we can match your Pantone colours."
        ]
      },
      {
        "heading": "Set-Up or Collapsible Rigid Boxes and Freight Cost",
        "paragraphs": [
          "A set-up rigid box travels fully built, which means you pay to move and store mostly air. Here's a worked example, with the assumptions shown.",
          "Say you order 100 boxes that are 250 x 200 x 100 mm on the outside. A 600 x 400 x 400 mm shipping carton holds 16 built boxes (2 x 2 x 4), so 100 boxes need 7 cartons. Folded flat, a collapsible version of the same box might measure about 270 x 220 x 15 mm (check your own sample, since flat size varies by design). The same carton then holds about 52, so 100 boxes need 2 cartons.",
          "Cubic weight shows what that does to freight. Using the 250 kg per cubic meter factor Australia Post uses, each 600 x 400 x 400 mm carton has a cubic weight of 24 kg (0.6 x 0.4 x 0.4 x 250).",
          "Road freight carriers set their own cubic factors, so plug in yours. The pattern stays the same: collapsible rigid boxes cut freight and shelf space by more than two thirds in this example. Set-up boxes win when you pack in volume and can't spare the bench time, or when the corners must be as sharp as possible."
        ],
        "table": {
          "headers": [
            "",
            "Set-up rigid boxes",
            "Collapsible rigid boxes"
          ],
          "rows": [
            [
              "Boxes per 600 x 400 x 400 mm carton",
              "16",
              "about 52"
            ],
            [
              "Cartons for 100 boxes",
              "7",
              "2"
            ],
            [
              "Cubic weight for 100 boxes",
              "about 168 kg",
              "about 48 kg"
            ],
            [
              "Packing time at your end",
              "None, ready to fill",
              "Fold and lock each box"
            ]
          ]
        }
      },
      {
        "heading": "Shipping Rigid Boxes Without Crushed Corners",
        "paragraphs": [
          "A rigid box is strong. It isn't a shipping box. Its wrap scuffs on conveyor belts, its corners take the hit when a parcel drops, and a courier label stuck on soft-touch lamination tears the finish when it comes off.",
          "For anything going through the post or a courier network, put the rigid box inside an outer carton. A corrugated mailer sized 5 to 10 mm larger than the rigid box on each side, with a little void fill, is usually enough. The outer box takes the label, the scuffs and the cubic weight, and your customer opens a clean box inside.",
          "Two more habits help. Keep finished rigid boxes dry and flat in storage, because damp air can make the wrap lift or the board warp. And ship heavy contents in a box with an insert, so the weight sits on the base rather than pushing against the lid."
        ]
      },
      {
        "heading": "Custom Rigid Boxes Price in Australia",
        "paragraphs": [
          "Rigid boxes cost more than folding cartons or mailers. The board is denser, much of the assembly is done by hand, and every surface is wrapped. What moves your unit price most:",
          "Quantity. Setup is shared across the run, so 50 boxes cost much more each than 500.",
          "Style. Lid and base is usually the lowest cost, then shoulder and neck, drawer, and magnetic closure.",
          "Size and board thickness. More board and wrap means more cost.",
          "Print and finishes. Each foil, spot UV or emboss adds a step.",
          "Inserts. A shaped card insert adds material and a cutting tool.",
          "To give you a feel for the market, we checked public price lists on 17 November 2026. This is market pricing, not our quote.",
          "Those examples are stock boxes with a simple logo print. A fully custom size with an all-over printed wrap, foil and an insert costs more than this. Our quotes are in AUD and include GST, and we'll quote the exact style, size and finish you need."
        ],
        "table": {
          "headers": [
            "Example from public listings (17 Nov 2026)",
            "Quantity",
            "Price shown"
          ],
          "rows": [
            [
              "Australian supplier, plain flat-pack magnetic box, 420 x 330 x 110 mm, 1,000 gsm greyboard",
              "Carton of 20",
              "$9.00 each + GST ($9.90 inc GST)"
            ],
            [
              "Same box, one-colour print on the lid, first run ($150 setup plus print add-on)",
              "20 boxes",
              "about $20.26 each inc GST"
            ],
            [
              "Same box, one-colour lid print, 5 cartons at 10% off the box price",
              "100 boxes",
              "about $12.67 each inc GST"
            ],
            [
              "Promotional supplier, branded magnetic gift boxes (prices listed in US dollars)",
              "From 50",
              "from US$5.91 to US$9.15 each ex tax"
            ]
          ]
        }
      },
      {
        "heading": "When a Rigid Box Is the Wrong Call",
        "paragraphs": [
          "We'd rather sell you the right box than the dearest one. Here's the honest test.",
          "Skip rigid if the box would cost a large share of what the product sells for. A $25 lip balm in a magnetic box often costs more to package than to make. A printed folding carton on 300 to 350 gsm paperboard, with foil and soft-touch, gets close to the same shelf look for far less. Skip it too if the box has to survive the post alone, since a corrugated mailer does that better.",
          "Rigid makes sense when the box is part of what the customer pays for: gift sets, jewellery, spirits, fragrance and corporate gifts people keep. For gifting runs, see our custom gift boxes. Beauty brands weighing a rigid box against a carton can compare our custom cosmetics boxes. If you're boxing jars and pillars, our custom candle boxes cover both rigid and paperboard options."
        ]
      },
      {
        "heading": "Recyclable Rigid Boxes and Honest Claims",
        "paragraphs": [
          "Greyboard and art paper are both paper-based, so a plain rigid box is mostly fibre. Lamination, large foil areas, magnets and EVA foam all make it harder to recycle. If recycling matters most, choose an unlaminated wrap with a card insert, and tell your customers how to dispose of each part.",
          "The ACCC expects environmental claims to be specific and backed by evidence, so \"recyclable box, remove magnets first\" is safer than a general \"eco\" label (verify current ACCC guidance before printing). We don't hold FSC chain-of-custody certification, so we can't supply FSC-labelled boxes."
        ]
      },
      {
        "heading": "How to Order Custom Rigid Boxes",
        "paragraphs": [
          "Quote. Send your product size, weight, quantity (from 50), preferred style and your deadline. We reply within 2 working hours.",
          "Dieline. We send a free dieline, a flat template showing every panel of the wrap and the insert.",
          "Artwork. You place your design on the dieline, or send your logo and colours and we lay it out. Add 3 mm bleed and supply vector files where you can.",
          "Proof and sample. You approve a free digital proof. For a rigid box we recommend the free printed sample too, so you can test the closure, insert fit and colour. You only pay sample shipping.",
          "Production. Cutting, wrapping, assembly and finishing take 6 to 8 business days after proof approval.",
          "Delivery. Set-up boxes ship built in outer cartons; collapsible boxes ship flat. Delivery is Australia-wide, with metro areas usually faster than regional areas and WA.",
          "For corporate gifting in November and December, approve your proof at least four weeks before your hand-out date."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What Is the Minimum Order for Custom Rigid Boxes?",
        "answer": "Our minimum is 50 units for every rigid style, including magnetic, drawer, lid and base and collapsible boxes. Overseas makers commonly ask for 300 to 1,000 units. Small runs cost more per box because setup is shared across fewer boxes."
      },
      {
        "question": "What Are Rigid Boxes Made Of?",
        "answer": "A rigid box has a greyboard core, 1.5 to 3 mm thick (about 1,000 to 1,500 gsm), wrapped in printed art paper. The wrap carries your print and finishes such as foil, spot UV and soft-touch lamination."
      },
      {
        "question": "How Much Do Custom Rigid Boxes Cost in Australia?",
        "answer": "Public listings we checked in November 2026 showed plain flat-pack magnetic boxes from about $9.90 each inc GST. With a one-colour logo at 20 to 100 units, they ran roughly $12 to $20 each inc GST. Fully custom printed boxes with foil and inserts cost more. That's market pricing, not our quote."
      },
      {
        "question": "How Long Do Custom Rigid Boxes Take?",
        "answer": "Production takes 6 to 8 business days after you approve the proof, then delivery depends on your location. Offshore rigid boxes often take 60 to 80 days from approved dieline to landed stock."
      },
      {
        "question": "What Is the Difference Between Collapsible and Set-Up Rigid Boxes?",
        "answer": "A set-up box ships fully built and is ready to fill. A collapsible rigid box ships flat and folds up at your bench. In our worked example, collapsible boxes needed 2 cartons instead of 7 for 100 boxes."
      },
      {
        "question": "Can Rigid Boxes Be Posted Without an Outer Box?",
        "answer": "We don't recommend it. Wrapped surfaces scuff and corners dent in courier networks. Put the rigid box inside a corrugated mailer 5 to 10 mm larger on each side."
      },
      {
        "question": "Magnetic Closure or Lid and Base, Which Is Better?",
        "answer": "Choose magnetic closure for boxes that get opened often and for contents that sit inside the walls. Choose lid and base for taller products, deep inserts and the lowest rigid price."
      },
      {
        "question": "Can I See a Sample Before the Full Run?",
        "answer": "Yes. Printed samples are free and you only pay shipping. For rigid boxes it's the best way to check the closure, the insert fit and the colour before 50 or more boxes are made."
      }
    ]
  },
  {
    "slug": "packaging-accessories",
    "aliases": [
      "custom-packaging-accessories"
    ],
    "title": "Packaging Accessories",
    "metaTitle": "Packaging Accessories Australia | Australian Custom Boxes",
    "metaDescription": "Custom packaging accessories that match your boxes: printed tissue paper, logo stickers, butter paper and parchment. Get a quote within 2 working hours.",
    "heroDescription": "Packaging accessories are the printed pieces that go inside or onto your box: tissue paper that wraps the product, stickers that seal it, and butter paper or parchment that sits between food and board. Australian Custom Boxes makes custom packaging accessories in Australia from 50 units, quoted alongside your boxes so colours and sizes match.",
    "atAGlance": "Packaging accessories are printed tissue paper, stickers, butter paper and parchment that wrap, seal and line products inside your box, with food papers free of added PFAS. Made in Australia from 50 units.",
    "heroImage": "/images/products/packaging-accessories/Custom Tissue Paper/Custom Tissue Paper.webp",
    "startingPrice": "$0.12",
    "starting50Total": "$30.00",
    "minOrder": "50 units",
    "leadTime": "6–8 business days",
    "materialSummary": "17–30 gsm tissue, paper/BOPP stickers, greaseproof butter paper & silicone parchment (no added PFAS)",
    "secondaryCta": {
      "text": "Explore custom mailer boxes",
      "href": "/custom-mailer-boxes"
    },
    "guideSections": [
      {
        "heading": "Build the Inside of Your Box, Layer by Layer",
        "paragraphs": [
          "Start with the box you already have, or the one you're about to order, and work inwards. Most parcels need one or two layers, not five.",
          "Layer 1, the wrap. A sheet of custom tissue paper folds over the product so the unboxing starts with your logo, not a bare item.",
          "Layer 2, the seal. One of our custom logo stickers holds the tissue shut. It costs cents and does the job tape does, with your brand on it.",
          "Layer 3, the food barrier. For takeaway and bakery orders, printed butter paper wraps burgers and sandwiches, and custom parchment paper lines trays or goes in the oven.",
          "Planned with your boxes. We quote boxes and branded packaging supplies in one go, so we can suggest a tissue sheet size that fits your box footprint and a sticker that fits the closure.",
          "Brand colours held with Pantone. On boxes, we match brand colours to Pantone codes. Give us the same codes for your accessories and we'll quote to them.",
          "From 50 units, made in Australia. The same 50-unit minimum as our boxes applies to tissue, stickers, butter paper and parchment, so you can test a design before you commit to thousands.",
          "6 to 8 business days. Accessories go into production with your boxes once you approve the proof, then ship Australia-wide.",
          "Free dieline, digital proof and printed sample. You see where every logo sits, and can hold a printed sample before the run. You only pay sample shipping.",
          "Send us your box size (or box quote number), the accessories you want and quantities. We reply within 2 working hours."
        ]
      },
      {
        "heading": "Which Packaging Accessory Fits Your Order",
        "paragraphs": [
          "Pick by the job the piece has to do. Looks come second.",
          "Choose custom tissue paper for gift wrapping and parcels when you ship clothing, skincare, candles or gifts in a mailer and want a reveal moment. It also stops light items rubbing on the board in transit. It does not protect anything fragile, so a glass jar still needs an insert.",
          "Choose branded stickers and labels when you need to seal tissue, close a paper bag or put your logo on stock packaging without reprinting the whole box. Stickers are the cheapest way to brand a plain parcel and the easiest to change for a sale or season.",
          "Choose custom greaseproof butter paper when food is wrapped and handed over cold or warm, such as burgers, wraps, sandwiches, fish and chips, or pastries in a bag. It is a wrap, not baking paper.",
          "Choose printed parchment baking paper when the paper goes into the oven, lines a baking tray, works as tray liners in a display case, or sits under sticky cakes and slices. Its silicone coating releases food cleanly.",
          "These are typical market specs from Australian and overseas suppliers we checked on 17 November 2026. We're confirming the exact papers, weights and print methods we offer for each accessory, so ask for the spec in your quote."
        ],
        "table": {
          "headers": [
            "Accessory",
            "Typical market spec (not an ACB spec)",
            "Main job",
            "Pairs with"
          ],
          "rows": [
            [
              "Tissue paper",
              "22 to 28 gsm, sheets such as 380 x 500 mm or 500 x 700 mm, 1 or 2 spot colours",
              "Wrap and reveal",
              "Mailer, gift and retail boxes, paper bags"
            ],
            [
              "Stickers",
              "Paper (gloss or matte) or vinyl, round, square or die-cut, sheets or roll labels",
              "Seal, brand, label",
              "Tissue, bags, plain boxes"
            ],
            [
              "Butter paper (greaseproof)",
              "30 to 80 gsm, wax-coated or uncoated greaseproof, sheets or rolls",
              "Wrap greasy food",
              "Burger, sandwich and fry boxes"
            ],
            [
              "Parchment paper",
              "30 to 60 gsm, silicone-coated, bleached white or unbleached natural brown",
              "Bake, line, release",
              "Bakery, cake and dessert boxes"
            ]
          ]
        }
      },
      {
        "heading": "Butter Paper, Parchment or Greaseproof for Food Wraps",
        "paragraphs": [
          "This is the mix-up we'd most like to prevent, because the wrong one fails in front of your customer.",
          "In Australia, \"butter paper\" usually means greaseproof wrap: a dense paper made to stop oil soaking through. Some versions carry a thin wax coating. Wax melts with heat, so wax-coated butter paper should not go in the oven. Parchment paper (sold in shops as baking paper) has a silicone coating instead, which handles oven heat and stops food sticking.",
          "Our decision rule:",
          "If it goes in the oven or on a hot tray, choose parchment.",
          "If it wraps food that's already cooked and handed over, choose butter paper or greaseproof.",
          "If the food is very oily (fried fish, hash browns, buttery pastry), ask for a greaseproof grade with high grease resistance. One Australian distributor lists a 35 gsm premium greaseproof for exactly these foods.",
          "If the food is wet but not oily, like salad rolls, a wet-strength lunch wrap may suit better than greaseproof.",
          "Our butter paper and parchment are food-grade and grease-resistant, with no added PFAS, the same standard as our food board. Printed wraps carry ink close to food, so tell us how the paper will be used and we'll confirm the ink set in your quote. Overseas wrap suppliers commonly print by flexo with water-based inks. Light print coverage, such as a repeat logo on white, keeps ink to a minimum and reads well when the paper is folded."
        ]
      },
      {
        "heading": "Custom Tissue Paper and Stickers That Match Your Boxes",
        "paragraphs": [
          "A printed mailer and a printed tissue sheet are made on different presses, so expect some colour difference and plan for it.",
          "Tissue is thin (often 22 to 28 gsm) and very absorbent. Across the Australian suppliers we checked, custom tissue is usually offset printed in one or two spot colours, and one supplier doesn't offer full-colour tissue at all. Photos and gradients rarely print well on it. A repeat pattern of your logo in one ink works best.",
          "Ink coverage changes the price. One supplier treats designs with ink on less than half the sheet as standard and charges more for a full printed background with your logo reversed out. If you want a solid black sheet with a white logo, ask for that price separately.",
          "For the closest match to your boxes, give us Pantone codes for both. Kraft tissue, like kraft board, darkens every colour printed on it, so a pale logo can almost disappear.",
          "Stickers are more forgiving. Here's how to choose:",
          "Paper stickers in gloss or matte suit dry, indoor use, like sealing tissue.",
          "Vinyl stickers suit anything chilled, wet or handled a lot. Paper stickers can peel in a fridge.",
          "A gloss or matte laminate stops scuffing on stickers that ride on the outside of a parcel.",
          "Sheet stickers suit small runs you apply by hand. Roll labels suit packing lines and larger volumes."
        ]
      },
      {
        "heading": "What Branded Packaging Supplies Cost in Australia",
        "paragraphs": [
          "We don't publish fixed accessory prices. To give you a feel for the market, we checked public price lists from two Australian online printers on 16 and 17 November 2026. All prices include GST. This is market pricing, not our quote.",
          "Worked example (hypothetical, using those market prices). Say you ship 1,000 orders in a mailer with an inside size of 250 x 180 x 60 mm. One 380 x 500 mm tissue sheet at about $0.41 plus one 30 mm sticker at about $0.14 adds roughly $0.55 per parcel. Drop to 500 orders and it climbs to about $0.91 per parcel, because setup is shared across fewer sheets. Tissue minimums we saw at other printers sat at 250 sheets, and some print options started at 2,000. Our minimum is 50 units for every accessory.",
          "What moves the price: quantity first, then sheet or sticker size, number of ink colours, ink coverage, material (vinyl and clear cost more than paper), and finishes like foil or laminate."
        ],
        "table": {
          "headers": [
            "Item (market example)",
            "Small run",
            "Larger run"
          ],
          "rows": [
            [
              "Tissue, 1 colour, 380 x 500 mm",
              "250 sheets: about $1.33 per sheet",
              "1,000 sheets: about $0.41 per sheet"
            ],
            [
              "Tissue, 1 colour, 220 x 300 mm",
              "250 sheets: about $1.04 per sheet",
              "7,500 sheets: about $0.12 per sheet"
            ],
            [
              "Tissue, 1 colour tile print, 500 x 700 mm",
              "250 sheets: about $1.05 to $1.20 per sheet",
              "2,000 sheets, 2 colours: about $0.67 per sheet"
            ],
            [
              "Paper stickers, 30 x 30 mm",
              "100: about $0.52 each",
              "5,000: about $0.07 each"
            ]
          ]
        }
      },
      {
        "heading": "Size Tissue and Stickers to the Box",
        "paragraphs": [
          "Tissue that's too small leaves gaps. Too big and it bunches, and you pay for paper you tuck away.",
          "Want the tissue to fold over the top? Then the sheet must be at least as wide as the box's inside width plus twice its height. Add about 40 mm on each side for overlap. For the length, add twice the height to the inside length.",
          "For the 250 x 180 x 60 mm mailer above:",
          "Width: 180 + 60 + 60 + 80 overlap = 380 mm",
          "Length: 250 + 60 + 60 = 370 mm",
          "So a 380 x 500 mm sheet wraps it with room to spare, and a 500 x 700 mm sheet would be wasted. For stickers, a 30 to 40 mm round seals a tissue fold. Bigger stickers look heavy and cost more per piece.",
          "Give us your box dieline or inside size and we'll suggest a sheet size and sticker size with your quote."
        ]
      },
      {
        "heading": "Food Contact, PFAS and Green Claims on Accessories",
        "paragraphs": [
          "Since 1 July 2025, Australia has prohibited the manufacture, import, export and use of three PFAS chemicals: PFOS, PFOA and PFHxS. The ban sits under the Industrial Chemicals Environmental Management Standard (IChEMS) and includes restrictions on their use in articles such as packaging. Greaseproof papers have historically been one place grease-resisting chemicals were used, so ask any supplier for written confirmation on the specific paper. Regulations change, so verify the current rules.",
          "Our butter paper and parchment are food-grade and grease-resistant with no added PFAS, the same as the paperboard in our food boxes.",
          "Be careful with green claims printed on tissue or stickers. The ACCC expects claims to be specific and backed by evidence. \"Recyclable tissue, please place in your paper recycling\" is easier to support than \"eco-friendly\". Foil and heavy laminate can make a sticker or sheet harder to recycle. We don't hold FSC certification, so we can't supply FSC-labelled accessories."
        ]
      },
      {
        "heading": "When You Can Skip Accessories",
        "paragraphs": [
          "Not every order needs them. If your mailer is printed inside, the lid already gives a reveal, and tissue on top may just add cost and waste. If your product is heavy or fragile, spend the money on an insert, not tissue. And if you only send 50 parcels a month, start small: our 50-unit minimum lets you trial printed tissue or stickers for one month before buying in volume. Expect a higher unit price on a run that short."
        ]
      },
      {
        "heading": "Ordering Accessories Alongside Your Boxes",
        "paragraphs": [
          "Quote. Tell us your box (size, style, quantity), the accessories you want and quantities. We reply within 2 working hours.",
          "Dieline. Your box dieline comes free, and we use it to size tissue sheets and stickers.",
          "Artwork. Send your logo and Pantone codes, or full designs with 3 mm bleed.",
          "Proof. You approve a free digital proof before anything prints.",
          "Production. Boxes and accessories both take 6 to 8 business days after you approve the proof. Want to hold one first? Printed samples are free, and you only pay shipping.",
          "Delivery. Everything is made in Australia and ships Australia-wide, planned to arrive together.",
          "Every accessory starts at 50 units, the same as our boxes. Before October to December, approve proofs at least four weeks ahead."
        ]
      },
      {
        "heading": "Related Packaging for Your Accessories",
        "paragraphs": [
          "Tissue and stickers go hand in hand with custom printed mailer boxes for e-commerce orders. Butter paper and parchment pair with custom food packaging boxes for takeaway and bakery. A logo sticker and a sheet of tissue also turn plain branded paper bags into a gift-ready carry bag."
        ]
      }
    ],
    "faqs": [
      {
        "question": "What Packaging Accessories Go Inside a Mailer Box?",
        "answer": "Most brands use one sheet of printed tissue wrapped around the product, sealed with a logo sticker. Add a thank-you card or insert if you have something to say. Fragile items need a cardstock or corrugated insert, not tissue alone."
      },
      {
        "question": "What Is the Minimum Order for Custom Tissue Paper?",
        "answer": "Our minimum is 50 units for custom tissue paper, and for every other accessory. For comparison, other Australian printers we checked in November 2026 started at 250 sheets, and some print options at 2,000. Short runs cost more per sheet, so ask for prices at two quantities."
      },
      {
        "question": "What Is the Difference Between Butter Paper and Parchment Paper?",
        "answer": "Butter paper is a greaseproof wrap for cooked food, sometimes wax-coated, and it shouldn't go in the oven. Parchment, or baking paper, has a silicone coating that handles oven heat and stops food sticking."
      },
      {
        "question": "Can Custom Stickers Go in the Fridge?",
        "answer": "Choose vinyl stickers for chilled or wet products. Paper stickers can lift or peel with condensation. A laminate adds scuff protection on parcels."
      },
      {
        "question": "Can You Match Tissue Paper to My Box Colours?",
        "answer": "Give us the same Pantone codes for boxes and tissue. Tissue is thin and absorbent and usually printed in one or two spot colours, so expect a close match rather than an identical one."
      },
      {
        "question": "Is Printed Butter Paper Food Safe?",
        "answer": "Our butter paper is food-grade and grease-resistant with no added PFAS. Tell us how it will be used (wrap, tray liner, warm food) and we'll confirm the paper and ink details in your quote."
      },
      {
        "question": "How Long Do Custom Packaging Accessories Take?",
        "answer": "Production takes 6 to 8 business days after you approve your proof, the same as our boxes, so both can arrive together. Delivery time depends on where you are in Australia."
      },
      {
        "question": "How Much Do Custom Packaging Accessories Cost?",
        "answer": "Market prices we checked in November 2026 ran from about $1.33 per tissue sheet at 250 sheets down to about $0.12 at 7,500. Paper stickers ran from about $0.52 each at 100 to $0.07 at 5,000, inc GST. These are market prices, not our quote."
      }
    ]
  }
];

export function getCategoryContent(slug: string): CategoryContentItem | undefined {
  const clean = slug.toLowerCase().trim().replace(/\/+$/, "");
  return CATEGORY_CONTENT_LIST.find(
    (c) => c.slug === clean || c.aliases.includes(clean)
  );
}
