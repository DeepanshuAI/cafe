/**
 * Original Coffee Education & Café Craft Guides (/coffee-journal).
 *
 * Strengthens topical authority around coffee extraction, drink styles,
 * bean selection, brewing methods, and menu pairings—without fabricating
 * any third-party café reviews, addresses, or unverified claims.
 */

export interface JournalFaq {
  question: string;
  answer: string;
}

export interface JournalSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface JournalComparisonRow {
  drink: string;
  ratio: string;
  milkTexture: string;
  flavourProfile: string;
  cupSize: string;
}

export interface JournalRelatedLink {
  label: string;
  href: string;
  note: string;
}

export interface JournalArticle {
  slug: string;
  title: string;
  shortTitle: string;
  metaTitle: string;
  metaDescription: string;
  category: string;
  targetKeyword: string;
  secondaryKeywords: string[];
  searchIntent: string;
  excerpt: string;
  readTime: string;
  publishedAt: string;
  updatedAt: string;
  image: string;
  imageAlt: string;
  sections: JournalSection[];
  comparisonTable?: JournalComparisonRow[];
  faqs: JournalFaq[];
  relatedLinks: JournalRelatedLink[];
}

export const COFFEE_JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: "cappuccino-vs-latte-vs-flat-white",
    title: "Cappuccino vs Latte vs Flat White: Espresso Ratios & Milk Texture Explained",
    shortTitle: "Cappuccino vs Latte vs Flat White",
    metaTitle: "Cappuccino vs Latte vs Flat White Explained",
    metaDescription:
      "Understand the exact difference between cappuccino, caffè latte, and flat white—covering espresso-to-milk ratios, foam texture, cup sizes, and flavour balance.",
    category: "Espresso Craft",
    targetKeyword: "difference between cappuccino and latte",
    secondaryKeywords: [
      "cappuccino vs latte vs flat white",
      "different types of coffee",
      "flat white vs cappuccino",
    ],
    searchIntent: "Informational — coffee drink comparison",
    excerpt:
      "All three begin with freshly pulled espresso and steamed milk, yet ratio, cup volume, and microfoam aeration transform the character of each cup.",
    readTime: "6 min read",
    publishedAt: "2026-12-31",
    updatedAt: "2027-01-01",
    image: "/images/story-craft.jpg",
    imageAlt:
      "Barista pouring glossy microfoam latte art into a dark ceramic coffee cup",
    comparisonTable: [
      {
        drink: "Cappuccino",
        ratio: "1/3 espresso · 1/3 steamed milk · 1/3 foam",
        milkTexture: "Thick, airy, pillowy foam crown",
        flavourProfile: "Espresso-forward with light sweetness",
        cupSize: "150–180 ml (5–6 oz)",
      },
      {
        drink: "Caffè Latte",
        ratio: "1/3 espresso · 2/3 steamed milk · thin foam cap",
        milkTexture: "Silky steamed milk, ~0.5 cm microfoam",
        flavourProfile: "Creamy, mellow, mild espresso presence",
        cupSize: "240–300 ml (8–10 oz)",
      },
      {
        drink: "Flat White",
        ratio: "Double espresso/ristretto · fine microfoam",
        milkTexture: "Glossy, wet-paint microfoam with minimal dry bubbles",
        flavourProfile: "Velvety and intensely coffee-forward",
        cupSize: "150–180 ml (5–6 oz)",
      },
    ],
    sections: [
      {
        heading: "Why identical ingredients taste so different",
        paragraphs: [
          "Order a cappuccino, a latte, and a flat white from the same espresso grinder and you receive three noticeably distinct drinks. The difference is not the bean or the milk—it is the ratio of espresso to liquid milk, extraction temperature (typically 90–96°C brewed at 9 bars), and how much air is introduced with the steam wand.",
          "Aerating milk longer traps fine steam bubbles that lift roasted cocoa notes into an aromatic foam layer, while stretching milk briefly creates dense, glossy microfoam at 60–65°C that preserves natural lactose caramelisation without scorching delicate proteins.",
        ],
      },
      {
        heading: "Cappuccino: balance of espresso intensity and airy foam",
        paragraphs: [
          "A classic cappuccino follows a rough thirds structure: one part espresso (around 36–40g pulled from an 18–20g double dose in 26–30 seconds), one part warm milk, and one part textured foam. Because total milk volume stays modest, the roasted depth of the espresso cuts cleanly through milk sweetness.",
          "In a specialty coffee shop setting, cappuccino foam should feel spoonable and velvety rather than stiff or dry—holding cocoa or warm spice aromatics gently at the rim alongside morning viennoiserie.",
        ],
      },
      {
        heading: "Caffè Latte: gentle, creamy, and approachable",
        paragraphs: [
          "A caffè latte carries roughly twice as much steamed milk as espresso, topped with only a thin ribbon of microfoam. More milk softens acidity and roasted bitterness, highlighting caramel, toasted grain, and sweet dairy notes.",
          "If you enjoy a larger morning cup or pair espresso with botanical syrups such as smoked vanilla or cardamom sugar, the latte gives those aromatics room without overpowering the shot.",
        ],
      },
      {
        heading: "Flat White & Cortado: for espresso-first drinkers",
        paragraphs: [
          "Originating in Australia and New Zealand, a flat white pairs a double espresso or double ristretto with finely textured microfoam in a compact 150–180 ml cup. Rather than sitting on top as a dry cap, the glossy milk folds evenly from the first sip to the last.",
          "Want something even shorter and richer? A cortado uses equal parts espresso and lightly steamed milk—featured on our menu as the Smoked Cardamom Cortado alongside our Brown Butter Oat Flat White.",
        ],
      },
    ],
    faqs: [
      {
        question: "Which has stronger coffee flavour: a flat white or a latte?",
        answer:
          "A flat white has a noticeably stronger coffee flavour because it uses a double espresso or ristretto in a smaller 150–180 ml cup, whereas a latte dilutes espresso in a larger volume of steamed milk.",
      },
      {
        question: "Does a cappuccino have less milk than a latte?",
        answer:
          "Yes. A cappuccino uses roughly half as much liquid steamed milk as a standard latte, replacing the extra liquid volume with airy milk foam.",
      },
      {
        question: "Can oat milk make proper microfoam for a flat white or cortado?",
        answer:
          "Yes. Barista-grade oat milk steams into smooth, glossy microfoam when kept just below scalding temperature (around 60–65°C), pairing especially well with nutty or spiced espresso profiles.",
      },
    ],
    relatedLinks: [
      {
        label: "Explore Coffee on Our Menu",
        href: "/menu?category=coffee",
        note: "See our House Double Espresso, Smoked Cardamom Cortado, and Brown Butter Oat Flat White.",
      },
      {
        label: "Morning Pastries & Breakfast",
        href: "/menu?category=breakfast",
        note: "Pair a cappuccino or flat white with Toasted Pistachio Twice-Baked Croissant or sourdough plates.",
      },
      {
        label: "What Is Cold Brew Coffee?",
        href: "/coffee-journal/what-is-cold-brew-coffee",
        note: "Compare cold-steeped extraction with hot espresso and iced coffee.",
      },
      {
        label: "Visit EMBER & ORCHID in Rewari",
        href: "/visit",
        note: "Plan your table near the Model Town area or send a café visit enquiry.",
      },
    ],
  },
  {
    slug: "what-is-cold-brew-coffee",
    title: "What Is Cold Brew Coffee? Extraction, Flavour & How It Differs from Iced Coffee",
    shortTitle: "What Is Cold Brew Coffee?",
    metaTitle: "What Is Cold Brew Coffee? Brew Method vs Iced",
    metaDescription:
      "Learn what cold brew coffee is, how 12 to 24 hour cold water steeping changes acidity and sweetness, and why cold brew tastes smoother than hot iced coffee.",
    category: "Cold Extraction",
    targetKeyword: "what is cold brew",
    secondaryKeywords: [
      "how cold brew is made",
      "cold brew vs iced coffee",
      "cold brew acidity",
    ],
    searchIntent: "Informational — brewing method & drink guide",
    excerpt:
      "Cold brew never touches hot water. Slow steeping over 12 to 24 hours trades sharp brightness for deep cocoa smoothness and lower perceived acidity.",
    readTime: "5 min read",
    publishedAt: "2026-12-31",
    updatedAt: "2027-01-01",
    image: "/images/exp-afternoon-pause.jpg",
    imageAlt:
      "Chilled iced ceremonial matcha and cold citrus espresso pour served over clear ice",
    sections: [
      {
        heading: "Cold brew vs iced coffee: temperature is only half the story",
        paragraphs: [
          "Iced coffee is brewed hot—via espresso, filter, or batch drip—and then cooled rapidly over ice. Hot water extracts aromatic floral acids quickly, which makes iced filter coffee crisp and lively, though occasionally sharp if diluted unevenly.",
          "Cold brew, by contrast, is steeped in cold or room-temperature filtered water from start to finish. Because heat never accelerates extraction, fewer sharp organic acids and bitter compounds dissolve into the cup.",
        ],
      },
      {
        heading: "How cold brew is made step by step",
        paragraphs: [
          "Time replaces heat in cold extraction. Coarsely ground coffee—roughly the texture of flaky sea salt or raw sugar—is immersed in cold filtered water (4–22°C) for 12 to 24 hours before passing through a dual fine filter.",
        ],
        bullets: [
          "Coarse grind size keeps sediment out and prevents papery astringency during overnight contact.",
          "Ratios range from 1:4–1:5 for a slow concentrate (diluted with water, milk, or tonic) to 1:8–1:10 for ready-to-drink cold brew.",
          "Double filtration through stainless mesh and unbleached paper clarifies oils for a syrupy yet clean finish.",
          "Refrigerate sealed batches below 4°C for peak sweetness within 5 days before bright aromatics oxidize.",
        ],
      },
      {
        heading: "Flavour profile and ideal pairings",
        paragraphs: [
          "Because cold steeping emphasizes chocolate, caramel, roasted nut, and dried-fruit sweetness while muting bright citrus sharpness, cold brew pairs naturally with vanilla sweet cream, sparkling citrus tonics, or rich pastries.",
          "If you enjoy chilled coffee with zero harshness, look for our Charred Vanilla Cold Foam or the sparkling Blood Orange Espresso Tonic on the Signature Drinks menu.",
        ],
      },
    ],
    faqs: [
      {
        question: "Is cold brew less acidic than regular iced coffee?",
        answer:
          "Yes. Brewing with cold water extracts fewer sharp acidic compounds than hot brewing, giving cold brew a rounder, sweeter, and gentler finish.",
      },
      {
        question: "Why does cold brew take 12 to 24 hours?",
        answer:
          "Without heat energy, water dissolves soluble coffee sugars and aromatics much more slowly. Steeping for 12 to 24 hours allows balanced sweetness to develop without bitterness.",
      },
      {
        question: "Does cold brew contain more caffeine?",
        answer:
          "Undiluted cold brew concentrate uses a higher coffee-to-water ratio and can be quite strong, though once diluted over ice to serving strength, caffeine per cup is typically comparable to a strong filter coffee.",
      },
    ],
    relatedLinks: [
      {
        label: "Signature Cold Drinks Menu",
        href: "/menu?category=signature-drinks",
        note: "Explore Charred Vanilla Cold Foam, Blood Orange Espresso Tonic, and botanical spritzes.",
      },
      {
        label: "How to Choose Coffee Beans & Brewing Methods",
        href: "/coffee-journal/how-to-choose-coffee-beans-and-brewing-methods",
        note: "Find which roast level and grind size fits cold brew, V60, or espresso.",
      },
      {
        label: "Single-Origin Coffee Chapter",
        href: "/menu?category=coffee",
        note: "Compare cold-steeped drinks with dialed hot espresso and pour-over pours.",
      },
      {
        label: "Plan a Rewari Café Visit",
        href: "/visit",
        note: "Check visit status, dietary FAQs, and morning or afternoon availability in Rewari.",
      },
    ],
  },
  {
    slug: "how-to-choose-coffee-beans-and-brewing-methods",
    title: "How to Choose Coffee Beans & Brewing Methods: Pour-Over, Espresso & Immersion",
    shortTitle: "Choosing Coffee Beans & Brewing Methods",
    metaTitle: "Choosing Coffee Beans & Brewing Methods Guide",
    metaDescription:
      "Practical guide to choosing whole coffee beans by roast level, origin flavour notes, and roast date—plus matching beans to V60 pour-over, espresso, or French press.",
    category: "Beans & Brewing",
    targetKeyword: "how to choose coffee beans",
    secondaryKeywords: [
      "best coffee brewing methods",
      "pour over vs french press",
      "coffee roast levels guide",
    ],
    searchIntent: "Informational — coffee selection & brewing education",
    excerpt:
      "From origin notes and roast date to matching grind size with V60 pour-over, French press, or espresso extraction.",
    readTime: "7 min read",
    publishedAt: "2026-12-31",
    updatedAt: "2027-01-01",
    image: "/images/gallery-details.jpg",
    imageAlt:
      "Whole roasted coffee beans beside a matte ceramic pour-over dripper and natural linen",
    sections: [
      {
        heading: "Start with roast level and flavour preference",
        paragraphs: [
          "The label on a coffee bag tells a story before you ever grind a bean. Rather than chasing generic terms like 'strong', match roast depth to what you enjoy tasting in the cup:",
        ],
        bullets: [
          "Light roasts preserve origin character—floral bergamot, stone fruit, and crisp tea-like clarity best suited to pour-over.",
          "Medium roasts balance caramel sweetness, toasted nut warmth, and gentle fruit acidity—versatile across filter and espresso.",
          "Medium-dark roasts bring deep cocoa, roasted hazelnut, and full body that cut cleanly through steamed milk or oat milk.",
        ],
      },
      {
        heading: "Always check the roast date and Indian & global origins",
        paragraphs: [
          "Ground coffee loses volatile aromatics rapidly after exposure to air. Looking for a recent 'roasted on' date—ideally enjoying beans between one and six weeks post-roast—and grinding fresh immediately before brewing makes a larger difference than expensive equipment.",
          "Across Indian specialty roasters, shade-grown high-elevation Arabica from Chikmagalur, Coorg, and the Nilgiris or Biligirirangana (BR) Hills commonly brings roasted almond, jaggery caramel, warm spice, and clean chocolate balance that suits both pour-over and milk espresso drinks.",
        ],
      },
      {
        heading: "Matching the brewing method and water temperature",
        paragraphs: [
          "Each brewing method emphasizes a different texture and aromatic layer of the coffee bean when paired with clean, low-mineral filtered water around 90–96°C (slightly cooler around 90–93°C for medium-dark roasts, hotter around 93–96°C for dense light roasts):",
        ],
        bullets: [
          "Pour-Over (V60 / Chemex, medium-fine table-salt grind): Paper filters trap heavy oils, creating a clean, aromatic cup that spotlights single-origin complexity.",
          "Espresso (fine grind, 9-bar pressure): Produces concentrated sweetness and velvety crema—the foundation for cortados, flat whites, and lattes.",
          "French Press (coarse sea-salt grind, 4-minute full immersion): Metal mesh allows natural coffee oils into the cup, yielding rich body and comforting mouthfeel.",
          "AeroPress: Blends gentle immersion and air pressure for clean, repeatable single cups at home or while travelling.",
        ],
      },
    ],
    faqs: [
      {
        question: "What is the cleanest-tasting coffee brewing method?",
        answer:
          "Paper-filtered pour-over methods such as V60 or Chemex produce the cleanest, brightest cup because the paper filter captures fine sediment and heavy oils.",
      },
      {
        question: "Should I buy Arabica or Robusta for specialty coffee?",
        answer:
          "High-grown Arabica is prized in specialty cafés for nuanced sweetness, floral aromatics, and clean acidity, while fine washed Indian Robusta (Kaapi Royale) is sometimes blended in small proportions for dense espresso crema and chocolate body.",
      },
      {
        question: "How does EMBER & ORCHID brew filter coffee?",
        answer:
          "Our Single-Origin Hand Pour is brewed to order through unbleached paper for clean aromatics and served in a carafe so you can take your time.",
      },
    ],
    relatedLinks: [
      {
        label: "Single-Origin Hand Pour & Espresso",
        href: "/menu?category=coffee",
        note: "See how we dial single-origin pours and espresso daily.",
      },
      {
        label: "Cappuccino vs Latte vs Flat White",
        href: "/coffee-journal/cappuccino-vs-latte-vs-flat-white",
        note: "Compare how milk aeration and espresso ratio change drink character.",
      },
      {
        label: "Read Our Café Story & Philosophy",
        href: "/our-story",
        note: "Learn why small-batch extraction and stoneware service shape every cup in Rewari.",
      },
      {
        label: "Visit EMBER & ORCHID in Rewari",
        href: "/visit",
        note: "Plan your visit near the Model Town area or submit a table enquiry.",
      },
    ],
  },
  {
    slug: "coffee-matcha-and-dessert-pairings",
    title: "Café Pairing Guide: Matching Espresso, Matcha & Cold Brew with Breakfast & Desserts",
    shortTitle: "Coffee, Matcha & Dessert Pairings",
    metaTitle: "Coffee, Matcha & Dessert Pairing Guide",
    metaDescription:
      "Discover how specialty espresso, ceremonial matcha, hojicha, and cold brew pair with laminated pastries, dark chocolate torte, and savoury sourdough tartines.",
    category: "Menu & Pairings",
    targetKeyword: "coffee and dessert pairings",
    secondaryKeywords: [
      "matcha food pairings",
      "what goes with espresso",
      "cafe breakfast pairings",
    ],
    searchIntent: "Informational & commercial investigation — menu discovery",
    excerpt:
      "Thoughtful contrast turns a quick coffee and pastry into an unhurried ritual—from bittersweet espresso beside dark cocoa torte to umami matcha with pistachio.",
    readTime: "5 min read",
    publishedAt: "2026-12-31",
    updatedAt: "2027-01-01",
    image: "/images/cinematic-pour.jpg",
    imageAlt:
      "Glossy dark chocolate espresso ganache pouring over a cocoa torte with flaky sea salt",
    sections: [
      {
        heading: "Two principles: echo the roast or brighten with contrast",
        paragraphs: [
          "Great café pairings work much like wine or tea pairing. You can echo shared flavour notes—like pairing a cocoa-rich espresso with bittersweet chocolate—or create gentle contrast by placing bright citrus tonic beside a buttery pastry.",
        ],
      },
      {
        heading: "Morning pastries with espresso, matcha, and hand pours",
        paragraphs: [
          "Buttery, nutty viennoiserie such as a Toasted Pistachio Twice-Baked Croissant shines beside an unsweetened Ceremonial Whisked Matcha (whisked at 75–80°C to unlock sweet umami without boiling astringency) or a Single-Origin Hand Pour.",
          "For savoury breakfast plates like Chive Butter Eggs & Sourdough or Charred Fig & Whipped Mascarpone, a silky Flat White or Cortado keeps warmth and depth without overwhelming delicate herbs and fruit.",
        ],
      },
      {
        heading: "Evening desserts & savoury plates",
        paragraphs: [
          "Rich desserts like 70% Espresso Ganache Torte or Vanilla Bean Burnt Cheesecake reward restraint in the cup. Pair dark chocolate torte with a classic House Double Espresso or Smoked Cardamom Cortado to mirror the roasted cocoa finish.",
          "When sharing savoury plates such as Roasted Chanterelle Tartine or Heirloom Tomato & Burrata, sparkling botanical pours like Blood Orange Espresso Tonic or Fig Leaf & Yuzu Matcha Spritz refresh the palate between bites.",
        ],
      },
    ],
    faqs: [
      {
        question: "What coffee pairs best with chocolate cake or torte?",
        answer:
          "A double espresso, cortado, or medium-dark single-origin pour echoes dark cocoa richness while cutting gently through dense ganache.",
      },
      {
        question: "What pairs well with ceremonial matcha?",
        answer:
          "Unsweetened whisked matcha complements nutty pastries (pistachio or almond croissants), white chocolate, citrus desserts, and light savoury brunch plates.",
      },
    ],
    relatedLinks: [
      {
        label: "Explore Matcha & Tea Chapter",
        href: "/menu?category=matcha-tea",
        note: "See Ceremonial Whisked Matcha and oolong pairings alongside morning viennoiserie.",
      },
      {
        label: "Breakfast Viennoiserie & Desserts",
        href: "/menu?category=desserts",
        note: "Explore our 70% Espresso Ganache Torte and Burnt Cheesecake alongside morning breakfast.",
      },
      {
        label: "What Is Cold Brew Coffee?",
        href: "/coffee-journal/what-is-cold-brew-coffee",
        note: "Discover why slow cold extraction pairs cleanly with rich chocolate pastries.",
      },
      {
        label: "Plan Your Rewari Café Visit",
        href: "/visit",
        note: "Check visit details, accessibility notes, and send a table enquiry.",
      },
    ],
  },
];

export function getJournalArticle(slug: string): JournalArticle | undefined {
  return COFFEE_JOURNAL_ARTICLES.find((a) => a.slug === slug);
}
