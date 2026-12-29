export type MenuCategory =
  | "All"
  | "Cheesecakes"
  | "Layer Cakes"
  | "Cookies & Pastries"
  | "Gift Boxes";

export interface ProductVariant {
  id: string;
  label: string;
  serves: string;
  price: number;
}

export interface MenuItem {
  id: string;
  slug: string;
  code: string;
  name: string;
  category: Exclude<MenuCategory, "All">;
  price: number; // default display price (starting/first variant)
  badge: {
    label: string;
    tone: "rose" | "espresso" | "butter" | "porcelain";
  };
  note: string;
  shortDesc: string;
  fullDesc: string;
  serveWith: string;
  image: string;
  gallery: string[];
  imagePosition?: string;
  rating: number;
  reviewCount: number;
  egglessAvailable: boolean;
  allergens: string;
  shelfLife: string;
  storage: string;
  notice: string;
  highlights: string[];
  variants: ProductVariant[];
}

export interface BakeSpotlight {
  id: string;
  index: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  price: string;
  method: string;
  tastingNotes: string;
  ingredients: string;
  ranjanaQuote: string;
  servingTip: string;
  servingDetail: string;
  image: string;
  sensory: {
    label: string;
    score: number;
    descriptor: string;
  }[];
  menuId: string;
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  "All",
  "Cheesecakes",
  "Layer Cakes",
  "Cookies & Pastries",
  "Gift Boxes",
];

