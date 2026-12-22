/**
 * Centralized editable menu dataset for EMBER & ORCHID.
 *
 * NOTE: All dishes, drinks, prices, and dietary labels below are curated sample
 * placeholders intended for review and replacement before opening.
 * Set `verifiedBestseller: true` ONLY when supported by actual sales data.
 */

export type MenuCategoryId =
  | "coffee"
  | "matcha-tea"
  | "signature-drinks"
  | "breakfast"
  | "desserts"
  | "all-day-bites";

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  shortLabel: string;
  description: string;
  index: string;
}

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  name: string;
  description: string;
  tastingNotes: string;
  /** Sample editable price; display clearly flags sample pricing across the UI. */
  price: number;
  currencySymbol: string;
  dietaryTags: string[];
  allergenNotice: string;
  /** Unique photo path for featured cards; secondary text-led items may omit image to preserve uniqueness. */
  image?: string;
  imageAlt?: string;
  featuredOnHome?: boolean;
  /** Enable only once verified by real POS sales data. */
  verifiedBestseller?: boolean;
  servingNote: string;
  isPlaceholder: boolean;
}

export const MENU_CURRENCY_NOTE =
  "Sample menu & placeholder prices — update in lib/menu-data.ts prior to launch.";

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: "coffee",
    label: "Coffee",
    shortLabel: "Coffee",
    description:
      "Seasonal single-origin espresso and slow-poured filter coffees dialed in every morning for clarity, sweetness, and a lingering finish.",
    index: "01",
  },
  {
    id: "matcha-tea",
    label: "Matcha & Tea",
    shortLabel: "Matcha & Tea",
    description:
      "Shade-grown first-harvest matcha whisked to order alongside small-batch loose-leaf infusions steeped at exact temperatures.",
    index: "02",
  },
  {
    id: "signature-drinks",
    label: "Signature Drinks",
    shortLabel: "Signatures",
    description:
      "House-made botanical syrups, cold reductions, and aromatic pairings composed like quiet evening cocktails—without the rush.",
    index: "03",
  },
  {
    id: "breakfast",
    label: "Breakfast",
    shortLabel: "Breakfast",
    description:
      "Laminated viennoiserie pulled warm from the oven, cultured butter, and bright morning plates built around peak-season produce.",
    index: "04",
  },
  {
    id: "desserts",
    label: "Desserts",
    shortLabel: "Desserts",
    description:
      "Restrained sweetness, dark roasted chocolate, toasted nuts, and delicate floral notes designed to sit beside a double shot or late pour.",
    index: "05",
  },
  {
    id: "all-day-bites",
    label: "All-Day Bites",
    shortLabel: "All-Day Bites",
    description:
      "Savoury sourdough tartines, warm herbs, and unhurried plates made for lingering conversations from noon through dusk.",
    index: "06",
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // 01 — COFFEE
  {
    id: "espresso-house-ritual",
    category: "coffee",
    name: "House Double Espresso",
    description:
      "Pulled low and slow for syrupy crema, balancing dark cocoa depth with toasted hazelnut sweetness and a quiet stone-fruit finish.",
    tastingNotes: "Dark cocoa · Hazelnut · Plum",
    price: 4.5,
    currencySymbol: "$",
    dietaryTags: ["Vegan", "Dairy-Free"],
    allergenNotice: "Contains caffeine. Verify final bean origins with staff.",
    image: "/images/menu-espresso.jpg",
    imageAlt:
      "Double shot espresso in a dark handmade stoneware demitasse with velvety caramel crema",
    featuredOnHome: true,
    verifiedBestseller: false,
    servingNote: "Served hot with sparkling mineral water",
    isPlaceholder: true,
  },
  {
    id: "velvet-cortado",
    category: "coffee",
    name: "Smoked Cardamom Cortado",
    description:
      "Equal parts ristretto and lightly textured microfoam kissed with green cardamom pod steeped gently into raw brown sugar.",
    tastingNotes: "Warm spice · Toffee · Silky finish",
    price: 5.5,
    currencySymbol: "$",
    dietaryTags: ["Vegetarian", "Oat Milk Option"],
    allergenNotice: "Contains dairy unless substituted with plant milk.",
    servingNote: "4.5 oz · Hot only",
    isPlaceholder: true,
  },
  {
    id: "single-origin-v60",
    category: "coffee",
    name: "Single-Origin Hand Pour",
    description:
      "Rotating washed or honey-processed micro-lot brewed to order through unbleached paper for tea-like aromatics and clean length.",
    tastingNotes: "Bergamot · Blossom · Wildflower honey",
    price: 6.5,
    currencySymbol: "$",
    dietaryTags: ["Vegan", "Dairy-Free"],
    allergenNotice: "Contains caffeine.",
    servingNote: "Carafe service for lingering",
    isPlaceholder: true,
  },
  {
    id: "brown-sugar-flat-white",
    category: "coffee",
    name: "Brown Butter Oat Flat White",
    description:
      "Double ristretto folded into velvety steamed oat milk with a whisper of toasted pecan aroma and flaky sea salt.",
    tastingNotes: "Toasted biscuit · Caramel · Sea salt",
    price: 6.0,
    currencySymbol: "$",
    dietaryTags: ["Vegetarian", "Dairy-Free Option"],
    allergenNotice: "Contains tree-nut notes in sample syrup; confirm ingredients.",
    servingNote: "Hot or poured gently over one clear cube",
    isPlaceholder: true,
  },

  // 02 — MATCHA & TEA
  {
    id: "ceremonial-matcha-latte",
    category: "matcha-tea",
    name: "Ceremonial Whisked Matcha",
    description:
      "First-harvest stone-milled green tea whisked by hand to an airy jade froth, softened with chilled or gently steamed milk.",
    tastingNotes: "Sweet umami · Fresh meadow · Cream",
    price: 6.5,
    currencySymbol: "$",
    dietaryTags: ["Vegetarian", "Oat Milk Option"],
    allergenNotice: "Contains dairy unless plant milk is selected.",
    featuredOnHome: true,
    verifiedBestseller: false,
    servingNote: "Hot or iced · Unsweetened by default",
    isPlaceholder: true,
  },
  {
    id: "hojicha-amber-latte",
    category: "matcha-tea",
    name: "Roasted Hojicha Latte",
    description:
      "Slow-roasted Japanese green tea leaves offering naturally lower caffeine, toasted chestnut warmth, and zero bitterness.",
    tastingNotes: "Roasted grain · Maple · Soft smoke",
    price: 6.0,
    currencySymbol: "$",
    dietaryTags: ["Vegetarian", "Low Caffeine"],
    allergenNotice: "Contains dairy unless substituted.",
    servingNote: "Comforting afternoon pour",
    isPlaceholder: true,
  },
  {
    id: "orchid-oolong-infusion",
    category: "matcha-tea",
    name: "High-Mountain Orchid Oolong",
    description:
      "Whole rolled leaves steeped in soft filtered water for fragrant orchard blossom aromatics and a honeyed mineral tail.",
    tastingNotes: "White orchid · Apricot · Mineral",
    price: 5.5,
    currencySymbol: "$",
    dietaryTags: ["Vegan", "Gluten-Free"],
    allergenNotice: "Naturally free of common allergens; confirm cross-contact.",
    servingNote: "Served with second steep carafe",
    isPlaceholder: true,
  },

  // 03 — SIGNATURE DRINKS
  {
    id: "ember-orchid-tonic",
    category: "signature-drinks",
    name: "Blood Orange Espresso Tonic",
    description:
      "Bright double shot floated slowly over chilled botanical quinine tonic, house blood-orange cordial, and a bruised rosemary sprig.",
    tastingNotes: "Bitter citrus · Herbal · Crisp fizz",
    price: 7.25,
    currencySymbol: "$",
    dietaryTags: ["Vegan", "Dairy-Free"],
    allergenNotice: "Contains caffeine.",
    featuredOnHome: true,
    verifiedBestseller: false,
    servingNote: "Served over hand-cut clear ice",
    isPlaceholder: true,
  },
  {
    id: "smoked-vanilla-cold-brew",
    category: "signature-drinks",
    name: "Charred Vanilla Cold Foam",
    description:
      "Eighteen-hour cold-steeped concentrate crowned with salted Madagascar vanilla cream and freshly grated tonka spice.",
    tastingNotes: "Dark chocolate · Burnt sugar · Velvet cream",
    price: 7.5,
    currencySymbol: "$",
    dietaryTags: ["Vegetarian"],
    allergenNotice: "Contains dairy.",
    servingNote: "12 oz chilled glass",
    isPlaceholder: true,
  },
  {
    id: "fig-leaf-matcha-fizz",
    category: "signature-drinks",
    name: "Fig Leaf & Yuzu Matcha Spritz",
    description:
      "Delicately sparkling yuzu mineral water layered under cold-whisked matcha and a whisper of green fig-leaf infusion.",
    tastingNotes: "Tart citrus · Botanical green · Effervescent",
    price: 7.5,
    currencySymbol: "$",
    dietaryTags: ["Vegan", "Dairy-Free"],
    allergenNotice: "Contains caffeine.",
    servingNote: "Tall flute · Seasonal concept",
    isPlaceholder: true,
  },

  // 04 — BREAKFAST
  {
    id: "pistachio-croissant",
    category: "breakfast",
    name: "Toasted Pistachio Twice-Baked Croissant",
    description:
      "Shatteringly crisp laminated pastry filled with roasted Sicilian pistachio frangipane, brushed lightly with orange blossom glaze.",
    tastingNotes: "Brown butter · Roasted nut · Citrus peel",
    price: 6.75,
    currencySymbol: "$",
    dietaryTags: ["Vegetarian", "Contains Nuts"],
    allergenNotice: "Contains wheat/gluten, dairy, eggs, and tree nuts.",
    featuredOnHome: true,
    verifiedBestseller: false,
    servingNote: "Baked each morning in small trays",
    isPlaceholder: true,
  },
  {
    id: "soft-scrambled-brioche",
    category: "breakfast",
    name: "Chive Butter Eggs & Sourdough",
    description:
      "Custard-soft pasture eggs folded with cultured chive butter, served atop thick toasted country sourdough and cracked black pepper.",
    tastingNotes: "Rich yolk · Fresh herb · Toasted crust",
    price: 12.5,
    currencySymbol: "$",
    dietaryTags: ["Vegetarian"],
    allergenNotice: "Contains eggs, wheat/gluten, and dairy.",
    servingNote: "Served until early afternoon",
    isPlaceholder: true,
  },
  {
    id: "whipped-mascarpone-toast",
    category: "breakfast",
    name: "Charred Fig & Whipped Mascarpone",
    description:
      "Warm seeded levain layered with airy lemon mascarpone, blistered black figs, raw wildflower honey, and crushed toasted walnuts.",
    tastingNotes: "Floral honey · Jammy fig · Tangy cream",
    price: 11.75,
    currencySymbol: "$",
    dietaryTags: ["Vegetarian", "Contains Nuts"],
    allergenNotice: "Contains dairy, wheat/gluten, and tree nuts.",
    servingNote: "Pairs naturally with hand pour",
    isPlaceholder: true,
  },

  // 05 — DESSERTS
  {
    id: "dark-espresso-torte",
    category: "desserts",
    name: "70% Espresso Ganache Torte",
    description:
      "Flourless single-origin dark chocolate torte infused with house ristretto, finished with smoked sea salt and unsweetened crème fraîche.",
    tastingNotes: "Bittersweet cocoa · Velvet roast · Sea salt",
    price: 8.5,
    currencySymbol: "$",
    dietaryTags: ["Vegetarian", "Gluten-Conscious"],
    allergenNotice: "Contains dairy and eggs. Confirm shared-kitchen cross-contact.",
    featuredOnHome: true,
    verifiedBestseller: false,
    servingNote: "Best enjoyed alongside a cortado",
    isPlaceholder: true,
  },
  {
    id: "burnt-basque-slice",
    category: "desserts",
    name: "Vanilla Bean Burnt Cheesecake",
    description:
      "Deeply caramelized blistered crown opening onto a molten, barely-set vanilla bean center with subtle citrus zest.",
    tastingNotes: "Toffee crust · Custard · Vanilla",
    price: 8.75,
    currencySymbol: "$",
    dietaryTags: ["Vegetarian"],
    allergenNotice: "Contains dairy and eggs.",
    servingNote: "Served at cool room temperature",
    isPlaceholder: true,
  },
  {
    id: "cardamom-affogato",
    category: "desserts",
    name: "Brown Sugar Orchid Affogato",
    description:
      "Fior di latte gelato drowned tableside with a fresh hot double shot and dusted lightly with toasted cardamom sugar.",
    tastingNotes: "Cold cream · Hot espresso · Warm spice",
    price: 7.75,
    currencySymbol: "$",
    dietaryTags: ["Vegetarian"],
    allergenNotice: "Contains dairy and caffeine.",
    servingNote: "Poured to order",
    isPlaceholder: true,
  },

  // 06 — ALL-DAY BITES
  {
    id: "wild-mushroom-tartine",
    category: "all-day-bites",
    name: "Roasted Chanterelle Tartine",
    description:
      "Garlic-rubbed country sourdough crowned with thyme-roasted seasonal mushrooms, lemon ricotta, and cold-pressed olive oil.",
    tastingNotes: "Earthy umami · Bright lemon · Crispy crumb",
    price: 14.0,
    currencySymbol: "$",
    dietaryTags: ["Vegetarian"],
    allergenNotice: "Contains wheat/gluten and dairy.",
    featuredOnHome: true,
    verifiedBestseller: false,
    servingNote: "All-day kitchen plate",
    isPlaceholder: true,
  },
  {
    id: "smoked-burrata-plate",
    category: "all-day-bites",
    name: "Heirloom Tomato & Burrata",
    description:
      "Creamy torn burrata dressed in basil oil, aged sherry vinegar, and crushed pink pepper beside warm blistered flatbread.",
    tastingNotes: "Sweet tomato · Creamy milk · Peppery herb",
    price: 14.5,
    currencySymbol: "$",
    dietaryTags: ["Vegetarian"],
    allergenNotice: "Contains dairy and wheat/gluten.",
    servingNote: "Made for sharing at dusk",
    isPlaceholder: true,
  },
  {
    id: "roasted-squash-galette",
    category: "all-day-bites",
    name: "Sage & Delicata Squash Galette",
    description:
      "Flaky rye-spelt crust folded over caramelized squash, aged Gruyère, crisp fried sage leaves, and green salad.",
    tastingNotes: "Nutty pastry · Sweet squash · Crisp sage",
    price: 13.75,
    currencySymbol: "$",
    dietaryTags: ["Vegetarian"],
    allergenNotice: "Contains wheat/gluten, dairy, and eggs.",
    servingNote: "Served warm",
    isPlaceholder: true,
  },
];

export function formatPrice(item: Pick<MenuItem, "price" | "currencySymbol">): string {
  return `${item.currencySymbol}${item.price.toFixed(2)}`;
}
