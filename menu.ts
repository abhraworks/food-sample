export type MenuCategory = "Kitchen" | "Bar" | "Late";
export type MenuShape = "portrait" | "landscape" | "square";

export interface MenuItem {
  slug: string;
  index: string;
  name: string;
  category: MenuCategory;
  course: string;
  price: string;
  format: string;
  featured: boolean;
  tagline: string;
  summary: string;
  /** Where the dish or drink comes from — the idea behind it. */
  story: string;
  /** How it is made — ingredients, fire, technique. */
  build: string;
  /** How to enjoy it — what to drink with it, when to order it. */
  pairing: string;
  allergens: string;
  principle: string;
  principleNote: string;
  cover: string;
  coverAlt: string;
  coverShape: MenuShape;
  coverPosition: string;
  detail: string;
  detailAlt: string;
  detailCaption: string;
  accent: string;
  metaDescription: string;
}

export const menuItems: MenuItem[] = [
  {
    slug: "ember-bread",
    index: "01",
    name: "Ember Bread & Smoked Butter",
    category: "Kitchen",
    course: "Bread & snacks",
    price: "€7",
    format: "To share",
    featured: false,
    tagline: "The first thing on every table.",
    summary:
      "A dark, slow-fermented loaf baked at the edge of the wood fire, torn at the table with a pot of butter whipped over embers and finished with sea salt.",
    story:
      "Every night starts here. The dough is mixed in the afternoon and left to take its time while the fire is built — then each loaf is baked hard and fast beside the embers, so the crust blisters and the middle stays soft and smoky. The butter is churned in-house, browned in a pan over the coals and whipped with a little smoked salt. It is not a complicated plate. It is the one people ask us to wrap up and take home.",
    build:
      "Stone-milled wheat and rye, a long overnight ferment, a hot ember bake. The butter is cultured local cream, ember-smoked sea salt and a touch of burnt honey. The butter melts before the bread reaches the table; the last piece is best used to mop the plate.",
    pairing:
      "Order it the moment you sit down, with a glass of dry vermouth or the house sparkling. The bread is also the best partner for the charred leek's almond oil and for the last spoonful of the tagliatelle sauce.",
    allergens: "Contains gluten and dairy. Vegan bread available on request.",
    principle: "A table starts to relax the moment there's bread on it.",
    principleNote:
      "A slow ferment, a hot fire and butter made in-house turn something simple into a ritual.",
    cover: "/images/menu/ember-bread-cover.jpg",
    coverAlt:
      "A dark, crusty round loaf of sourdough bread on a black surface, dusted with flour.",
    coverShape: "portrait",
    coverPosition: "50% 52%",
    detail: "/images/menu/ember-bread-detail.jpg",
    detailAlt:
      "Slices of sourdough bread on a dark surface, showing the open, airy crumb.",
    detailCaption: "The dark bake — crust, crumb and a little smoke.",
    accent: "#D6922F",
    metaDescription:
      "Ember Bread & Smoked Butter at Alder House — a slow-fermented loaf baked beside the wood fire, served with ember-whipped butter.",
  },
  {
    slug: "charred-leek",
    index: "02",
    name: "Charred Leek, Almond & Alder Oil",
    category: "Kitchen",
    course: "Small plate",
    price: "€12",
    format: "Vegetarian",
    featured: false,
    tagline: "Smoke, sweetness and a green, peppery finish.",
    summary:
      "Leeks left over the coals until the outside blackens and the heart turns sweet, dressed with toasted almond cream, pickled walnut and a vivid oil made from wild alder leaves.",
    story:
      "The leeks are the first thing our chefs put on the fire each evening. They look ruined before they are ready — black at the edges, collapsing under their own weight — and then you cut into the middle and find it silky and sweet. We hold a little of that smoke in the oil, too: wild alder leaves picked in spring from the hills outside Lisbon, blanched and blitzed with a good olive oil, so every spoonful tastes like a walk after dinner.",
    build:
      "Ember-roasted leeks, almond cream, pickled walnut, a spoonful of alder-leaf oil and a scattering of crispy leek tops for texture. The dish is finished with lemon zest and a little of the leek's own reduced juices.",
    pairing:
      "A glass of small-production white from the Douro or a Fig Leaf Spritz, if you are keeping the evening soft. It is also ideal as a shared start before the sea bass.",
    allergens: "Contains nuts (almond, walnut). Vegan cream available on request.",
    principle: "Let the fire take something away, and taste what's left.",
    principleNote:
      "Charred leek, toasted almond and wild alder oil settle into one deeply savoury small plate.",
    cover: "/images/menu/charred-leek-cover.jpg",
    coverAlt:
      "A white plate of charred leeks and grilled vegetables with herbs, photographed from above beside a fork and knife.",
    coverShape: "portrait",
    coverPosition: "50% 50%",
    detail: "/images/menu/charred-leek-detail.jpg",
    detailAlt:
      "A close-up of golden roasted vegetables and charred leeks with herbs.",
    detailCaption: "From the coals — black at the edges, sweet in the middle.",
    accent: "#D6922F",
    metaDescription:
      "Charred Leek, Almond & Alder Oil at Alder House — ember-roasted leeks, almond cream, pickled walnut and wild alder-leaf oil.",
  },
  {
    slug: "wood-fired-sea-bass",
    index: "03",
    name: "Wood-Fired Sea Bass",
    category: "Kitchen",
    course: "Large plate",
    price: "€28",
    format: "From the grill",
    featured: true,
    tagline: "Crisp skin, sweet flesh, a bowl of green.",
    summary:
      "Line-caught sea bass cooked skin-side down over oak and finished with a bright herb oil, charred greens and a squeeze of lemon from the terrace tree.",
    story:
      "The fish arrives from the market at dawn and goes on the fire at dusk. We cook it simply — salt, oil, a hot grate — because the best sea bass needs almost nothing. What makes the plate is the green oil: parsley, coriander, a little mint and whatever herbs are bright that week, pounded with olive oil and lemon and spooned into the bowl just before it comes to the table. On wet evenings the smell from the grill reaches the front door before you do.",
    build:
      "A sea bass fillet grilled skin-side down over oak, charred seasonal greens, herb oil, lemon and a little brown-butter gnocchi for those who want something richer (vegetarian version with celeriac). The skin is the point; we do not cover it.",
    pairing:
      "A chilled white from the Setúbal peninsula, or a glass of the house sparkling. If you are sharing, start with the bread and the charred leek, then one sea bass and one tagliatelle between two.",
    allergens: "Contains fish. Ask about dairy when ordering the rich version.",
    principle: "A hot fire and good fish need very little negotiating.",
    principleNote:
      "Crisp skin, bright herb oil and charred greens — the wood fire does the talking.",
    cover: "/images/menu/sea-bass-cover.jpg",
    coverAlt:
      "A crisp sea bass fillet with a charred lemon slice sitting in a vivid green herb sauce on a white plate.",
    coverShape: "portrait",
    coverPosition: "50% 50%",
    detail: "/images/menu/sea-bass-detail.jpg",
    detailAlt:
      "A sea bass fillet with vegetables and a creamy sauce on a blue ceramic plate.",
    detailCaption: "Sea bass, herb oil — a green plate against the night.",
    accent: "#D6922F",
    metaDescription:
      "Wood-Fired Sea Bass at Alder House — line-caught sea bass grilled over oak with charred greens and a bright herb oil.",
  },
  {
    slug: "chestnut-shiitake-tagliatelle",
    index: "04",
    name: "Chestnut & Shiitake Tagliatelle",
    category: "Kitchen",
    course: "Large plate",
    price: "€22",
    format: "Vegetarian",
    featured: true,
    tagline: "Slow-cooked, deeply savoury, made for a spoon.",
    summary:
      "Hand-cut tagliatelle tossed in a dark chestnut and shiitake ragù, finished with aged sheep's cheese, grilled spring onion and a grind of black pepper.",
    story:
      "We wanted a pasta for the nights when the air turns cool — something that tastes as if it has been cooking all day, without asking anything of the fire at the last minute. Chestnuts give it sweetness; shiitake and a spoonful of miso give it depth. The pasta is made in the kitchen each afternoon and cut a little wider than seems sensible, so it can carry the sauce. It is the plate most often passed around the table for 'just one more forkful'.",
    build:
      "Fresh egg tagliatelle, chestnut and shiitake ragù with miso and thyme, butter, aged sheep's cheese and grilled spring onion. We finish it in the pan with a splash of pasta water until the sauce clings to every ribbon.",
    pairing:
      "A glass of chilled, light red — served with a slight chill, as it would be at home — or a dry cider from the bar list. Add the charred leek on the side for the table.",
    allergens: "Contains gluten, egg, dairy. Vegan version made with semolina pasta on request.",
    principle: "Good pasta is mostly patience with a little butter.",
    principleNote:
      "Chestnut, shiitake and a slow ragù turn a simple plate of tagliatelle into the heart of the table.",
    cover: "/images/menu/tagliatelle-cover.jpg",
    coverAlt:
      "A warm bowl of creamy tagliatelle with mushrooms, herbs and a fork and spoon on a linen cloth.",
    coverShape: "square",
    coverPosition: "50% 50%",
    detail: "/images/menu/tagliatelle-detail.jpg",
    detailAlt:
      "Close-up of tagliatelle with mushrooms and a generous dusting of grated cheese on a dark plate.",
    detailCaption: "The ragù — chestnut, shiitake and a long afternoon.",
    accent: "#D6922F",
    metaDescription:
      "Chestnut & Shiitake Tagliatelle at Alder House — hand-cut pasta, dark mushroom and chestnut ragù, aged sheep's cheese.",
  },
  {
    slug: "alder-negroni",
    index: "05",
    name: "Alder Negroni",
    category: "Bar",
    course: "Signature cocktail",
    price: "€14",
    format: "Stirred · 24% ABV",
    featured: true,
    tagline: "Bitter, bright, and ours.",
    summary:
      "London dry gin infused with alder leaf and a little orange peel, stirred with a house vermouth and a red bitter, poured over one clear block of ice.",
    story:
      "The first drink we ever put on the menu, and the one we have never been allowed to take off. The twist is the alder leaf: steeped gently in gin for two days, it lends a green, almost tea-like edge that keeps the Negroni from feeling heavy. We stir it longer than you might expect and serve it cold enough to hold its shape for the whole glass. There is no fruit fan on top — just one wide strip of orange peel, expressed over the top and tucked against the ice.",
    build:
      "Alder-leaf infused London dry gin, house red vermouth (a blend of three wines, bitter orange and gentian), and a classic red bitter. Stirred over ice until very cold, strained onto a single clear block, and finished with orange oil.",
    pairing:
      "The Negroni is an aperitivo: order it while you decide, or with the bread and the charred leek. It also holds its own beside the burnt honey tart at the end of the night.",
    allergens: "Vegan. Contains no dairy, egg, gluten or nuts.",
    principle: "A classic doesn't need fixing. It just needs one leaf of your own.",
    principleNote:
      "Alder leaf and clear ice give the house Negroni a green, bittersweet edge.",
    cover: "/images/menu/alder-negroni-cover.jpg",
    coverAlt:
      "A close-up of a deep red Negroni over ice with a slice of orange in a dark, warmly lit bar.",
    coverShape: "portrait",
    coverPosition: "50% 50%",
    detail: "/images/menu/alder-negroni-detail.jpg",
    detailAlt:
      "A bartender pouring a cocktail through a strainer into a glass over ice, lit from behind.",
    detailCaption: "Stirred long, strained cold — the bar at work.",
    accent: "#D6922F",
    metaDescription:
      "The Alder Negroni at Alder House — alder-leaf gin, house vermouth, red bitter and a wide strip of orange peel.",
  },
  {
    slug: "smoked-old-fashioned",
    index: "06",
    name: "Smoked Old Fashioned",
    category: "Bar",
    course: "Signature cocktail",
    price: "€15",
    format: "Stirred · 32% ABV",
    featured: false,
    tagline: "Oak smoke, brown sugar and a slow orange finish.",
    summary:
      "A rye-led Old Fashioned sweetened with burnt honey syrup, finished with a little oak smoke under a cloche and an expressed orange peel.",
    story:
      "We wanted the Old Fashioned to feel like the last hour of a long dinner: warm, a little smoky, not too sweet. The syrup is made each morning by burning local honey in a pan until it turns dark, then loosening it with hot water. The drink is built in a heavy glass over a large rock, and before it leaves the bar we catch a little oak smoke from a small smoking iron and lift the cloche at the table. It is a bit of theatre, but it also makes the first sip taste like the fire.",
    build:
      "Rye whiskey, burnt honey syrup, two dashes of aromatic bitters and a drop of orange bitters, stirred down and poured over a large block of ice. Oak-smoked under a cloche and finished with a wide orange peel.",
    pairing:
      "A slow sipper for the Late Room, or the drink to carry you through the burnt honey tart. If you are eating at the counter, ask the bartender to make it while you watch the fire.",
    allergens: "Vegetarian. Contains no dairy, egg, gluten or nuts.",
    principle: "The last drink of the night should taste like the fire is still burning.",
    principleNote:
      "Burnt honey, rye and a breath of oak smoke make the Old Fashioned feel like a late-room ritual.",
    cover: "/images/menu/smoked-old-fashioned-cover.jpg",
    coverAlt:
      "An amber Old Fashioned with an orange peel on a wooden bar, with warm bokeh lights behind.",
    coverShape: "landscape",
    coverPosition: "50% 50%",
    detail: "/images/menu/smoked-old-fashioned-detail.jpg",
    detailAlt:
      "A dark, moody close-up of a cocktail glass with ice and orange peel against a background of soft amber lights.",
    detailCaption: "Oak smoke, amber light — the last hour of the night.",
    accent: "#D6922F",
    metaDescription:
      "Smoked Old Fashioned at Alder House — rye, burnt honey syrup, oak smoke and orange peel, served over a large rock.",
  },
  {
    slug: "fig-leaf-spritz",
    index: "07",
    name: "Fig Leaf Spritz",
    category: "Bar",
    course: "Signature cocktail",
    price: "€11",
    format: "Low & no · 8% ABV",
    featured: false,
    tagline: "A little bitter, a little green, very easy.",
    summary:
      "A house fig-leaf cordial topped with sparkling wine and soda, poured over ice with an orange slice. Zero-proof made the same way, without the wine.",
    story:
      "The fig tree in the courtyard gives us more leaves than we know what to do with, so each summer we blanch them, blend them with sugar and lemon and keep the green cordial in the fridge behind the bar. It makes a spritz that is less sweet than most — bitter orange and a pinch of salt do the rest. It is the drink we pour for anyone who says they don't know what they want yet.",
    build:
      "House fig-leaf cordial, a bitter orange aperitivo, cold sparkling wine and a splash of soda over ice, finished with an orange slice. The zero-proof version swaps the sparkling wine for a crisp botanical soda.",
    pairing:
      "Made for the terrace and the first half of the evening. It sits nicely beside the charred leek, the sea bass or simply a bowl of almonds at the bar.",
    allergens: "Vegan. Contains sulphites (sparkling wine). Zero-proof version has none.",
    principle: "A spritz should feel like the window being opened.",
    principleNote:
      "Fig-leaf cordial and bitter orange keep this spritz fresh, green and made for a second glass.",
    cover: "/images/menu/fig-leaf-spritz-cover.jpg",
    coverAlt:
      "A close-up of a bright orange spritz in a wine glass with ice and a slice of orange.",
    coverShape: "portrait",
    coverPosition: "50% 42%",
    detail: "/images/menu/fig-leaf-spritz-detail.jpg",
    detailAlt:
      "Two amber cocktails in glasses on a candlelit table at night, one with a small glass stopper beside it.",
    detailCaption: "Golden hour on the terrace — one more before dinner.",
    accent: "#D6922F",
    metaDescription:
      "Fig Leaf Spritz at Alder House — house fig-leaf cordial, bitter orange, sparkling wine and soda. Low-ABV, with a zero-proof option.",
  },
  {
    slug: "burnt-honey-custard-tart",
    index: "08",
    name: "Burnt Honey Custard Tart",
    category: "Late",
    course: "Dessert",
    price: "€9",
    format: "Served until midnight",
    featured: true,
    tagline: "The reason to stay for one more.",
    summary:
      "A thin, all-butter tart shell filled with burnt honey custard and baked until the top crackles, served with a spoonful of crème fraîche and a little sea salt.",
    story:
      "We tested this tart for a month before it earned its place on the menu. The trick is burning the honey just enough — a shade past golden, not quite bitter — and baking the custard fast so the top caramelises while the middle stays soft. It arrives at the table whole, in its own little dish, with a spoonful of crème fraîche to cut through the sweetness. People who say they don't want dessert tend to change their minds when it passes their side of the table.",
    build:
      "A thin sweet pastry shell, burnt local honey custard, a brûléed top finished with a little sea salt and a spoonful of crème fraîche with lemon zest. Served warm, never cold.",
    pairing:
      "The Smoked Old Fashioned is its best friend. A small glass of aged tawny port or an espresso works just as well — and it is worth ordering before the kitchen closes, even if you are heading to the Late Room afterwards.",
    allergens: "Contains gluten, egg and dairy. Vegetarian.",
    principle: "Stay for the tart. The night is better with a spoon in your hand.",
    principleNote:
      "Burnt honey, a crackling top and cold crème fraîche make the last plate on the menu impossible to share.",
    cover: "/images/menu/burnt-honey-tart-cover.jpg",
    coverAlt:
      "A close-up of a caramelised custard tart with a glossy, burnt-sugar top, warm light catching the glaze.",
    coverShape: "portrait",
    coverPosition: "50% 50%",
    detail: "/images/menu/burnt-honey-tart-detail.jpg",
    detailAlt:
      "A golden crème brûlée-style custard with a caramelised sugar top, topped with fresh berries and mint.",
    detailCaption: "Crack the top — burnt honey and a little sea salt.",
    accent: "#D6922F",
    metaDescription:
      "Burnt Honey Custard Tart at Alder House — burnt local honey custard, all-butter pastry, crème fraîche and sea salt.",
  },
];

export const menuCategories: Array<"All" | MenuCategory> = [
  "All",
  "Kitchen",
  "Bar",
  "Late",
];

export const featuredMenuItems = menuItems.filter((item) => item.featured);

export function getMenuItem(slug: string): MenuItem | undefined {
  return menuItems.find((item) => item.slug === slug);
}

export function getNextMenuItem(slug: string): MenuItem {
  const current = menuItems.findIndex((item) => item.slug === slug);
  return menuItems[(current + 1) % menuItems.length];
}