export const MENU_ITEMS: MenuItem[] = [
  {
    id: "strawberry-glaze-cheesecake",
    slug: "strawberry-glaze-cheesecake",
    code: "01",
    name: "Strawberry Glaze Cheesecake",
    category: "Cheesecakes",
    price: 340,
    badge: { label: "HOUSE ICON", tone: "rose" },
    note: "House Icon · Eggless available",
    shortDesc:
      "Velvety homemade vanilla bean cheesecake on a toasted biscuit crust, topped with slow-simmered berry glaze and fresh strawberries.",
    fullDesc:
      "Our signature small-batch cheesecake is baked low and slow until silken, chilled overnight for 14 hours, and finished with whole-strawberry blush glaze made without artificial colors or premixes. Choose a tasting slice or order a full 1 lb, 2 lb, or 3 lb celebration cake.",
    serveWith: "Serve chilled at 8°C",
    image: "/images/hero-cheesecake.jpg",
    gallery: ["/images/hero-cheesecake.jpg", "/images/menu-strawberries.jpg", "/images/cafe-flatlay.jpg"],
    imagePosition: "object-center",
    rating: 4.9,
    reviewCount: 48,
    egglessAvailable: true,
    allergens: "Dairy, Gluten (Wheat)",
    shelfLife: "3 days refrigerated",
    storage: "Keep chilled in airtight box; rest 8 min before slicing",
    notice: "Slices daily · Whole cakes 48 hrs",
    highlights: [
      "Slow-simmered whole strawberry glaze — zero food color",
      "Crisp pre-baked cultured butter biscuit crust",
      "Available 100% eggless on request",
      "Finished fresh with ripe berry crown",
    ],
    variants: [
      { id: "slice", label: "Single Slice", serves: "1 serving", price: 340 },
      { id: "1lb", label: "1 Pound (6-inch)", serves: "4–6 guests", price: 1150 },
      { id: "2lb", label: "2 Pound (8-inch)", serves: "8–12 guests", price: 2150 },
      { id: "3lb", label: "3 Pound (Tiered)", serves: "14–18 guests", price: 3150 },
    ],
  },
  {
    id: "mocha-cocoa-fudge-cake",
    slug: "mocha-cocoa-fudge-cake",
    code: "02",
    name: "Mocha Cocoa Fudge Cake",
    category: "Layer Cakes",
    price: 360,
    badge: { label: "CHEF'S PICK", tone: "espresso" },
    note: "70% Cocoa · Subtle bean aroma",
    shortDesc:
      "Three dark cocoa sponge tiers delicately infused with cocoa-bean aroma, whipped fudge ganache, and a fresh strawberry crown.",
    fullDesc:
      "A showstopping homemade celebration cake built with three plush layers of 70% Dutch-process cocoa sponge, rich whipped chocolate ganache, and a glossy dark drip topped with a fresh crimson berry. Deep, balanced, and never overly sweet.",
    serveWith: "Best at room temperature",
    image: "/images/espresso-fudge-cake.jpg",
    gallery: ["/images/espresso-fudge-cake.jpg", "/images/cafe-flatlay.jpg"],
    imagePosition: "object-center",
    rating: 4.9,
    reviewCount: 36,
    egglessAvailable: true,
    allergens: "Dairy, Gluten (Wheat), Cocoa",
    shelfLife: "3–4 days refrigerated",
    storage: "Bring to cool room temperature 15 min before serving",
    notice: "Slices daily · Whole cakes 48 hrs",
    highlights: [
      "70% dark couverture chocolate ganache",
      "Three plush homemade cocoa sponge tiers",
      "Balanced sweetness — never cloying",
      "Eggless option holds identical tender crumb",
    ],
    variants: [
      { id: "slice", label: "Single Slice", serves: "1 serving", price: 360 },
      { id: "1lb", label: "1 Pound (6-inch)", serves: "5–7 guests", price: 980 },
      { id: "2lb", label: "2 Pound (8-inch)", serves: "10–14 guests", price: 1850 },
      { id: "3lb", label: "3 Pound (Tiered)", serves: "16–20 guests", price: 2700 },
    ],
  },
  {
    id: "brown-butter-croissant",
    slug: "golden-butter-croissants",
    code: "03",
    name: "Golden Butter Croissants",
    category: "Cookies & Pastries",
    price: 180,
    badge: { label: "BAKED 7 AM", tone: "butter" },
    note: "Baked fresh every morning",
    shortDesc:
      "Three-day cold-fermented homemade pastry laminated with cultured browned butter for crisp, honeycomb layers.",
    fullDesc:
      "Patiently folded over 72 hours using real cultured butter for shatteringly crisp golden ribbons outside and soft honeycomb layers within. Ideal for weekend breakfasts, tea tables, and thoughtful gift boxes.",
    serveWith: "Warm 2 min before eating",
    image: "/images/menu-croissants.jpg",
    gallery: ["/images/menu-croissants.jpg", "/images/cafe-flatlay.jpg"],
    imagePosition: "object-center",
    rating: 4.8,
    reviewCount: 29,
    egglessAvailable: true,
    allergens: "Dairy, Gluten (Wheat)",
    shelfLife: "2 days airtight",
    storage: "Store airtight; reheat at 170°C for 3 min (skip microwave)",
    notice: "Same-day morning batches",
    highlights: [
      "72-hour cold-fermented laminated dough",
      "Cultured browned butter — zero margarine",
      "Crisp golden crust, airy honeycomb center",
      "Packed warm in parchment bakery sleeve",
    ],
    variants: [
      { id: "box2", label: "Box of 2", serves: "1–2 guests", price: 180 },
      { id: "box4", label: "Box of 4", serves: "3–4 guests", price: 340 },
      { id: "box6", label: "Box of 6", serves: "5–6 guests", price: 495 },
    ],
  },
  {
    id: "sea-salt-dark-cookies",
    slug: "sea-salt-dark-chunk-cookies",
    code: "04",
    name: "Sea Salt Dark Chunk Cookies",
    category: "Cookies & Pastries",
    price: 195,
    badge: { label: "BOX OF 2", tone: "espresso" },
    note: "Box of 2 · Brown butter dough",
    shortDesc:
      "Caramelized brown-sugar edges cradling gooey pools of 70% dark chocolate, toasted cocoa bean notes, and flaky sea salt.",
    fullDesc:
      "Thick, bakery-style brown butter cookies crafted with chopped dark chocolate bars (never chips) so wide molten puddles form through every bite. Finished hot from the oven with crisp flakes of sea salt.",
    serveWith: "Soft center · Crisp edge",
    image: "/images/menu-cookies.jpg",
    gallery: ["/images/menu-cookies.jpg", "/images/cafe-flatlay.jpg"],
    imagePosition: "object-center",
    rating: 4.9,
    reviewCount: 54,
    egglessAvailable: true,
    allergens: "Dairy, Gluten (Wheat)",
    shelfLife: "5 days airtight",
    storage: "Keep in airtight tin at room temperature",
    notice: "24 hrs notice for Box of 12",
    highlights: [
      "Hand-chopped 70% dark chocolate puddles",
      "Nutty golden browned cultured butter",
      "Crunchy caramelized rim, chewy soft heart",
      "Finished with delicate flaky sea salt",
    ],
    variants: [
      { id: "box2", label: "Box of 2", serves: "1–2 servings", price: 195 },
      { id: "box6", label: "Box of 6", serves: "Sharing tin", price: 540 },
      { id: "box12", label: "Box of 12", serves: "Party box", price: 1020 },
    ],
  },
  {
    id: "homemade-strawberry-compote",
    slug: "fresh-strawberry-compote",
    code: "05",
    name: "Fresh Strawberry Compote",
    category: "Cheesecakes",
    price: 220,
    badge: { label: "SMALL BATCH", tone: "porcelain" },
    note: "Small jar · No artificial color",
    shortDesc:
      "Whole ripe strawberries gently reduced with cane sugar and fresh lemon zest for cheesecakes, toast, pancakes, or yogurt.",
    fullDesc:
      "The very same natural glossy berry compote spooned over our house cheesecake — bottled fresh in sterilized glass jars. Bright, tangy, lightly sweetened, and completely free of artificial color or pectin gels.",
    serveWith: "Keep refrigerated 7 days",
    image: "/images/menu-strawberries.jpg",
    gallery: ["/images/menu-strawberries.jpg", "/images/hero-cheesecake.jpg"],
    imagePosition: "object-center",
    rating: 4.8,
    reviewCount: 22,
    egglessAvailable: true,
    allergens: "None (Dairy & Gluten Free)",
    shelfLife: "7 days refrigerated",
    storage: "Use a clean dry spoon; refrigerate immediately after opening",
    notice: "Fresh batch Tue & Fri",
    highlights: [
      "100% real whole ripe strawberries",
      "Zero preservatives or food coloring",
      "Balanced with fresh lemon juice & vanilla",
      "Eggless, dairy-free & gluten-free",
    ],
    variants: [
      { id: "200g", label: "200g Glass Jar", serves: "8–10 spoonfuls", price: 220 },
      { id: "400g", label: "400g Pantry Jar", serves: "16–20 spoonfuls", price: 390 },
    ],
  },
  {
    id: "ranjana-signature-box",
    slug: "signature-bakery-box",
    code: "06",
    name: "The Signature Bakery Box",
    category: "Gift Boxes",
    price: 980,
    badge: { label: "MOST GIFTED", tone: "rose" },
    note: "Serves 3–4 · Gift wrapped",
    shortDesc:
      "Keepsake kraft box tied in blush cotton twine with strawberry cheesecake, fudge cake slice, two croissants, and dark chunk cookies.",
    fullDesc:
      "Thoughtfully curated for birthdays, thank-you gifting, and slow family Sundays. Every box is packed fresh the morning of pickup, tied in blush cotton twine, and accompanied by a complimentary handwritten note card.",
    serveWith: "Free handwritten note",
    image: "/images/menu-gift-box.jpg",
    gallery: ["/images/menu-gift-box.jpg", "/images/cafe-flatlay.jpg"],
    imagePosition: "object-center",
    rating: 5.0,
    reviewCount: 41,
    egglessAvailable: true,
    allergens: "Dairy, Gluten (Wheat)",
    shelfLife: "2–3 days (chilled cakes)",
    storage: "Refrigerate cake slices; keep cookies & croissants airtight",
    notice: "24–48 hrs advance booking",
    highlights: [
      "Signature blush-twine keepsake kraft box",
      "Assortment of cakes, croissants & cookies",
      "Complimentary handwritten gift card",
      "100% eggless box option available",
    ],
    variants: [
      { id: "classic", label: "Classic Box (6 pcs)", serves: "3–4 guests", price: 980 },
      { id: "grand", label: "Grand Box (12 pcs)", serves: "6–8 guests", price: 1850 },
    ],
  },
];

