/**
 * Editorial storytelling datasets for Homepage experiences and gallery.
 * Photography uses unique art-directed placeholder assets in /public/images/.
 */

export interface SignatureExperience {
  id: string;
  index: string;
  title: string;
  timeHint: string;
  description: string;
  href: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
  aspectClass: string;
}

export interface GalleryPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  areaLabel: string;
  width: number;
  height: number;
  layoutSpan: string;
  isPlaceholder: boolean;
}

export const SIGNATURE_EXPERIENCES: SignatureExperience[] = [
  {
    id: "slow-morning",
    index: "01",
    title: "The Slow Morning",
    timeHint: "First light · Quiet tables",
    description:
      "Fresh coffee, warm laminated pastries, and a peaceful corner before the rest of the street wakes up.",
    href: "/menu?category=breakfast",
    ctaLabel: "Morning menu",
    image: "/images/exp-slow-morning.jpg",
    imageAlt:
      "Sunbeams across a flaky caramelized croissant and flat white coffee cup on a smoked oak table",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "afternoon-pause",
    index: "02",
    title: "The Afternoon Pause",
    timeHint: "Midday · Warm shadows",
    description:
      "Chilled botanical pours, stone-milled matcha, and conversations that happily stretch twenty minutes longer.",
    href: "/menu?category=signature-drinks",
    ctaLabel: "Signature drinks",
    image: "/images/exp-afternoon-pause.jpg",
    imageAlt:
      "Layered iced ceremonial matcha and sparkling blood orange espresso tonic resting on a brushed brass tray",
    aspectClass: "aspect-[4/5]",
  },
  {
    id: "evening-escape",
    index: "03",
    title: "The Evening Escape",
    timeHint: "Dusk · Low glow",
    description:
      "Comfort plates on warm stoneware, beeswax candlelight, and an unhurried table built for winding down.",
    href: "/menu?category=all-day-bites",
    ctaLabel: "All-day plates",
    image: "/images/exp-evening-escape.jpg",
    imageAlt:
      "Candlelit café banquette at twilight with roasted mushroom sourdough tartine and chilled cold brew glass",
    aspectClass: "aspect-[16/10]",
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "counter",
    src: "/images/gallery-counter.jpg",
    alt: "Architectural travertine and oak espresso counter with matte brass machine and stacked stoneware cups",
    caption: "The travertine bar — dialed in every morning before opening.",
    areaLabel: "Coffee Bar",
    width: 1600,
    height: 1000,
    layoutSpan: "md:col-span-7 aspect-[16/10]",
    isPlaceholder: true,
  },
  {
    id: "seating",
    src: "/images/gallery-seating.jpg",
    alt: "Quiet café corner with smoked oak chair, boucle cushion, and warm cream limewash wall",
    caption: "Quiet corners shaped for reading, listening, and lingering.",
    areaLabel: "Seating Nook",
    width: 1200,
    height: 1500,
    layoutSpan: "md:col-span-5 aspect-[4/5]",
    isPlaceholder: true,
  },
  {
    id: "details",
    src: "/images/gallery-details.jpg",
    alt: "Still life of whole roasted coffee beans, matte ceramic pour-over dripper, and folded natural linen",
    caption: "Texture matters — stoneware, linen, and whole roasted aromatics.",
    areaLabel: "Materiality",
    width: 1200,
    height: 1200,
    layoutSpan: "md:col-span-4 aspect-square",
    isPlaceholder: true,
  },
  {
    id: "pastry-table",
    src: "/images/gallery-pastry-table.jpg",
    alt: "Marble café counter spread with laminated cardamom buns, fig tart, and ceramic espresso cups",
    caption: "Small-batch bakes laid out warm while the morning light shifts.",
    areaLabel: "Pastry Counter",
    width: 1600,
    height: 1000,
    layoutSpan: "md:col-span-5 aspect-[16/10]",
    isPlaceholder: true,
  },
  {
    id: "orchid-wall",
    src: "/images/gallery-orchid-wall.jpg",
    alt: "Minimalist limewash plaster alcove holding a single sculptural white orchid under warm pin-spot light",
    caption: "A quiet floral study echoing the calm at the centre of the room.",
    areaLabel: "Details",
    width: 1200,
    height: 1500,
    layoutSpan: "md:col-span-3 aspect-[4/5]",
    isPlaceholder: true,
  },
];

export const STORY_PILLARS = [
  {
    number: "01",
    title: "Small-batch extraction",
    body: "Coffee should taste alive without shouting. We favour balanced sweetness, tactile mouthfeel, and careful temperature control over speed.",
  },
  {
    number: "02",
    title: "Tactile calm",
    body: "Heavy ceramic cups, limewashed walls, dimmed timber, and unhurried acoustics all shape how a drink actually feels in your hands.",
  },
  {
    number: "03",
    title: "Seasonal plates",
    body: "A focused kitchen lets every ingredient stay honest—warm sourdough, peak-season fruit, cultured butter, and restrained sweetness.",
  },
  {
    number: "04",
    title: "Hospitality without stiffness",
    body: "Refined spaces should still feel effortless to enter. Warm greetings, unhurried tables, and zero pressure to give up your chair early.",
  },
];