export const BAKE_SPOTLIGHTS: BakeSpotlight[] = [
  {
    id: "strawberry",
    index: "01",
    tabLabel: "Strawberry Glaze",
    title: "Strawberry Glaze Cheesecake",
    subtitle:
      "Our signature homemade slice — bright, silken, and topped with real berry glaze.",
    price: "₹340 / slice",
    method: "Baked low, chilled 14 hours overnight",
    ingredients: "Cream cheese · whole strawberries · vanilla bean · biscuit crust",
    tastingNotes: "Sweet vanilla cream, bright berry snap, buttery toasted base",
    ranjanaQuote:
      "I simmer the glaze slowly with whole strawberries and a squeeze of lemon so it keeps its natural blush without a drop of food coloring.",
    servingTip: "Chilled Table Note",
    servingDetail:
      "Rest out of the fridge for 8 minutes before slicing with a warm, dry knife.",
    image: "/images/hero-cheesecake.jpg",
    sensory: [
      { label: "Sweetness", score: 3, descriptor: "Balanced" },
      { label: "Creaminess", score: 5, descriptor: "Silken" },
      { label: "Berry Tang", score: 4, descriptor: "Fresh & bright" },
    ],
    menuId: "strawberry-glaze-cheesecake",
  },
  {
    id: "mocha",
    index: "02",
    tabLabel: "Mocha Fudge",
    title: "Mocha Cocoa Fudge Cake",
    subtitle:
      "Rich dark cocoa layers folded with a gentle roasted-bean depth and silky fudge.",
    price: "₹360 / slice",
    method: "Small batch · Baked fresh to order",
    ingredients: "70% dark chocolate · Dutch cocoa · cultured butter · fresh cream",
    tastingNotes: "Deep bittersweet chocolate, warm toasted cocoa, velvety crumb",
    ranjanaQuote:
      "We do not serve brewed coffee — we bake with chocolate and subtle bean aromatics so every sponge tastes rich, tender, and deeply comforting.",
    servingTip: "Best Texture",
    servingDetail:
      "Bring to cool room temperature for 15 minutes so the fudge ganache softens.",
    image: "/images/espresso-fudge-cake.jpg",
    sensory: [
      { label: "Sweetness", score: 2, descriptor: "Restrained" },
      { label: "Richness", score: 5, descriptor: "Decadent" },
      { label: "Cocoa Depth", score: 5, descriptor: "Pronounced" },
    ],
    menuId: "mocha-cocoa-fudge-cake",
  },
  {
    id: "croissant",
    index: "03",
    tabLabel: "Butter Croissant",
    title: "Golden Butter Croissants",
    subtitle:
      "Crisp, laminated homemade morning pastry folded slowly over three unhurried days.",
    price: "₹180 / pair",
    method: "72-hour cold fermentation · Hand laminated",
    ingredients: "Unbleached flour · cultured butter · raw honey · sea salt",
    tastingNotes: "Nutty browned butter, shatteringly flaky crust, soft honeycomb core",
    ranjanaQuote:
      "Real butter patience cannot be rushed. Chilling the dough overnight between turns creates those airy golden ribbons right inside a home oven.",
    servingTip: "Reheat Guide",
    servingDetail:
      "Warm at 170°C for 3 minutes (never microwave) to bring back the crisp flake.",
    image: "/images/menu-croissants.jpg",
    sensory: [
      { label: "Flakiness", score: 5, descriptor: "Crisp ribbons" },
      { label: "Butteriness", score: 5, descriptor: "Rich & nutty" },
      { label: "Sweetness", score: 1, descriptor: "Lightly sweet" },
    ],
    menuId: "brown-butter-croissant",
  },
  {
    id: "box",
    index: "04",
    tabLabel: "Bakery Box",
    title: "The Signature Bakery Box",
    subtitle:
      "Our curated homemade assortment wrapped in kraft paper and blush cotton twine.",
    price: "₹980 / box",
    method: "Packed fresh to order · Free note card",
    ingredients: "Cheesecake · fudge slice · 2 croissants · 2 sea-salt cookies",
    tastingNotes: "Four distinct textures built for weekend tables and heartfelt gifting",
    ranjanaQuote:
      "Composed for birthdays, thank-you gifts, and slow family Sundays when everyone wants a bite of something homemade.",
    servingTip: "Storage Note",
    servingDetail:
      "Store cakes chilled up to 3 days and keep pastries airtight at room temperature.",
    image: "/images/menu-gift-box.jpg",
    sensory: [
      { label: "Variety", score: 5, descriptor: "Curated" },
      { label: "Freshness", score: 5, descriptor: "Same-day bake" },
      { label: "Gift Appeal", score: 5, descriptor: "Ribboned" },
    ],
    menuId: "ranjana-signature-box",
  },
];

export const MORNING_LEDGER = [
  {
    time: "05:30",
    title: "Weigh, Fold & Rest",
    desc: "Real butter softens to room temperature while vanilla bean cheesecake batters and cookie doughs are weighed by hand.",
  },
  {
    time: "07:00",
    title: "Bake & Simmer Glaze",
    desc: "Golden croissants and cocoa sponges fill the kitchen with warmth as whole strawberries simmer into our signature blush glaze.",
  },
  {
    time: "09:00",
    title: "Chill, Finish & Ribbon",
    desc: "Cakes receive their final fruit garnish and keepsake boxes are tied in blush cotton twine with handwritten cards.",
  },
];

export const LOVE_NOTES = [
  {
    quote:
      "The strawberry glaze cheesecake is astonishingly balanced — never overly sweet, impossibly silken, and visibly made with real berries.",
    author: "Ananya Sen",
    detail: "Regular customer",
  },
  {
    quote:
      "Every guest at our anniversary asked where the cocoa fudge cake and blush-tied boxes came from. Genuine homemade warmth in every slice.",
    author: "Rohan & Meera K.",
    detail: "Custom celebration cake",
  },
  {
    quote:
      "Finally a home bakery where the butter croissants actually flake and the sea salt cookies stay soft inside. Nothing tastes premixed.",
    author: "Devika Roy",
    detail: "Weekend bakery box",
  },
];

export const BAKERY_FAQS: FaqEntry[] = [
  {
    question: "Is The Bake & Beans a cafe or a homemade bakery?",
    answer:
      "The Bake & Beans by Ranjana Tudu is a dedicated homemade bakery specializing in small-batch cheesecakes, dark cocoa layer cakes, butter croissants, sea-salt chunk cookies, and giftable bakery boxes. We do not brew or sell coffee drinks — all orders are freshly baked desserts and pastries for pickup or local delivery.",
  },
  {
    question: "Do you offer eggless homemade cakes and cheesecakes?",
    answer:
      "Yes. Our signature Strawberry Glaze Cheesecake, celebration layer cakes, and dark chocolate chunk cookies can all be prepared 100% eggless on request with zero compromise on silky texture.",
  },
  {
    question: "How much advance notice is required for custom orders?",
    answer:
      "We request at least 48 hours’ notice for custom cakes, whole 1 lb / 2 lb / 3 lb cheesecakes, and curated bakery boxes so every batter, glaze, and pastry is baked fresh from scratch.",
  },
  {
    question: "Are artificial colors or cake premixes used?",
    answer:
      "Never. Every cake uses real cultured butter, pure vanilla, 70% dark cocoa, and slow-simmered whole strawberries for our signature pastel blush glaze.",
  },
  {
    question: "How should I store homemade cheesecakes and pastries?",
    answer:
      "Store cheesecakes and fudge cakes refrigerated in an airtight box for up to 3 days and rest slices for 8–10 minutes before serving. Keep butter croissants and cookies airtight at room temperature; warm croissants at 170°C for 3 minutes before enjoying.",
  },
];
