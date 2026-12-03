/* =========================================================
   Dollop Icecreams & Bake House: script.js
   ---------------------------------------------------------
   Single-file "multi-page" site: pages live in index.html
   as <section class="page" data-page="...">, and this file
   shows/hides them based on the URL hash (#/menu, #/cart…).

   1. Config & data        5. Page renderers
   2. Helpers & storage    6. Forms (cart, bulk, contact)
   3. Cart & favourites    7. Quiz & flavour finder
   4. Router               8. Boot
   ========================================================= */

/* ---------- 1. Config ---------- */
const WHATSAPP_NUMBER = "917977897552";
// TODO: paste Dollop's real Zomato listing link here
const ZOMATO_URL = "https://www.zomato.com/";
const DELIVERY_FEE = 40;          // sample
const FREE_DELIVERY_ABOVE = 799;  // sample
const BULK_NOTICE_DAYS = 3;

/* ---------- Products (sample prices) ----------
   cat: icecream | pops | cookies | bakes | combos
   avail: ok | limited | seasonal | soldout
   moods: chocolatey | fruity | nutty | tangy | different
*/
const PRODUCTS = [
  // ---- Ice creams ----
  {
    id: "kala-khatta-sorbet", cat: "icecream", name: "Kala Khatta Sorbet",
    persona: "The Nostalgic One", quote: "Remember the gola outside school?",
    short: "Tangy jamun sorbet with black salt and a little masala kick.",
    story: "Tangy. Nostalgic. Irresistibly cool. This is the kala khatta gola from outside your school gate, grown up and made with real jamun. It's dairy-free, deep purple and dangerously refreshing. Basically, a solution to every problem.",
    ingredients: "Jamun (black plum) pulp, water, cane sugar, kokum, lime juice, black salt, roasted cumin.",
    allergens: [], diet: { eggless: true, nutFree: true, dairyFree: true },
    sizes: [{ label: "Regular tub", note: "250 ml", price: 249 }, { label: "Big tub", note: "500 ml", price: 449 }],
    color: "#B3426B", tags: ["bestseller"], moods: ["tangy", "fruity"], avail: "ok", rating: 4.9, reviews: 38
  },
  {
    id: "maple-walnut", cat: "icecream", name: "Maple Walnut",
    persona: "The Sophisticated One", quote: "Trust me on this one.",
    traits: ["Knows all the best spots", "Always has a recommendation"],
    short: "Creamy maple ice cream loaded with crunchy toasted walnuts.",
    story: "Creamy maple ice cream with crunchy roasted walnuts and a swirl of pure maple bliss. It knows all the best spots and always has a recommendation. Trust it on this one.",
    ingredients: "Milk, cream, cane sugar, pure maple syrup, roasted walnuts, a pinch of sea salt.",
    allergens: ["Milk", "Tree nuts (walnut)"], diet: { eggless: true, nutFree: false, dairyFree: false },
    sizes: [{ label: "Regular tub", note: "250 ml", price: 299 }, { label: "Big tub", note: "500 ml", price: 549 }],
    color: "#D6B58A", tags: ["bestseller"], moods: ["nutty"], avail: "ok", rating: 4.8, reviews: 31
  },
  {
    id: "mango", cat: "icecream", name: "Mango",
    persona: "The Summer Romantic", quote: "Is it mango season yet?",
    short: "Pure Ratnagiri Alphonso mango, churned while the season lasts.",
    story: "Made with pure Ratnagiri Alphonso mango pulp and not much else. It tastes like May afternoons, sticky fingers and holidays at nani's place. It's here only while the good mangoes are.",
    ingredients: "Alphonso mango pulp (Ratnagiri), milk, cream, cane sugar.",
    allergens: ["Milk"], diet: { eggless: true, nutFree: true, dairyFree: false },
    sizes: [{ label: "Regular tub", note: "250 ml", price: 279 }, { label: "Big tub", note: "500 ml", price: 499 }],
    color: "#F6C95A", tags: ["seasonal"], moods: ["fruity"], avail: "seasonal", rating: 4.8, reviews: 22
  },
  {
    id: "mango-lassi", cat: "icecream", name: "Mango Lassi",
    persona: "The Desi Chill Pill", quote: "Thoda thanda ho jaaye?",
    short: "Mango + creamy dahi + a whisper of cardamom. Lassi, but make it scoopable.",
    story: "Your favourite Punjabi dhaba lassi, churned into an ice cream. Alphonso mango, thick creamy curd and a whisper of cardamom. Tangy, sweet and very hard to share.",
    ingredients: "Alphonso mango pulp, curd (dahi), milk, cream, cane sugar, green cardamom.",
    allergens: ["Milk"], diet: { eggless: true, nutFree: true, dairyFree: false },
    sizes: [{ label: "Regular tub", note: "250 ml", price: 279 }, { label: "Big tub", note: "500 ml", price: 499 }],
    color: "#F9D98C", tags: ["new", "seasonal"], moods: ["fruity", "different"], avail: "seasonal", rating: 4.7, reviews: 9
  },
  {
    id: "milk-chocolate-chip", cat: "icecream", name: "Milk Chocolate Chip",
    persona: "The Everyone's Favourite", quote: "I'm happy with whatever.",
    traits: ["Gets along with everyone", "Never starts drama"],
    short: "Creamy milk chocolate ice cream loaded with chocolate chips.",
    story: "Creamy milk chocolate ice cream loaded with chocolate chips. It gets along with everyone, never starts drama and is happy with whatever. The safest choice for a group order (and the most fought over).",
    ingredients: "Milk, cream, cane sugar, milk chocolate, cocoa, chocolate chips (contains soy lecithin).",
    allergens: ["Milk", "Soy"], diet: { eggless: true, nutFree: true, dairyFree: false },
    sizes: [{ label: "Regular tub", note: "250 ml", price: 279 }, { label: "Big tub", note: "500 ml", price: 499 }],
    color: "#8A5A44", tags: ["bestseller"], moods: ["chocolatey"], avail: "ok", rating: 4.9, reviews: 44
  },
  {
    id: "birthday-party", cat: "icecream", name: "Birthday Party",
    persona: "The Main Character", quote: "It's literally my day.",
    short: "Vanilla cake batter ice cream with sprinkles and crumbled sponge.",
    story: "Vanilla cake-batter ice cream with crumbled sponge and a ridiculous amount of sprinkles. It walks into every room like it's its birthday. Spoiler: it usually is.",
    ingredients: "Milk, cream, cane sugar, vanilla, eggless vanilla sponge (wheat flour, butter, sugar), sugar sprinkles (natural colours).",
    allergens: ["Milk", "Gluten (wheat)"], diet: { eggless: true, nutFree: true, dairyFree: false },
    sizes: [{ label: "Regular tub", note: "250 ml", price: 299 }, { label: "Big tub", note: "500 ml", price: 549 }],
    color: "#F3B6C6", tags: ["new"], moods: ["different"], avail: "ok", rating: 4.8, reviews: 15
  },
  {
    id: "cookie-and-cream", cat: "icecream", name: "Cookie & Cream",
    persona: "The Loyal Bestie", quote: "I'll always show up.",
    short: "Sweet cream ice cream packed with crushed chocolate cookies.",
    story: "Sweet cream ice cream packed with chunks of chocolate cookie. Reliable, comforting and always there for your 2 AM emotional emergencies.",
    ingredients: "Milk, cream, cane sugar, chocolate sandwich cookies (wheat flour, cocoa, sugar, vegetable fat), vanilla.",
    allergens: ["Milk", "Gluten (wheat)", "Soy"], diet: { eggless: true, nutFree: true, dairyFree: false },
    sizes: [{ label: "Regular tub", note: "250 ml", price: 289 }, { label: "Big tub", note: "500 ml", price: 529 }],
    color: "#B9B2AA", tags: [], moods: ["chocolatey"], avail: "ok", rating: 4.7, reviews: 19
  },
  {
    id: "popcorn", cat: "icecream", name: "Popcorn",
    persona: "The Movie-Night Planner", quote: "This is what your gf wants btw.",
    short: "Buttery caramel popcorn ice cream with a salty-sweet crunch.",
    story: "Creamy, buttery ice cream infused with real popcorn and topped with caramel popcorn crunch. Salty, sweet and made for movie nights. Small batches only, so grab it while it's here.",
    ingredients: "Milk, cream, cane sugar, popcorn, butter, caramel (sugar, cream), sea salt.",
    allergens: ["Milk"], diet: { eggless: true, nutFree: true, dairyFree: false },
    sizes: [{ label: "Regular tub", note: "250 ml", price: 319 }, { label: "Big tub", note: "500 ml", price: 579 }],
    color: "#E8C79A", tags: ["new"], moods: ["different"], avail: "limited", rating: 4.6, reviews: 12
  },

  // ---- Pops ----
  {
    id: "mango-pops", cat: "pops", name: "Mango Pops",
    persona: "The Sunshine Friend", quote: "I brought snacks.",
    traits: ["Brings the good vibes", "Makes everyone feel welcome", "Somehow everyone ends up talking to them"],
    short: "Made from 100% pure Ratnagiri mangoes. That's it. That's the pop.",
    story: "Made from 100% pure Ratnagiri mangoes, frozen on a stick. The Sunshine Friend brings the good vibes, makes everyone feel welcome, and somehow everyone ends up talking to them. Also, they brought snacks.",
    ingredients: "Ratnagiri Alphonso mango pulp (100% pure), a touch of cane sugar.",
    allergens: [], diet: { eggless: true, nutFree: true, dairyFree: true },
    sizes: [{ label: "Single pop", note: "1 pop", price: 119 }, { label: "Box of 4", note: "4 pops", price: 429 }],
    color: "#F6C95A", tags: ["bestseller", "seasonal"], moods: ["fruity"], avail: "ok", rating: 4.9, reviews: 52
  },
  {
    id: "raspberry-pops", cat: "pops", name: "Raspberry Pops",
    persona: "The Chaotic Extrovert", quote: "Wait, one more picture!",
    traits: ["Takes 47 photos", "Makes 12 new friends", "Turns every moment into a memory"],
    short: "100% pure, real-fruit raspberry pop. Loud, tangy, unforgettable.",
    story: "Real raspberries, 100% pure, frozen into a pop that is loud, tangy and impossible to ignore. Takes 47 photos, makes 12 new friends and turns every moment into a memory. Wait, one more picture!",
    ingredients: "Raspberry pulp (real fruit), water, cane sugar, lime juice.",
    allergens: [], diet: { eggless: true, nutFree: true, dairyFree: true },
    sizes: [{ label: "Single pop", note: "1 pop", price: 129 }, { label: "Box of 4", note: "4 pops", price: 469 }],
    color: "#D94A63", tags: ["bestseller"], moods: ["fruity", "tangy"], avail: "ok", rating: 4.8, reviews: 47
  },

  // ---- Cookies ----
  {
    id: "chocolate-chip-cookies", cat: "cookies", name: "Chocolate Chip Cookies",
    persona: "The Comfort Hug", quote: "Just one more. Okay two.",
    short: "Chewy-centre, crisp-edge cookies with generous dark chocolate chips.",
    story: "Brown butter, a chewy middle, crisp edges and more chocolate chips than strictly necessary. Baked fresh for your order and gone faster than you'd like to admit.",
    ingredients: "Wheat flour, brown butter, brown sugar, dark chocolate chips, vanilla, baking soda, sea salt. Eggless.",
    allergens: ["Gluten (wheat)", "Milk", "Soy"], diet: { eggless: true, nutFree: true, dairyFree: false },
    sizes: [{ label: "Box of 4", note: "4 cookies", price: 199 }, { label: "Box of 8", note: "8 cookies", price: 379 }],
    color: "#C08A5B", tags: ["bestseller"], moods: ["chocolatey"], avail: "ok", rating: 4.8, reviews: 29
  },
  {
    id: "biscotti", cat: "cookies", name: "Almond Biscotti",
    persona: "The Chai Companion", quote: "Dunk me. Respectfully.",
    short: "Twice-baked almond biscotti made for dunking in chai.",
    story: "Twice-baked, crunchy and studded with almonds. It's made for your 5 PM chai and for anyone who believes in dunking as a lifestyle.",
    ingredients: "Wheat flour, almonds, cane sugar, butter, milk, vanilla, baking powder.",
    allergens: ["Gluten (wheat)", "Tree nuts (almond)", "Milk"], diet: { eggless: true, nutFree: false, dairyFree: false },
    sizes: [{ label: "Pack", note: "200 g", price: 249 }],
    color: "#D9B98F", tags: [], moods: ["nutty"], avail: "soldout", rating: 4.7, reviews: 11
  },

  // ---- Cakes & Bakes ----
  {
    id: "mawa-tea-cake", cat: "bakes", name: "Mawa Tea Cake",
    persona: "The Irani Café Regular", quote: "One cutting and a slice, please.",
    short: "Rich, crumbly mawa loaf with cardamom, a tribute to Irani café tea cakes.",
    story: "Our take on the classic Irani café mawa cake: rich khoya, cardamom and a golden crust. It's soft, crumbly and best with chai. It disappears in about six minutes.",
    ingredients: "Wheat flour, mawa (khoya), butter, cane sugar, milk, green cardamom, baking powder. Eggless.",
    allergens: ["Gluten (wheat)", "Milk"], diet: { eggless: true, nutFree: true, dairyFree: false },
    sizes: [{ label: "Loaf", note: "350 g", price: 349 }],
    color: "#C9934F", tags: ["new"], moods: ["different"], avail: "ok", rating: 4.8, reviews: 14
  },
  {
    id: "kalakand", cat: "bakes", name: "Biscoff Kalakand",
    persona: "The Festive Fusion", quote: "Desi at heart, global on Insta.",
    short: "Soft milky kalakand meets crunchy spiced Biscoff. Festive favourite.",
    story: "Classic soft, grainy kalakand topped with spiced Biscoff crumble. It's a festive fusion you can gift to your nani and your Insta-obsessed cousin.",
    ingredients: "Milk, paneer, cane sugar, Biscoff biscuits (wheat flour, sugar, vegetable oil, spices), cardamom.",
    allergens: ["Milk", "Gluten (wheat)", "Soy"], diet: { eggless: true, nutFree: true, dairyFree: false },
    sizes: [{ label: "Box of 6", note: "6 pieces", price: 299 }],
    color: "#B98757", tags: ["seasonal"], moods: ["different"], avail: "seasonal", rating: 4.7, reviews: 10
  },
  {
    id: "dark-chocolate-bark", cat: "bakes", name: "Dark Chocolate Cashew Coconut Bark",
    persona: "The Low-Key Fancy One", quote: "Snap, crunch, no regrets.",
    short: "Dark chocolate bark with roasted cashews and toasted coconut.",
    story: "Dark chocolate poured thick and loaded with roasted cashews and toasted coconut. It snaps, it crunches and it feels fancy without trying too hard.",
    ingredients: "Dark chocolate (cocoa mass, sugar, cocoa butter, soy lecithin), roasted cashews, toasted coconut, sea salt.",
    allergens: ["Tree nuts (cashew)", "Soy", "May contain milk"], diet: { eggless: true, nutFree: false, dairyFree: false },
    sizes: [{ label: "Pack", note: "150 g", price: 279 }],
    color: "#4A2C24", tags: ["new"], moods: ["chocolatey", "nutty"], avail: "ok", rating: 4.8, reviews: 8
  },
  {
    id: "dessert-box", cat: "bakes", name: "Dollop Dessert Box",
    persona: "The Thoughtful Gift", quote: "Send this to someone who owes you a treat.",
    short: "Mawa tea cake, choc chip cookies, cashew bark and kalakand in one pretty box.",
    story: "Our bestselling bakes in one pretty pink box: mawa tea cake, chocolate chip cookies, dark chocolate cashew coconut bark and Biscoff kalakand. Perfect for Rakhi, Diwali, birthdays or 'just because'.",
    ingredients: "See individual bakes: mawa tea cake, chocolate chip cookies, dark chocolate bark, Biscoff kalakand. All eggless.",
    allergens: ["Gluten (wheat)", "Milk", "Tree nuts (cashew)", "Soy"], diet: { eggless: true, nutFree: false, dairyFree: false },
    sizes: [{ label: "Gift box", note: "serves 3–4", price: 899 }],
    color: "#F2B8B0", tags: ["seasonal", "bestseller"], moods: ["chocolatey", "different"], avail: "ok", rating: 4.9, reviews: 21
  },

  // ---- Combos ----
  {
    id: "combo-house-favourites", cat: "combos", ctype: "weekend", name: "The House Favourites Trio",
    persona: "Can't pick? Don't.", short: "Our three most-reordered tubs in one go.",
    contents: [["Milk Chocolate Chip", "250 ml"], ["Kala Khatta Sorbet", "250 ml"], ["Maple Walnut", "250 ml"]],
    sizes: [{ label: "Trio", note: "3 × 250 ml", price: 749 }], mrp: 827,
    story: "Three tubs that cover every mood: chocolatey, tangy and nutty. It's our most-reordered combo for a reason.",
    ingredients: "See individual flavours.", allergens: ["Milk", "Tree nuts (walnut)", "Soy"],
    diet: { eggless: true, nutFree: false, dairyFree: false },
    color: "#D4BFAB", tags: ["bestseller"], moods: [], avail: "ok", rating: 4.9, reviews: 17
  },
  {
    id: "combo-pop-party", cat: "combos", ctype: "party", name: "Pop Duo Party Pack",
    persona: "Sunshine Friend × Chaotic Extrovert", short: "4 Mango Pops + 4 Raspberry Pops. Instant party.",
    contents: [["Mango Pops", "× 4"], ["Raspberry Pops", "× 4"]],
    sizes: [{ label: "Pack of 8", note: "8 pops", price: 829 }], mrp: 898,
    story: "The best duo on our menu, together in one box. Great for small house parties, kids' birthdays and group study sessions that are definitely not just snack breaks.",
    ingredients: "See Mango Pops and Raspberry Pops.", allergens: [],
    diet: { eggless: true, nutFree: true, dairyFree: true },
    color: "#F6C95A", tags: [], moods: [], avail: "ok", rating: 4.8, reviews: 12
  },
  {
    id: "combo-date-night", cat: "combos", ctype: "weekend", name: "Scoop & Cookie Date Night",
    persona: "for two (or one, we don't judge)", short: "2 tubs of your choice + a box of 4 cookies.",
    contents: [["Any 2 regular tubs", "2 × 250 ml"], ["Chocolate Chip Cookies", "Box of 4"]],
    sizes: [{ label: "Date night box", note: "2 tubs + 4 cookies", price: 699 }], mrp: 777,
    story: "Pick any two regular tubs (just mention them in your order notes) plus a box of our chocolate chip cookies. Ice cream sandwiches are strongly encouraged.",
    ingredients: "Depends on the tubs you pick.", allergens: ["Milk", "Gluten (wheat)", "Soy"],
    diet: { eggless: true, nutFree: true, dairyFree: false },
    color: "#C08A5B", tags: ["new"], moods: [], avail: "ok", rating: 4.7, reviews: 6
  },
  {
    id: "combo-celebration", cat: "combos", ctype: "gifting", name: "The Big Celebration Box",
    persona: "for the main-character moments", short: "Dessert Box + 2 big tubs. Birthdays, sorted.",
    contents: [["Dollop Dessert Box", "1 box"], ["Birthday Party", "500 ml"], ["Milk Chocolate Chip", "500 ml"]],
    sizes: [{ label: "Celebration box", note: "serves 8–10", price: 1699 }], mrp: 1947,
    story: "Our full dessert box plus two big tubs. It's built for birthdays, anniversaries and promotions, and serves 8 to 10 people.",
    ingredients: "See individual items.", allergens: ["Milk", "Gluten (wheat)", "Tree nuts (cashew)", "Soy"],
    diet: { eggless: true, nutFree: false, dairyFree: false },
    color: "#F3B6C6", tags: ["seasonal"], moods: [], avail: "ok", rating: 4.9, reviews: 9
  }
];

const CAT_LABEL = { icecream: "Ice Cream", pops: "Ice Cream Pop", cookies: "Cookies", bakes: "Cakes & Bakes", combos: "Combo" };
const AVAIL = {
  ok: { cls: "avail-ok", text: "Available" },
  limited: { cls: "avail-limited", text: "Limited batch" },
  seasonal: { cls: "avail-seasonal", text: "Seasonal" },
  soldout: { cls: "avail-soldout", text: "Sold out this batch" }
};

// Sample reviews (clearly labelled as samples in the UI).
// productId links each sample to its product page (added in the 2026 refresh).
const REVIEWS = [
  { name: "Riya", area: "Mira Road", stars: 5, item: "Kala Khatta Sorbet", productId: "kala-khatta-sorbet", text: "Tastes exactly like the kala khatta gola from school, but fancy. Ordered twice in one week and I regret nothing." },
  { name: "Aditya", area: "Bhayandar", stars: 5, item: "Pop party pack", productId: "combo-pop-party", text: "Ordered 40 pops for our office party. Filled the form, got a quote on WhatsApp the same evening, delivered on time and perfectly frozen." },
  { name: "Sneha", area: "Hatkesh", stars: 5, item: "Maple Walnut", productId: "maple-walnut", text: "You can actually SEE the walnuts. My dad asked for the brand name. Highest honour in our house." },
  { name: "Farhan", area: "Mira Road East", stars: 5, item: "Dessert Box", productId: "dessert-box", text: "Gifted the dessert box for Rakhi. The mawa cake disappeared in about six minutes. The box is so cute too." },
  { name: "Kavya", area: "Kandivali", stars: 4, item: "Mango Pops", productId: "mango-pops", text: "Wish I could get it same day, but honestly the 24-hour wait is worth it. Mango pop = pure mango, no weird aftertaste." },
  { name: "Ishaan", area: "Dahisar", stars: 5, item: "Birthday Party", productId: "birthday-party", text: "Birthday Party ice cream is instant serotonin. The sprinkles are not just for show." }
];

const INSTA = [
  { caption: "Basic human needs: 1. Air 2. Water 3. ____", img: "insta-1.png", color: "#8A5A44" },
  { caption: "girl grip 💅", img: "insta-2.png", color: "#D94A63" },
  { caption: "POV: all the Dollop flavours got invited to a party", img: "insta-3.png", color: "#CDEBD3" },
  { caption: "me cutting sugar", img: "insta-4.png", color: "#F6C95A" },
  { caption: "The only way to shut me up", img: "insta-5.png", color: "#5D3B2F" },
  { caption: "Send this to someone who owes you a treat", img: "insta-6.png", color: "#F2B8B0" }
];

/* Hide broken images so the colour-block placeholder shows through.
   Registered immediately so it also catches images that fail before the page finishes loading. */
document.addEventListener("error", e => {
  if (e.target.tagName !== "IMG") return;
  e.target.classList.add("img-missing");
  hideMissingThumb(e.target);
}, true);

// Extra product photos (-2, -3) are optional: drop the thumbnail if the file isn't there
function hideMissingThumb(img) {
  const thumb = img.closest(".pd-thumb");
  if (!thumb || thumb.dataset.first) return;
  thumb.hidden = true;
  const row = thumb.parentElement;
  if (row.querySelectorAll(".pd-thumb:not([hidden])").length < 2) row.hidden = true;
}

/* ---------- 2. Helpers & storage ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const money = n => "₹" + Number(n).toLocaleString("en-IN");
const getP = id => PRODUCTS.find(p => p.id === id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const imgPath = p => `images/${p.id}.png`;

const store = {
  get(key, fallback) {
    try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
    catch { return fallback; }
  },
  set(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch { /* storage unavailable: keep in memory */ } }
};

const state = {
  cart: store.get("dollop_cart", []),        // [{ id, size, qty }]
  favs: store.get("dollop_favs", []),        // [id]
  lastOrder: store.get("dollop_last", null), // { items, date }
  menu: { cat: "all", q: "", diet: new Set() },
  icMood: "all",
  comboType: "all"
};

// Dates: everything is a 24h pre-order
function addDays(n) { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + n); return d; }
function isoDate(d) { const off = d.getTimezoneOffset(); return new Date(d - off * 60000).toISOString().slice(0, 10); }
function niceDate(d, long = false) {
  return d.toLocaleDateString("en-IN", long ? { weekday: "long", day: "numeric", month: "long" } : { weekday: "short", day: "numeric", month: "short" });
}

// Colour-block placeholder; the real photo covers it once it exists in /images
function ph(src, alt, color, label, cls = "") {
  return `<div class="ph ${cls}" style="--ph:${color}"><span class="ph-label">${esc(label)}</span><img src="${src}" alt="${esc(alt)}" loading="lazy"></div>`;
}

const heartSVG = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.4-9.2-8.6C1.2 8.2 3 4.8 6.4 4.5c2-.2 3.6.9 4.6 2.4 1-1.5 2.6-2.6 4.6-2.4 3.4.3 5.2 3.7 3.6 6.9C19 15.6 12 20 12 20z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/></svg>`;

function toast(msg, withLink = true) {
  const t = $("#toast");
  t.innerHTML = `<span>${msg}</span>${withLink ? '<a href="#/cart">View order →</a>' : ""}`;
  t.classList.add("show");
  clearTimeout(toast._t);
  toast._t = setTimeout(() => t.classList.remove("show"), 2800);
}

function confetti(x, y, n = 14) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const colors = ["#865078", "#E8C5CF", "#D4B6D9", "#3D2352", "#E3ADBA", "#B69ACB"];
  for (let i = 0; i < n; i++) {
    const b = document.createElement("span");
    b.className = "confetti-bit";
    b.style.left = x + "px"; b.style.top = y + "px";
    b.style.background = colors[i % colors.length];
    b.style.setProperty("--dx", (Math.random() * 160 - 80) + "px");
    b.style.setProperty("--dy", (Math.random() * -140 - 20) + "px");
    b.style.setProperty("--rot", (Math.random() * 540) + "deg");
    if (i % 3 === 0) b.style.borderRadius = "50%";
    document.body.appendChild(b);
    setTimeout(() => b.remove(), 950);
  }
}

function waLink(text) { return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`; }
function openWhatsApp(text) { window.open(waLink(text), "_blank", "noopener"); }

/* ---------- 3. Cart & favourites ---------- */
const cartKey = (id, size) => `${id}|${size}`;
const lineTotal = item => getP(item.id).sizes[item.size].price * item.qty;
const cartCount = () => state.cart.reduce((s, i) => s + i.qty, 0);
const cartSubtotal = () => state.cart.reduce((s, i) => s + lineTotal(i), 0);
const deliveryFee = sub => (sub === 0 || sub >= FREE_DELIVERY_ABOVE) ? 0 : DELIVERY_FEE;

function saveCart() { store.set("dollop_cart", state.cart); updateCartUI(); }

function addToCart(id, size = 0, qty = 1, origin) {
  const p = getP(id);
  if (!p || p.avail === "soldout") return;
  const existing = state.cart.find(i => cartKey(i.id, i.size) === cartKey(id, size));
  if (existing) existing.qty = Math.min(existing.qty + qty, 50);
  else state.cart.push({ id, size, qty });
  saveCart();
  const badge = $("#cartCount");
  badge.classList.remove("bump"); void badge.offsetWidth; badge.classList.add("bump");
  toast(`<strong>${esc(p.name)}</strong> added ✦`);
  if (origin) {
    const r = origin.getBoundingClientRect();
    confetti(r.left + r.width / 2, r.top + r.height / 2);
    const old = origin.textContent;
    origin.classList.add("added"); origin.textContent = "Added ✓";
    setTimeout(() => { origin.classList.remove("added"); origin.textContent = old; }, 1200);
  }
}

function setQty(key, qty) {
  const item = state.cart.find(i => cartKey(i.id, i.size) === key);
  if (!item) return;
  if (qty <= 0) state.cart = state.cart.filter(i => i !== item);
  else item.qty = Math.min(qty, 50);
  saveCart();
  if (currentRoute().page === "cart") renderCart();
}

function updateCartUI() {
  const count = cartCount(), sub = cartSubtotal();
  const badge = $("#cartCount");
  badge.textContent = count;
  badge.dataset.zero = count === 0;
  $("#cartBtn").setAttribute("aria-label", `Your order, ${count} item${count === 1 ? "" : "s"}`);
  updateFavUI();
  const sticky = $("#stickyCart");
  const onCart = ["cart", "checkout", "order"].includes(currentRoute().page);
  sticky.hidden = count === 0 || onCart;
  document.body.classList.toggle("has-sticky", !sticky.hidden);
  $("#stickyCount").textContent = `${count} item${count === 1 ? "" : "s"}`;
  $("#stickyTotal").textContent = money(sub);
}

function toggleFav(id, btn) {
  const on = !state.favs.includes(id);
  state.favs = on ? [...state.favs, id] : state.favs.filter(f => f !== id);
  store.set("dollop_favs", state.favs);
  $$(`[data-fav="${id}"]`).forEach(b => {
    b.setAttribute("aria-pressed", on);
    b.setAttribute("aria-label", `${on ? "Remove" : "Save"} ${getP(id).name} ${on ? "from" : "to"} favourites`);
  });
  if (btn) { btn.classList.remove("pop"); void btn.offsetWidth; btn.classList.add("pop"); }
  toast(on ? "Saved to favourites ♥" : "Removed from favourites", false);
  if (state.menu.cat === "favs" && currentRoute().page === "menu") renderMenu();
  if (currentRoute().page === "favourites") renderFavourites();
  updateFavUI();
  renderReorder();
}

/* ---------- Product card ---------- */
function badgesHTML(p) {
  const b = [];
  if (p.tags.includes("new")) b.push('<span class="badge badge-new">New</span>');
  if (p.tags.includes("bestseller")) b.push('<span class="badge badge-best">Best seller</span>');
  if (p.tags.includes("seasonal")) b.push('<span class="badge badge-season">Seasonal</span>');
  if (p.mrp) b.push(`<span class="badge badge-save">Save ${money(p.mrp - p.sizes[0].price)}</span>`);
  return b.slice(0, 2).join("");
}

function cardHTML(p) {
  const s = p.sizes[0];
  const fav = state.favs.includes(p.id);
  const a = AVAIL[p.avail];
  const button = p.avail === "soldout"
    ? `<a class="add-btn ask" href="${waLink(`Hi Dollop! When is ${p.name} back in stock?`)}" target="_blank" rel="noopener" style="display:inline-flex;align-items:center;justify-content:center;text-decoration:none">Ask when it's back</a>`
    : `<button class="add-btn" data-add="${p.id}" aria-label="Add ${esc(p.name)} (${esc(s.note)}) to order">Add +</button>`;
  return `
  <article class="card">
    <div class="card-badges">${badgesHTML(p)}</div>
    <button class="fav-btn" data-fav="${p.id}" aria-pressed="${fav}" aria-label="${fav ? "Remove" : "Save"} ${esc(p.name)} ${fav ? "from" : "to"} favourites">${heartSVG}</button>
    <a href="#/product/${p.id}" class="card-media" tabindex="-1" aria-hidden="true">${ph(imgPath(p), p.name, p.color, p.id + ".png")}</a>
    <div class="card-body">
      ${p.persona ? `<p class="card-persona">${esc(p.persona)}</p>` : ""}
      <h3 class="card-title"><a href="#/product/${p.id}">${esc(p.name)}</a></h3>
      <p class="card-desc">${esc(p.short)}</p>
      <div class="card-meta">
        <span class="avail ${a.cls}">${a.text}</span>
        ${ratingHTML(p)}
      </div>
      <div class="card-foot">
        <p class="price">${money(s.price)}${p.mrp ? `<s>${money(p.mrp)}</s>` : ""}<small>${esc(s.label)} · ${esc(s.note)}</small></p>
        ${button}
      </div>
    </div>
  </article>`;
}

function renderGrid(el, list) { el.innerHTML = list.map(cardHTML).join(""); }

/* ---------- 4. Router ---------- */
const PAGES = ["home", "menu", "ice-creams", "product", "explore", "combos", "party", "story", "contact", "cart",
  "journal", "events", "favourites", "reviews", "checkout", "order", "faq", "not-found"];
const NAV_OF = { menu: "menu", "ice-creams": "menu", product: "menu", combos: "menu", cart: "", explore: "explore", party: "party", story: "story", contact: "contact",
  journal: "journal", events: "events", faq: "contact" };

function currentRoute() {
  const parts = location.hash.replace(/^#\/?/, "").split("/").filter(Boolean).map(decodeURIComponent);
  // Empty hash = home; an unknown first segment = the 404 page (previously fell back to home silently)
  const page = !parts.length ? "home" : PAGES.includes(parts[0]) ? parts[0] : "not-found";
  return { page, param: parts[1] };
}

let pendingScroll = null;

function router() {
  const { page, param } = currentRoute();
  // Journal and events each have a list view and a detail view (#/journal/<slug>, #/events/<slug>)
  const view = page === "journal" && param ? "article" : page === "events" && param ? "event" : page;
  $$(".page").forEach(s => s.classList.toggle("is-active", s.dataset.page === view));
  $$(".main-nav a[data-nav]").forEach(a => a.classList.toggle("is-active", a.dataset.nav === NAV_OF[page]));
  closeNav();
  closePayModal(true);

  let title = $(`.page[data-page="${view}"]`).dataset.title;
  switch (page) {
    case "journal": {
      if (param) { const a = getArticle(param); renderArticle(a); if (a) title = a.title; }
      else renderJournal();
      break;
    }
    case "events": {
      if (param) { const ev = getEvent(param); renderEvent(ev); if (ev) title = ev.title; }
      else renderEvents();
      break;
    }
    case "favourites": renderFavourites(); break;
    case "reviews": renderAllReviews(); break;
    case "checkout": renderCheckout(); break;
    case "order": renderOrder(param); break;
    case "home": renderHome(); break;
    case "menu":
      state.menu.cat = ["icecream", "pops", "cookies", "bakes", "combos", "favs"].includes(param) ? param : "all";
      renderMenu(); break;
    case "ice-creams": renderIceCreams(); break;
    case "product": {
      const p = getP(param);
      renderProduct(p);
      if (p) title = p.name;
      break;
    }
    case "explore": renderExplore(); break;
    case "combos": renderCombos(); break;
    case "party": renderPartyEstimate(); break;
    case "cart": renderCart(); break;
  }
  document.title = `${title} · Dollop Icecreams & Bake House`;
  updateCartUI();

  if (pendingScroll) {
    const id = pendingScroll; pendingScroll = null;
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }));
  } else {
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  observeReveals();
}

/* Mobile nav */
function closeNav() {
  $("#mainNav").classList.remove("open");
  $("#navToggle").setAttribute("aria-expanded", "false");
  $("#navToggle").setAttribute("aria-label", "Open menu");
  document.body.classList.remove("nav-open");
}

/* ---------- 5. Page renderers ---------- */
function setEarliestDates() {
  const t = addDays(1);
  $$(".js-earliest").forEach(e => e.textContent = niceDate(t));
  $$(".js-earliest-long").forEach(e => e.textContent = niceDate(t, true));
  $$(".js-zomato").forEach(a => a.href = ZOMATO_URL);
  $("#year").textContent = new Date().getFullYear();
}

/* Home */
function renderHome() {
  renderGrid($("#homeBestsellers"), ["mango-pops", "raspberry-pops", "kala-khatta-sorbet", "milk-chocolate-chip"].map(getP));
  const personas = ["mango-pops", "raspberry-pops", "maple-walnut", "milk-chocolate-chip"].map(getP);
  const bg = ["#F7E3E8", "#EFE1F2", "#FFF0E3", "#F2DCE3"];
  const match = store.get("dollop_quiz", null);
  $("#homePersonas").innerHTML = personas.map((p, i) => `
    <a class="persona-card" href="#/product/${p.id}" style="background:${bg[i]}">
      ${match && match.id === p.id ? '<span class="sticker sticker-rasp persona-you">your match ♥</span>' : ""}
      ${ph(imgPath(p), p.name, p.color, p.id + ".png")}
      <span class="persona-sub">${esc(p.name)}</span>
      <h3 class="persona-title">${esc(p.persona)}</h3>
      <ul class="persona-traits">${(p.traits || []).slice(0, 2).map(t => `<li>${esc(t)}</li>`).join("")}</ul>
      <span class="persona-quote">"${esc(p.quote)}"</span>
    </a>`).join("");
  $("#homeReviews").innerHTML = REVIEWS.map(reviewHTML).join("");
  $("#instaGrid").innerHTML = INSTA.map(t => `
    <a class="insta-tile" href="https://www.instagram.com/dollopofficial_/" target="_blank" rel="noopener" aria-label="Instagram post: ${esc(t.caption)}">
      ${ph("images/" + t.img, t.caption, t.color, t.img)}
      <span class="insta-caption">${esc(t.caption)}</span>
    </a>`).join("");
  renderReorder();
  renderHomeExtras();
}

function reviewHTML(r) {
  return `<figure class="review">
    <div class="review-stars" aria-label="${r.stars} out of 5 stars">${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</div>
    <blockquote class="review-text" style="margin:.5rem 0 .8rem">"${esc(r.text)}"</blockquote>
    <figcaption class="review-who">${esc(r.name)} <span>· ${esc(r.area)}</span><div class="review-tag muted">Ordered: ${esc(r.item)}</div></figcaption>
  </figure>`;
}

/* Favourites + quick reorder strip (home) */
function renderReorder() {
  const strip = $("#reorderStrip");
  if (!strip) return;
  const favs = state.favs.map(getP).filter(Boolean);
  const last = state.lastOrder;
  strip.hidden = !favs.length && !last;
  if (strip.hidden) return;

  const lastBtn = $("#reorderLastBtn");
  if (last && last.items.length) {
    lastBtn.hidden = false;
    const n = last.items.reduce((s, i) => s + i.qty, 0);
    $("#reorderLastText").textContent = `Last order (${niceDate(new Date(last.date))}): ` +
      last.items.map(i => `${getP(i.id)?.name} × ${i.qty}`).join(", ") + ` · ${n} item${n === 1 ? "" : "s"}`;
  } else { lastBtn.hidden = true; $("#reorderLastText").textContent = "Your saved favourites, one tap away."; }

  $("#reorderFavs").innerHTML = favs.map(p => `
    <div class="mini-card">
      ${ph(imgPath(p), p.name, p.color, "")}
      <div><a href="#/product/${p.id}">${esc(p.name)}</a><span class="mini-price">${money(p.sizes[0].price)} · ${esc(p.sizes[0].note)}</span></div>
      ${p.avail === "soldout" ? "" : `<button class="add-btn" data-add="${p.id}" aria-label="Add ${esc(p.name)} to order">+</button>`}
    </div>`).join("") || `<p class="small muted">Tap the ♥ on any treat to save it here.</p>`;
}

/* Menu */
function renderMenu() {
  const { cat, q, diet } = state.menu;
  $$("#menuTabs .tab").forEach(t => {
    const on = t.dataset.cat === cat;
    t.classList.toggle("is-active", on); t.setAttribute("aria-selected", on);
  });
  let list = PRODUCTS.filter(p => {
    if (cat === "favs") return state.favs.includes(p.id);
    return cat === "all" || p.cat === cat;
  });
  if (q) {
    const s = q.toLowerCase();
    list = list.filter(p => [p.name, p.persona, p.short, p.ingredients, CAT_LABEL[p.cat]].join(" ").toLowerCase().includes(s));
  }
  diet.forEach(d => { list = list.filter(p => p.diet && p.diet[d]); });

  renderGrid($("#menuGrid"), list);
  const empty = list.length === 0;
  $("#menuEmpty").hidden = !empty;
  $("#menuEmptyText").textContent = cat === "favs" && !state.favs.length && !q && !diet.size
    ? "No favourites yet. Tap the ♥ on any treat to save it for quick reordering."
    : "No treats match that. Try another search or clear the filters.";
  $("#menuCount").textContent = `${list.length} treat${list.length === 1 ? "" : "s"}`;
}

/* Ice creams category */
function renderIceCreams() {
  $$("#icFilters .chip").forEach(c => c.setAttribute("aria-pressed", c.dataset.mood === state.icMood));
  const list = PRODUCTS.filter(p => p.cat === "icecream" && (state.icMood === "all" || p.moods.includes(state.icMood)));
  renderGrid($("#icGrid"), list);
}

/* Product detail */
function renderProduct(p) {
  const view = $("#productView");
  if (!p) {
    view.innerHTML = `<div class="empty-state"><p class="hand big">this scoop melted 🫠</p><p>We couldn't find that product.</p><a class="btn btn-plum" href="#/menu">Back to the menu</a></div>`;
    return;
  }
  const a = AVAIL[p.avail];
  const fav = state.favs.includes(p.id);
  const catLink = p.cat === "icecream" ? "#/ice-creams" : p.cat === "combos" ? "#/combos" : `#/menu/${p.cat}`;
  const allergens = p.allergens.length
    ? p.allergens.map(x => `<span class="allergen warn">Contains: ${esc(x)}</span>`).join("")
    : `<span class="allergen ok">No major allergens</span>`;
  const dietTags = [
    p.diet.eggless && '<span class="allergen ok">Eggless</span>',
    p.diet.nutFree && '<span class="allergen ok">Nut-free</span>',
    p.diet.dairyFree && '<span class="allergen ok">Dairy-free</span>',
    '<span class="allergen ok">100% veg</span>'
  ].filter(Boolean).join("");
  const thumbs = [imgPath(p), `images/${p.id}-2.png`, `images/${p.id}-3.png`];
  pushRecent(p.id);
  // Related: same category or shared mood, best-rated first
  const related = PRODUCTS.filter(x => x.id !== p.id && x.avail !== "soldout" &&
    (x.cat === p.cat || x.moods.some(m => p.moods.includes(m))))
    .sort((a, b) => (b.moods.filter(m => p.moods.includes(m)).length - a.moods.filter(m => p.moods.includes(m)).length) || b.rating - a.rating)
    .slice(0, 4);
  const recent = state.recent.filter(id => id !== p.id).map(getP).filter(Boolean).slice(0, 6);

  view.innerHTML = `
    <nav class="crumbs" aria-label="Breadcrumb" style="margin-top:1.5rem">
      <a href="#/home">Home</a><span>/</span><a href="#/menu">Menu</a><span>/</span>
      <a href="${catLink}">${CAT_LABEL[p.cat]}</a><span>/</span><span aria-current="page">${esc(p.name)}</span>
    </nav>
    <div class="pd">
      <div class="pd-gallery">
        <div class="pd-main ph" id="pdMain" style="--ph:${p.color}">
          <span class="ph-label">${p.id}.png</span>
          <img src="${thumbs[0]}" alt="${esc(p.name)}">
          <div class="card-badges">${badgesHTML(p)}</div>
        </div>
        <div class="pd-thumbs" role="group" aria-label="Product photos">
          ${thumbs.map((src, i) => `<button class="pd-thumb ph ${i === 0 ? "is-active" : ""}" ${i === 0 ? 'data-first="1"' : ""} style="--ph:${p.color}" data-thumb="${src}" aria-label="Photo ${i + 1}">
            <span class="ph-label">${src.replace("images/", "")}</span><img src="${src}" alt="" loading="lazy"></button>`).join("")}
        </div>
      </div>

      <div class="pd-info">
        ${p.persona ? `<p class="pd-persona">${esc(p.persona)}</p>` : ""}
        <h1 class="h1">${esc(p.name)}</h1>
        ${p.quote ? `<p class="pd-tagline">"${esc(p.quote)}"</p>` : ""}
        <div class="pd-row">
          ${ratingHTML(p, true)}
          <button type="button" class="btn-text" data-scroll-to="reviews" style="min-height:36px">Read reviews</button>
          <span class="avail ${a.cls}">${a.text}</span>
        </div>
        <p>${esc(p.story)}</p>

        ${p.contents ? `<ul class="combo-contents">${p.contents.map(c => `<li><span>${esc(c[0])}</span><span>${esc(c[1])}</span></li>`).join("")}</ul>` : ""}

        <fieldset class="size-options" style="border:0;padding:0" ${p.sizes.length === 1 ? "hidden" : ""}>
          <legend class="sr-only">Choose a size</legend>
          ${p.sizes.map((s, i) => `<label class="size-opt"><input type="radio" name="pdSize" value="${i}" ${i === 0 ? "checked" : ""}>
            <span><strong>${esc(s.label)} · ${money(s.price)}</strong>${esc(s.note)}</span></label>`).join("")}
        </fieldset>

        <div class="pd-row">
          <p class="pd-price" id="pdPrice">${money(p.sizes[0].price)} <small>${esc(p.sizes[0].note)}${p.mrp ? ` · <s>${money(p.mrp)}</s>` : ""} · sample price</small></p>
        </div>

        ${p.avail === "soldout" ? `
          <div class="buy-row">
            <a class="btn btn-rasp btn-lg" href="${waLink(`Hi Dollop! When is ${p.name} back in stock?`)}" target="_blank" rel="noopener">Ask on WhatsApp when it's back</a>
          </div>` : `
          <div class="buy-row">
            <div class="stepper" aria-label="Quantity">
              <button type="button" id="pdMinus" aria-label="Decrease quantity">−</button>
              <output id="pdQty" aria-live="polite">1</output>
              <button type="button" id="pdPlus" aria-label="Increase quantity">+</button>
            </div>
            <button class="btn btn-plum btn-lg" id="pdAdd">Add to order · <span id="pdAddTotal">${money(p.sizes[0].price)}</span></button>
            <button class="fav-btn" style="position:static;width:52px;height:52px" data-fav="${p.id}" aria-pressed="${fav}" aria-label="${fav ? "Remove" : "Save"} ${esc(p.name)} ${fav ? "from" : "to"} favourites">${heartSVG}</button>
          </div>
          <p class="pd-delivery">🛵 Order today → delivered from <strong>${niceDate(addDays(1))}</strong>. <a href="#/contact">Delivery areas</a></p>`}

        <div class="pd-note">
          <span class="sticker sticker-mango">✦</span>
          <p><strong>No artificial flavouring. No preservatives.</strong> Made fresh for your order, which is why we need 24 hours.</p>
        </div>

        <div class="accordion">
          <details open>
            <summary>Ingredients &amp; allergens</summary>
            <div><p>${esc(p.ingredients)}</p>
              <div class="allergen-list">${allergens}</div>
              <div class="allergen-list">${dietTags}</div>
              <p class="small muted" style="margin-top:.6rem">Made in a kitchen that also handles milk, nuts, gluten and soy.</p>
            </div>
          </details>
          <details>
            <summary>Storage &amp; shelf life</summary>
            <div><p>${p.cat === "icecream" || p.cat === "pops" ? "Keep frozen at −18°C. Best within 7 days. Let it sit for 3–4 minutes before scooping." : p.cat === "combos" ? "Freeze the tubs as soon as they arrive. Bakes stay at room temperature, airtight, for up to 3 days." : "Store airtight at room temperature. Best within 3–4 days (it won't last that long)."}</p></div>
          </details>
          <details>
            <summary>Delivery &amp; pre-order</summary>
            <div><p>All orders need 24 hours. We deliver around Mira Road and Bhayandar in insulated packaging. Pay by UPI once we confirm on WhatsApp. Ordering for 10+ people? Use <a href="#/party">Party &amp; Bulk</a>.</p></div>
          </details>
        </div>
      </div>
    </div>

    ${productReviewsHTML(p)}

    <section class="section-tight" aria-labelledby="pdAlsoH" style="padding-bottom:${recent.length ? "1rem" : "4rem"}">
      <div class="section-head split"><h2 class="h2" id="pdAlsoH">You might also like</h2><a class="link-arrow" href="#/menu">Full menu →</a></div>
      <div class="grid grid-4">${related.map(cardHTML).join("")}</div>
    </section>
    ${recent.length ? `<section class="section-tight recent-strip" aria-labelledby="pdRecentH" style="padding-bottom:4rem">
      <div class="section-head"><h2 class="h3" id="pdRecentH">Recently viewed</h2></div>
      <div class="mini-row">${recent.map(miniCardHTML).join("")}</div>
    </section>` : ""}`;

  bindReviewForm(p);
  if (p.avail === "soldout") return;
  // Product interactions
  let qty = 1, size = 0;
  const upd = () => {
    const s = p.sizes[size];
    $("#pdQty").textContent = qty;
    $("#pdPrice").innerHTML = `${money(s.price)} <small>${esc(s.note)}${p.mrp ? ` · <s>${money(p.mrp)}</s>` : ""} · sample price</small>`;
    $("#pdAddTotal").textContent = money(s.price * qty);
  };
  $("#pdMinus").onclick = () => { qty = Math.max(1, qty - 1); upd(); };
  $("#pdPlus").onclick = () => { qty = Math.min(20, qty + 1); upd(); };
  $$('input[name="pdSize"]', view).forEach(r => r.onchange = () => { size = +r.value; upd(); });
  $("#pdAdd").onclick = e => { addToCart(p.id, size, qty, e.currentTarget); };
}

/* Explore */
function renderExplore() {
  const list = tag => PRODUCTS.filter(p => p.tags.includes(tag));
  renderGrid($("#exploreBest"), list("bestseller"));
  renderGrid($("#exploreNew"), list("new"));
  renderGrid($("#exploreSeasonal"), list("seasonal"));
  if (!$("#quizBox").dataset.ready) renderQuizIntro();
}

/* Combos */
function renderCombos() {
  $$("#comboTabs .chip").forEach(c => c.setAttribute("aria-pressed", c.dataset.ctype === state.comboType));
  const list = PRODUCTS.filter(p => p.cat === "combos" && (state.comboType === "all" || p.ctype === state.comboType));
  $("#comboGrid").innerHTML = list.map(p => `
    <article class="card combo-card">
      <div class="card-badges">${badgesHTML(p)}</div>
      <a href="#/product/${p.id}" class="card-media" tabindex="-1" aria-hidden="true">${ph(imgPath(p), p.name, p.color, p.id + ".png")}</a>
      <div class="card-body">
        <p class="card-persona">${esc(p.persona)}</p>
        <h3 class="card-title"><a href="#/product/${p.id}">${esc(p.name)}</a></h3>
        <p class="card-desc" style="display:block">${esc(p.short)}</p>
        <ul class="combo-contents">${p.contents.map(c => `<li><span>${esc(c[0])}</span><span>${esc(c[1])}</span></li>`).join("")}</ul>
        <div class="card-foot">
          <p class="price">${money(p.sizes[0].price)}<s>${money(p.mrp)}</s><small>You save ${money(p.mrp - p.sizes[0].price)} · sample</small></p>
          <button class="add-btn" data-add="${p.id}" aria-label="Add ${esc(p.name)} to order">Add combo +</button>
        </div>
      </div>
    </article>`).join("");
}

/* Cart */
function renderCart() {
  const empty = state.cart.length === 0;
  $("#cartEmpty").hidden = !empty;
  $("#cartLayout").hidden = empty;
  if (empty) return;

  $("#cartItems").innerHTML = state.cart.map(i => {
    const p = getP(i.id), s = p.sizes[i.size], key = cartKey(i.id, i.size);
    return `<li class="cart-item">
      ${ph(imgPath(p), p.name, p.color, "")}
      <div>
        <a class="ci-name" href="#/product/${p.id}">${esc(p.name)}</a>
        <span class="ci-size">${esc(s.label)} · ${esc(s.note)} · ${money(s.price)} each</span>
        <div class="ci-controls">
          <div class="stepper sm" aria-label="Quantity for ${esc(p.name)}">
            <button type="button" data-qty="${key}" data-delta="-1" aria-label="Decrease">−</button>
            <span class="qty">${i.qty}</span>
            <button type="button" data-qty="${key}" data-delta="1" aria-label="Increase">+</button>
          </div>
          <button class="btn-text" data-remove="${key}">Remove</button>
        </div>
      </div>
      <p class="ci-price">${money(lineTotal(i))}</p>
    </li>`;
  }).join("");

  const sub = cartSubtotal(), fee = deliveryFee(sub);
  $("#sumCount").textContent = cartCount();
  $("#sumSubtotal").textContent = money(sub);
  $("#sumDelivery").textContent = fee ? money(fee) : "Free 🎉";
  $("#sumTotal").textContent = money(sub + fee);
}

/* ---------- 6. Forms ---------- */
function markInvalid(fields) {
  let first = null;
  fields.forEach(([el, ok]) => {
    el.classList.toggle("invalid", !ok);
    el.setAttribute("aria-invalid", !ok);
    if (!ok && !first) first = el;
  });
  if (first) first.focus();
  return !first;
}
const validPhone = v => /^[6-9]\d{9}$/.test(v.replace(/\D/g, "").slice(-10));

const validEmail = v => !v || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

/* Validate the cart's delivery-details form (same 24h rule & fields as before).
   Returns a plain details object, or null after flagging the problem fields. */
function validateCheckout() {
  const err = $("#checkoutError");
  const f = { name: $("#oName"), phone: $("#oPhone"), email: $("#oEmail"), date: $("#oDate"), slot: $("#oSlot"), addr: $("#oAddress"), notes: $("#oNotes") };
  const minDate = isoDate(addDays(1));
  const pickup = f.slot.value === "Self pick-up";
  const ok = markInvalid([
    [f.name, f.name.value.trim().length > 1],
    [f.phone, validPhone(f.phone.value)],
    [f.email, validEmail(f.email.value.trim())],
    [f.date, f.date.value && f.date.value >= minDate],
    [f.addr, pickup || f.addr.value.trim().length > 5]
  ]);
  if (!ok) {
    err.hidden = false;
    err.textContent = f.date.value && f.date.value < minDate
      ? `Orders need 24 hours. The earliest date is ${niceDate(addDays(1))}.`
      : !validEmail(f.email.value.trim()) ? "That email address doesn't look right (or leave it blank)."
      : `Please fill in your name, a 10-digit phone number, a ${pickup ? "pick-up" : "delivery"} date${pickup ? "" : " and an address"}.`;
    return null;
  }
  err.hidden = true;
  const details = {
    name: f.name.value.trim(), phone: f.phone.value.trim(), email: f.email.value.trim(),
    date: f.date.value, slot: f.slot.value, pickup, address: pickup ? "" : f.addr.value.trim(), notes: f.notes.value.trim()
  };
  store.set("dollop_checkout", details);
  return details;
}

/* WhatsApp order text, from cart-like items + details (used by the cart and the demo confirmation page) */
function orderMessage(items, d, intro = "Hi Dollop! 🍨 I'd like to place an order:") {
  const sub = items.reduce((s, i) => s + getP(i.id).sizes[i.size].price * i.qty, 0), fee = deliveryFee(sub);
  const lines = items.map((i, n) => {
    const p = getP(i.id), s = p.sizes[i.size];
    return `${n + 1}. ${p.name} (${s.label}, ${s.note}) × ${i.qty} = ${money(s.price * i.qty)}`;
  });
  const when = new Date(d.date + "T00:00");
  return [
    intro,
    "",
    ...lines,
    "",
    `Subtotal: ${money(sub)}`,
    `Delivery: ${fee ? money(fee) : "Free"}`,
    `*Total: ${money(sub + fee)}*`,
    "",
    `Name: ${d.name}`,
    `Phone: ${d.phone}`,
    d.email ? `Email: ${d.email}` : null,
    `Date: ${niceDate(when, true)} (${d.slot})`,
    d.pickup ? "Pick-up from Hatkesh, Mira Road" : `Address: ${d.address}`,
    d.notes ? `Notes: ${d.notes}` : null,
    "",
    "(Sent from the Dollop website)"
  ].filter(l => l !== null).join("\n");
}

function placeOrder() {
  if (!state.cart.length) return;
  const d = validateCheckout();
  if (!d) return;
  const msg = orderMessage(state.cart, d);

  state.lastOrder = { items: state.cart.map(i => ({ ...i })), date: Date.now() };
  store.set("dollop_last", state.lastOrder);
  const r = $("#placeOrder").getBoundingClientRect();
  confetti(r.left + r.width / 2, r.top, 28);
  openWhatsApp(msg);
  toast("Opening WhatsApp… your order is saved for quick reorder ♥", false);
}

function setupBulkForm() {
  const form = $("#bulkForm");
  const minDate = isoDate(addDays(BULK_NOTICE_DAYS));
  $("#bDate").min = minDate;
  $("#bDateHint").textContent = `(earliest: ${niceDate(addDays(BULK_NOTICE_DAYS))})`;
  const flavours = PRODUCTS.filter(p => p.cat === "icecream" || p.cat === "pops" || p.id === "dessert-box" || p.id === "chocolate-chip-cookies");
  $("#bFlavours").innerHTML = flavours.map(p => `<label><input type="checkbox" name="flavour" value="${esc(p.name)}"><span>${esc(p.name)}</span></label>`).join("");

  form.addEventListener("submit", e => {
    e.preventDefault();
    const g = id => $("#" + id);
    const err = $("#bulkError");
    const guests = +g("bGuests").value;
    const ok = markInvalid([
      [g("bName"), g("bName").value.trim().length > 1],
      [g("bPhone"), validPhone(g("bPhone").value)],
      [g("bEvent"), !!g("bEvent").value],
      [g("bDate"), g("bDate").value && g("bDate").value >= minDate],
      [g("bGuests"), guests >= 10]
    ]);
    if (!ok) {
      err.hidden = false;
      err.textContent = g("bDate").value && g("bDate").value < minDate
        ? `Bulk orders need at least ${BULK_NOTICE_DAYS} days. The earliest date is ${niceDate(addDays(BULK_NOTICE_DAYS))}.`
        : g("bGuests").value && guests < 10 ? "Bulk orders start at 10 guests. For smaller orders, use the regular menu." : "Please fill in the required fields (marked *).";
      return;
    }
    err.hidden = true;
    const picked = $$('input[name="flavour"]:checked').map(i => i.value);
    const msg = [
      "Hi Dollop! 🎉 Bulk / party order enquiry:",
      "",
      `Name: ${g("bName").value.trim()}`,
      `Phone: ${g("bPhone").value.trim()}`,
      `Event: ${g("bEvent").value}`,
      `Date: ${niceDate(new Date(g("bDate").value + "T00:00"), true)}`,
      `Guests / quantity: ${guests}`,
      `Budget: ${g("bBudget").value || "Not sure yet"}`,
      `Flavours: ${picked.length ? picked.join(", ") : "Open to suggestions"}`,
      g("bArea").value.trim() ? `Delivery area: ${g("bArea").value.trim()}` : null,
      g("bNotes").value.trim() ? `Customisation: ${g("bNotes").value.trim()}` : null,
      "",
      "Could you share a quote? (Sent from the Dollop website)"
    ].filter(l => l !== null).join("\n");
    const r = form.querySelector('[type="submit"]').getBoundingClientRect();
    confetti(r.left + r.width / 2, r.top, 28);
    openWhatsApp(msg);
    toast("Opening WhatsApp with your enquiry 🎉", false);
  });
}

function renderPartyEstimate() {
  const n = +$("#estGuests").value;
  $("#estGuestsOut").textContent = n;
  const bigTubs = Math.ceil(n / 8);           // ~8 scoops per 500 ml tub (sample)
  const pops = Math.ceil(n * 0.5);            // half the guests grab a pop
  const tubCost = bigTubs * 499, popCost = pops * 110;
  $("#estList").innerHTML = `
    <li><span>${bigTubs} big tubs (500 ml)</span><span>${money(tubCost)}</span></li>
    <li><span>${pops} pops</span><span>${money(popCost)}</span></li>
    <li class="total"><span>Approx.</span><span>${money(tubCost + popCost)}</span></li>`;
}

function setupContactForm() {
  $("#contactForm").addEventListener("submit", e => {
    e.preventDefault();
    const name = $("#cName"), msg = $("#cMsg");
    const ok = markInvalid([[name, name.value.trim().length > 1], [msg, msg.value.trim().length > 2]]);
    $("#contactError").hidden = ok;
    if (!ok) { $("#contactError").textContent = "Please add your name and a message."; return; }
    const topic = $('input[name="topic"]:checked').value;
    const text = [`Hi Dollop! 👋 (${topic})`, "", msg.value.trim(), "", `— ${name.value.trim()}${$("#cPhone").value ? ", " + $("#cPhone").value : ""}`].join("\n");
    openWhatsApp(text);
  });
}

/* ---------- 7. Flavour finder & quiz ---------- */
const finder = { moods: new Set(), format: "any" };

function runFinder() {
  const out = $("#finderResults");
  if (!finder.moods.size) {
    out.innerHTML = `<p class="hand" style="text-align:center">pick at least one mood first 👆</p>`;
    return;
  }
  const fmt = p => finder.format === "any" || (finder.format === "bake" ? ["cookies", "bakes"].includes(p.cat) : p.cat === finder.format);
  const scored = PRODUCTS.filter(p => p.cat !== "combos" && fmt(p))
    .map(p => ({ p, score: p.moods.filter(m => finder.moods.has(m)).length }))
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score || b.p.rating - a.p.rating);
  out.innerHTML = scored.length
    ? `<h3 class="h3">Your Dollop matches (${scored.length})</h3><div class="grid grid-4">${scored.map(x => cardHTML(x.p)).join("")}</div>`
    : `<div class="empty-state"><p class="hand big">no match… yet</p><p>Try a different format or another mood.</p></div>`;
  out.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

const QUIZ = [
  { q: "The group chat is planning the weekend. You're the one who…", a: [
    ["Already sent a poll and is bringing snacks", "mango-pops"],
    ["Sent 14 voice notes and a dance reel", "raspberry-pops"],
    ["Suggests that little café nobody else knows about", "maple-walnut"],
    ["Replies \"I'm okay with anything 🙂\"", "milk-chocolate-chip"]] },
  { q: "Your camera roll is mostly…", a: [
    ["Sunsets and candid photos of your friends", "mango-pops"],
    ["47 photos of the exact same moment", "raspberry-pops"],
    ["Aesthetic coffee and bookshelf flat-lays", "maple-walnut"],
    ["Screenshots of memes you'll send later", "milk-chocolate-chip"]] },
  { q: "At a party, you're usually…", a: [
    ["Making sure everyone has a plate", "mango-pops"],
    ["On the dance floor. Obviously.", "raspberry-pops"],
    ["Curating the playlist, quietly judging", "maple-walnut"],
    ["Chatting with literally everyone's mom", "milk-chocolate-chip"]] },
  { q: "Pick your perfect Sunday:", a: [
    ["Beach, sunshine and something cold", "mango-pops"],
    ["A spontaneous 6 AM road trip", "raspberry-pops"],
    ["Bookstore, brunch, long walk", "maple-walnut"],
    ["Movie marathon on the couch with family", "milk-chocolate-chip"]] },
  { q: "Your friends would describe you as…", a: [
    ["\"The human version of sunlight\"", "mango-pops"],
    ["\"A lot (affectionately)\"", "raspberry-pops"],
    ["\"Lowkey fancy\"", "maple-walnut"],
    ["\"Never starts drama\"", "milk-chocolate-chip"]] }
];
const quiz = { step: 0, answers: [] };

function renderQuizIntro() {
  const box = $("#quizBox");
  box.dataset.ready = "1";
  const ids = ["mango-pops", "raspberry-pops", "maple-walnut", "milk-chocolate-chip"];
  const last = store.get("dollop_quiz", null), lastP = last && getP(last.id);
  box.innerHTML = `<div class="quiz-intro">
    <div class="persona-dots" aria-hidden="true">${ids.map(id => `<span style="background:${getP(id).color}"></span>`).join("")}</div>
    <p class="hand big">Sunshine Friend? Chaotic Extrovert? Sophisticated One?</p>
    <p>Answer 5 very serious questions and we'll tell you which Dollop flavour you really are.</p>
    ${lastP ? `<p class="quiz-last">Last time you were <a href="#/product/${lastP.id}"><strong>${esc(lastP.persona)}</strong> (${esc(lastP.name)})</a>. Retake to see if that's changed.</p>` : ""}
    <button class="btn btn-rasp btn-lg" id="quizStart">Start the quiz ✦</button>
  </div>`;
  $("#quizStart").onclick = () => { quiz.step = 0; quiz.answers = []; renderQuizStep(); };
}

function renderQuizStep() {
  const box = $("#quizBox");
  const item = QUIZ[quiz.step];
  const letters = "ABCD";
  box.innerHTML = `
    <div class="quiz-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${QUIZ.length}" aria-valuenow="${quiz.step + 1}"><i style="width:${((quiz.step + 1) / QUIZ.length) * 100}%"></i></div>
    <p class="quiz-step">Question ${quiz.step + 1} of ${QUIZ.length}</p>
    <h3 class="quiz-q">${esc(item.q)}</h3>
    <div class="quiz-options">${item.a.map((o, i) => `<button class="quiz-opt ${quiz.answers[quiz.step] === o[1] ? "picked" : ""}" data-answer="${o[1]}"><span class="letter">${letters[i]}</span>${esc(o[0])}</button>`).join("")}</div>
    <div class="quiz-nav">${quiz.step > 0 ? '<button class="btn btn-ghost" id="quizBack">← Back</button>' : "<span></span>"}<span class="small muted">no wrong answers. promise.</span></div>`;
  $$(".quiz-opt", box).forEach(b => b.onclick = () => {
    b.classList.add("picked");
    quiz.answers[quiz.step] = b.dataset.answer;
    setTimeout(() => { quiz.step++; quiz.step < QUIZ.length ? renderQuizStep() : renderQuizResult(); }, 250);
  });
  $("#quizBack")?.addEventListener("click", () => { quiz.step--; renderQuizStep(); });
  $(".quiz-q", box).setAttribute("tabindex", "-1");
  $(".quiz-q", box).focus({ preventScroll: true });
}

function renderQuizResult() {
  const tally = {};
  quiz.answers.forEach(id => tally[id] = (tally[id] || 0) + 1);
  const winner = Object.keys(tally).sort((a, b) => tally[b] - tally[a])[0];
  const p = getP(winner);
  const others = ["mango-pops", "raspberry-pops", "maple-walnut", "milk-chocolate-chip"].filter(id => id !== winner).map(getP);
  const shareText = `I took the Dollop flavour quiz and I'm ${p.persona} (${p.name}) 🍨 Which one are you?`;
  store.set("dollop_quiz", { id: winner, date: Date.now() });
  // Personalised picks: products that share the winner's flavour moods, best-rated first
  const recs = PRODUCTS.filter(x => x.id !== winner && x.cat !== "combos" && x.avail !== "soldout" && x.moods.some(m => p.moods.includes(m)))
    .sort((a, b) => b.rating - a.rating).slice(0, 4);
  const box = $("#quizBox");
  box.innerHTML = `<div class="quiz-result">
    ${ph(imgPath(p), p.name, p.color, p.id + ".png")}
    <div>
      <p class="eyebrow">You are…</p>
      <h3>${esc(p.persona)}</h3>
      <p><strong>${esc(p.name)}</strong> · ${esc(p.short)}</p>
      <ul class="persona-traits" style="display:grid">${(p.traits || []).map(t => `<li>${esc(t)}</li>`).join("")}</ul>
      <span class="persona-quote">"${esc(p.quote)}"</span>
      <div class="btn-row">
        <button class="btn btn-rasp" data-add="${p.id}">Add ${esc(p.name)} · ${money(p.sizes[0].price)}</button>
        <a class="btn btn-outline" href="${waLink(shareText)}" target="_blank" rel="noopener">Share on WhatsApp</a>
        <button class="btn btn-ghost" id="quizRetake">Retake</button>
      </div>
    </div>
    ${recs.length ? `<div class="quiz-recs">
      <p class="small muted">If you're ${esc(p.persona)}, you'll probably love these too:</p>
      <div class="mini-row">${recs.map(miniCardHTML).join("")}</div>
    </div>` : ""}
    <div class="quiz-others">
      <p class="small muted">Meet the rest of the gang:</p>
      <div class="chip-row">${others.map(o => `<a class="chip" href="#/product/${o.id}">${esc(o.persona)} · ${esc(o.name)}</a>`).join("")}</div>
    </div>
  </div>`;
  const r = box.getBoundingClientRect();
  confetti(r.left + r.width / 2, r.top + 80, 36);
  $("#quizRetake").onclick = () => { quiz.step = 0; quiz.answers = []; renderQuizStep(); };
}

/* ---------- Scroll reveal ---------- */
let revealObserver;
function observeReveals() {
  if (!("IntersectionObserver" in window)) return;
  revealObserver ??= new IntersectionObserver(entries => entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add("in"); revealObserver.unobserve(e.target); }
  }), { threshold: 0.12 });
  $$(".page.is-active .section-head, .page.is-active .path-card, .page.is-active .persona-card, .page.is-active .steps li, .page.is-active .promise, .page.is-active .timeline li, .page.is-active .pkg-card")
    .forEach(el => { if (!el.classList.contains("in")) { el.classList.add("reveal"); revealObserver.observe(el); } });
}

/* ---------- 8. Boot ---------- */
function bindEvents() {
  // Catch any static image that already failed before this script ran
  $$("img").forEach(img => { if (img.complete && img.naturalWidth === 0) { img.classList.add("img-missing"); hideMissingThumb(img); } });

  // Global click delegation
  document.addEventListener("click", e => {
    const t = e.target;
    const add = t.closest("[data-add]");
    if (add) { e.preventDefault(); addToCart(add.dataset.add, 0, 1, add); return; }

    const fav = t.closest("[data-fav]");
    if (fav) { e.preventDefault(); toggleFav(fav.dataset.fav, fav); return; }

    const q = t.closest("[data-qty]");
    if (q) { const item = state.cart.find(i => cartKey(i.id, i.size) === q.dataset.qty); setQty(q.dataset.qty, item.qty + +q.dataset.delta); return; }

    const rm = t.closest("[data-remove]");
    if (rm) { setQty(rm.dataset.remove, 0); toast("Removed from your order", false); return; }

    const thumb = t.closest("[data-thumb]");
    if (thumb) {
      $$(".pd-thumb").forEach(b => b.classList.toggle("is-active", b === thumb));
      const main = $("#pdMain img");
      main.classList.remove("img-missing");
      main.src = thumb.dataset.thumb;
      $("#pdMain .ph-label").textContent = thumb.dataset.thumb.replace("images/", "");
      return;
    }

    // Links / buttons that jump to a section on another page (e.g. the quiz)
    const jump = t.closest("[data-scroll-to]");
    if (jump) {
      const id = jump.dataset.scrollTo;
      const target = document.getElementById(id);
      if (target && target.closest(".page.is-active")) {
        e.preventDefault(); closeNav();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      } else {
        pendingScroll = id;
        if (jump.tagName !== "A") { location.hash = "#/explore"; }
      }
    }
  });

  // Mobile nav
  $("#navToggle").addEventListener("click", () => {
    const open = !$("#mainNav").classList.contains("open");
    $("#mainNav").classList.toggle("open", open);
    $("#navToggle").setAttribute("aria-expanded", open);
    $("#navToggle").setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.body.classList.toggle("nav-open", open);
  });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeNav(); });

  // Menu filters
  $("#menuTabs").addEventListener("click", e => {
    const tab = e.target.closest("[data-cat]");
    if (!tab) return;
    state.menu.cat = tab.dataset.cat;
    history.replaceState(null, "", state.menu.cat === "all" ? "#/menu" : `#/menu/${state.menu.cat}`);
    renderMenu();
  });
  $("#menuTabs").addEventListener("keydown", e => {   // arrow keys between tabs
    if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
    const tabs = $$("#menuTabs .tab"), i = tabs.indexOf(document.activeElement);
    const next = tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
    next.focus(); next.click();
  });
  $("#menuDiet").addEventListener("click", e => {
    const chip = e.target.closest("[data-diet]");
    if (!chip) return;
    const d = chip.dataset.diet, on = !state.menu.diet.has(d);
    on ? state.menu.diet.add(d) : state.menu.diet.delete(d);
    chip.setAttribute("aria-pressed", on);
    renderMenu();
  });
  let searchT;
  $("#menuSearch").addEventListener("input", e => {
    clearTimeout(searchT);
    searchT = setTimeout(() => { state.menu.q = e.target.value.trim(); renderMenu(); }, 150);
  });
  $("#menuReset").addEventListener("click", () => {
    state.menu = { cat: "all", q: "", diet: new Set() };
    $("#menuSearch").value = "";
    $$("#menuDiet [data-diet]").forEach(c => c.setAttribute("aria-pressed", "false"));
    history.replaceState(null, "", "#/menu");
    renderMenu();
  });

  // Ice cream filters
  $("#icFilters").addEventListener("click", e => {
    const c = e.target.closest("[data-mood]");
    if (c) { state.icMood = c.dataset.mood; renderIceCreams(); }
  });

  // Combo filters
  $("#comboTabs").addEventListener("click", e => {
    const c = e.target.closest("[data-ctype]");
    if (c) { state.comboType = c.dataset.ctype; renderCombos(); }
  });

  // Flavour finder
  $("#finderMoods").addEventListener("click", e => {
    const c = e.target.closest("[data-mood]");
    if (!c) return;
    const m = c.dataset.mood, on = !finder.moods.has(m);
    on ? finder.moods.add(m) : finder.moods.delete(m);
    c.setAttribute("aria-pressed", on);
  });
  $("#finderFormat").addEventListener("click", e => {
    const c = e.target.closest("[data-format]");
    if (!c) return;
    finder.format = c.dataset.format;
    $$("#finderFormat .chip").forEach(x => x.setAttribute("aria-pressed", x === c));
  });
  $("#finderGo").addEventListener("click", runFinder);
  $("#finderClear").addEventListener("click", () => {
    finder.moods.clear(); finder.format = "any";
    $$("#finderMoods [data-mood]").forEach(x => x.setAttribute("aria-pressed", "false"));
    $$("#finderFormat .chip").forEach(x => x.setAttribute("aria-pressed", x.dataset.format === "any"));
    $("#finderResults").innerHTML = "";
  });

  // Cart
  $("#placeOrder").addEventListener("click", placeOrder);
  $("#checkoutForm").addEventListener("submit", e => { e.preventDefault(); placeOrder(); });
  $("#clearCart").addEventListener("click", () => { state.cart = []; saveCart(); renderCart(); });
  $("#oDate").min = isoDate(addDays(1));
  $("#oDate").value = isoDate(addDays(1));
  $("#oSlot").addEventListener("change", e => { $("#oAddress").required = e.target.value !== "Self pick-up"; });

  // Reorder last order
  $("#reorderLastBtn").addEventListener("click", e => {
    if (!state.lastOrder) return;
    state.lastOrder.items.forEach(i => { if (getP(i.id) && getP(i.id).avail !== "soldout") addToCart(i.id, i.size, i.qty); });
    const r = e.currentTarget.getBoundingClientRect();
    confetti(r.left + r.width / 2, r.top, 20);
    location.hash = "#/cart";
  });

  // Party estimate
  $("#estGuests").addEventListener("input", renderPartyEstimate);

  // Clear red borders as people type
  document.addEventListener("input", e => {
    if (e.target.classList?.contains("invalid")) { e.target.classList.remove("invalid"); e.target.removeAttribute("aria-invalid"); }
  });

  // Keep only digits in phone fields
  $$('input[type="tel"]').forEach(i => i.addEventListener("input", () => { i.value = i.value.replace(/\D/g, "").slice(0, 10); }));

  window.addEventListener("hashchange", router);
}

document.addEventListener("DOMContentLoaded", () => {
  setEarliestDates();
  setupBulkForm();
  setupContactForm();
  bindEvents();
  setupEnhancements();
  router();
});

/* =========================================================
   9. 2026 refresh: Journal, What's Scooping?, reviews,
      demo checkout, favourites & recently viewed
   ---------------------------------------------------------
   Everything below reuses the router, PRODUCTS, store(),
   cart state and helpers defined above. No new libraries.
   ========================================================= */

/* ---------- Journal (sample editorial content) ---------- */
// body blocks: ["p", text] | ["h", heading] | ["ul", [items]] | ["quote", text]
const ARTICLES = [
  {
    slug: "kala-khatta-sorbet-story", cat: "Flavour stories", img: "kala-khatta-sorbet.png",
    title: "The Story Behind Our Kala Khatta Sorbet",
    excerpt: "From the gola cart outside the school gate to a deep-purple, dairy-free sorbet made with real jamun.",
    products: ["kala-khatta-sorbet", "raspberry-pops", "mango-pops"],
    body: [
      ["p", "If you grew up in Mumbai, you probably remember the gola cart: crushed ice, a squeeze of syrup and a purple-stained tongue that gave away exactly where your pocket money went. Kala khatta was always the flavour that tasted the most grown-up. It was sweet, sour, a little salty and a little spicy all at once."],
      ["p", "Our Kala Khatta Sorbet is a love letter to that memory. We wanted the same thrill, made with real fruit instead of a bottle of syrup."],
      ["h", "What goes into it"],
      ["ul", ["Jamun (black plum) pulp for that deep purple colour and gentle tartness", "Kokum and a squeeze of lime for brightness", "Black salt and roasted cumin for the masala kick", "Cane sugar and water. That's it."]],
      ["p", "There's no milk or cream, so it's completely dairy-free. It's also eggless and nut-free, which makes it an easy pick when you're ordering for a crowd with mixed dietary needs."],
      ["quote", "Tangy. Nostalgic. Irresistibly cool."],
      ["h", "How to enjoy it"],
      ["p", "Let the tub sit outside the freezer for three or four minutes so it softens just enough to scoop. It's lovely on its own after a heavy meal, and surprisingly good next to something rich like Milk Chocolate Chip, where the tang cuts through the sweetness."],
      ["p", "Like everything on our menu, it's churned after you order, so give us 24 hours and we'll bring the school-gate feeling to your freezer."]
    ]
  },
  {
    slug: "why-freshly-churned-tastes-better", cat: "Behind the scoop", img: "hero-tubs.png",
    title: "Why Freshly Churned Ice Cream Tastes Better",
    excerpt: "Ice crystals, aroma and texture: a short, friendly explainer on why we churn after you order.",
    products: ["milk-chocolate-chip", "maple-walnut", "cookie-and-cream"],
    body: [
      ["p", "You've probably noticed that some ice cream feels silky while other tubs feel icy or grainy. A lot of that difference comes down to one thing: ice crystals."],
      ["h", "Small crystals, smooth spoonfuls"],
      ["p", "When ice cream is churned and frozen, the water in the mix forms tiny ice crystals. The smaller they are, the smoother and creamier the ice cream feels on your tongue. Over time, and especially when a tub warms up and refreezes, those crystals grow bigger. That's when ice cream starts to taste icy or crunchy in the wrong way."],
      ["h", "Flavour fades too"],
      ["p", "Delicate aromas, like fresh fruit, toasted nuts or real vanilla, are at their best soon after the ice cream is made. The longer it sits, the more those top notes soften."],
      ["quote", "That's why we don't keep a freezer full of old stock. We churn your order after you place it."],
      ["h", "What this means for you"],
      ["ul", ["We ask for 24 hours' notice so every tub is made fresh for you", "We pack in insulated boxes so it doesn't melt and refreeze on the way", "Once it arrives, keep it at −18°C and enjoy it within about a week"]],
      ["p", "Freshly churned ice cream isn't magic. It's just ice cream that hasn't had time to lose what made it good."]
    ]
  },
  {
    slug: "finding-your-dessert-personality", cat: "Fun & quizzes", img: "insta-3.png",
    title: "Finding Your Perfect Dessert Personality",
    excerpt: "Sunshine Friend or Chaotic Extrovert? Meet the personalities behind our flavours, then take the quiz.",
    products: ["mango-pops", "raspberry-pops", "maple-walnut", "milk-chocolate-chip"],
    body: [
      ["p", "At some point our flavours developed personalities. We're not entirely sure how it happened, but we're not mad about it. Here's the gang."],
      ["h", "The Sunshine Friend: Mango Pops"],
      ["p", "Brings the good vibes, makes everyone feel welcome and somehow everyone ends up talking to them. Made from pure Ratnagiri mangoes, frozen on a stick."],
      ["h", "The Chaotic Extrovert: Raspberry Pops"],
      ["p", "Takes 47 photos, makes 12 new friends and turns every moment into a memory. Loud, tangy and impossible to ignore."],
      ["h", "The Sophisticated One: Maple Walnut"],
      ["p", "Knows all the best spots and always has a recommendation. Creamy maple with crunchy roasted walnuts."],
      ["h", "Everyone's Favourite: Milk Chocolate Chip"],
      ["p", "Gets along with everyone and never starts drama. The safest choice for a group order, and the most fought over."],
      ["quote", "There are no wrong answers. Only very accurate ice creams."],
      ["p", "Not sure which one you are? Our five-question personality quiz on the Explore page will tell you, and suggest a few treats that match your vibe."]
    ]
  },
  {
    slug: "desserts-for-your-next-celebration", cat: "Celebrations", img: "combo-celebration.png",
    title: "The Perfect Desserts for Your Next Celebration",
    excerpt: "Birthdays, house parties, festive gifting: a simple guide to picking the right Dollop treats for the occasion.",
    products: ["combo-celebration", "combo-pop-party", "dessert-box", "birthday-party"],
    body: [
      ["p", "Planning dessert for a celebration shouldn't be the stressful part. Here's a quick guide to matching the treat to the occasion."],
      ["h", "Birthdays"],
      ["p", "The Big Celebration Box pairs our Dessert Box with two big tubs and serves around 8 to 10 people. If the birthday person loves sprinkles, add a tub of Birthday Party. It's literally their day."],
      ["h", "Kids' parties and house parties"],
      ["p", "Pops are mess-free and easy to hand out. The Pop Duo Party Pack has four Mango and four Raspberry pops, and for bigger groups our Party & Bulk team can quote for packs of 25 or 50."],
      ["h", "Festive gifting"],
      ["p", "The Dollop Dessert Box brings together mawa tea cake, chocolate chip cookies, dark chocolate cashew coconut bark and Biscoff kalakand in one box. It's a lovely gift for Rakhi, Diwali or a simple thank-you."],
      ["h", "A few planning tips"],
      ["ul", ["Regular orders need 24 hours. Bulk and party orders need at least 3 days", "A 500 ml tub serves roughly 4 people", "Mention allergies or eggless and nut-free needs in your order notes", "Keep ice cream in the freezer until it's time to serve"]],
      ["p", "Feeding a bigger crowd? Use the Party & Bulk form and we'll put together a quote on WhatsApp."]
    ]
  },
  {
    slug: "behind-the-scenes-dollop-bake-house", cat: "Behind the scoop", img: "story-kitchen.png",
    title: "Behind the Scenes at Dollop Bake House",
    excerpt: "Small batches, made to order and packed by hand: a look at how your order comes together.",
    products: ["mawa-tea-cake", "chocolate-chip-cookies", "dark-chocolate-bark"],
    body: [
      ["p", "Dollop is a small kitchen in Mira Road, and we like it that way. Here's what happens between you tapping \"Place order\" and a box arriving at your door."],
      ["h", "1. Your order comes in"],
      ["p", "Orders arrive on WhatsApp with everything pre-filled: what you picked, your date and your address. We confirm the details and share UPI payment information."],
      ["h", "2. We churn and bake"],
      ["p", "Nothing is made weeks in advance. Ice creams are churned in small batches and bakes like the mawa tea cake and cookies are baked for your order. That's the reason for the 24-hour notice."],
      ["h", "3. Packed by hand"],
      ["p", "Every order is packed by hand. Ice creams and pops go into insulated boxes so they reach you frozen."],
      ["h", "4. Delivered on your date"],
      ["p", "We deliver around Mira Road and Bhayandar, or you can pick up from Hatkesh."],
      ["quote", "Every premium ingredient has a cheaper substitute. We chose none of them."],
      ["p", "Editor's note: this is a sample article. Add your own kitchen photos, team stories and details before publishing."]
    ]
  },
  {
    slug: "pair-ice-cream-with-bakes", cat: "Pairings", img: "cookie-and-cream.png",
    title: "How to Pair Ice Cream with Your Favourite Bakes",
    excerpt: "Cookie sandwiches, chai-time combos and a few unexpected matches from our own menu.",
    products: ["chocolate-chip-cookies", "mawa-tea-cake", "combo-date-night", "popcorn"],
    body: [
      ["p", "Ice cream is great. Ice cream with something baked next to it is better. Here are a few pairings from our own menu to try at home."],
      ["h", "The classic: cookies + any tub"],
      ["p", "Sandwich a scoop between two Chocolate Chip Cookies and freeze for ten minutes. Milk Chocolate Chip or Cookie & Cream make it extra indulgent. The Scoop & Cookie Date Night box has everything you need."],
      ["h", "Chai-time: mawa tea cake + Maple Walnut"],
      ["p", "A warm slice of mawa tea cake with a small scoop of Maple Walnut is cosy, nutty and very Sunday afternoon."],
      ["h", "Sweet and tangy: dessert box + Kala Khatta Sorbet"],
      ["p", "If a rich dessert spread feels heavy, a scoop of Kala Khatta Sorbet on the side is a refreshing palate cleanser."],
      ["h", "Movie night: Popcorn ice cream + dark chocolate bark"],
      ["p", "Salty-sweet popcorn ice cream with a shard of dark chocolate cashew coconut bark. Press play."],
      ["ul", ["Warm bakes slightly before pairing. The contrast with cold ice cream is the best part", "Serve small scoops so the bake still shines", "Let tubs soften for a few minutes for easy scooping"]],
      ["p", "Found a pairing we haven't thought of? Tell us on Instagram. We're always looking for new excuses to eat dessert."]
    ]
  }
];
const getArticle = slug => ARTICLES.find(a => a.slug === slug);
const readMins = a => Math.max(2, Math.round(a.body.map(b => [].concat(b[1]).join(" ")).join(" ").split(/\s+/).length / 200));
const journal = { cat: "All" };

/* ---------- Events & promotions (clearly labelled samples) ---------- */
// cta types: link (internal route), wa (WhatsApp enquiry), product (product page)
const EVENTS = [
  {
    slug: "mango-season-menu", cat: "Seasonal", status: "now", featured: true, img: "mango.png",
    title: "Mango Season Menu",
    when: "While the Alphonso season lasts", where: "Delivery & pick-up, Mira Road",
    short: "Mango ice cream, Mango Lassi and Mango Pops, made with Ratnagiri Alphonso mangoes.",
    body: "Our mango flavours only appear while good Alphonso mangoes are around. Mango ice cream, Mango Lassi ice cream and 100% mango pops are on the menu right now. Exact season dates depend on the fruit, so check back or ask us on WhatsApp.",
    products: ["mango", "mango-lassi", "mango-pops"],
    ctas: [{ type: "link", label: "Explore the collection", href: "#/events/mango-season-menu" }, { type: "product", label: "Order Mango Pops", id: "mango-pops" }]
  },
  {
    slug: "festive-dessert-boxes", cat: "Festive", status: "soon", img: "dessert-box.png",
    title: "Festive Dessert Boxes",
    when: "Around Rakhi & Diwali (dates to be confirmed)", where: "Delivery & pick-up",
    short: "Our Dessert Box and Biscoff Kalakand, ready for festive gifting.",
    body: "Gifting season is better with dessert. The Dollop Dessert Box brings together mawa tea cake, chocolate chip cookies, dark chocolate cashew coconut bark and Biscoff kalakand. For corporate or bulk gifting with custom notes, send us an enquiry. Festive dates and any offers will be confirmed closer to the time.",
    products: ["dessert-box", "kalakand"],
    ctas: [{ type: "product", label: "Order a Dessert Box", id: "dessert-box" }, { type: "wa", label: "Enquire about bulk gifting", text: "Hi Dollop! I'd like to know about festive dessert boxes for gifting." }]
  },
  {
    slug: "tasting-afternoon", cat: "Events & pop-ups", status: "soon", img: "insta-3.png",
    title: "Dollop Tasting Afternoon",
    when: "Date to be announced", where: "Mira Road (venue to be confirmed)",
    short: "A relaxed afternoon to taste our flavours and find your favourite.",
    body: "We'd love to host a tasting afternoon where you can try our ice creams, pops and bakes side by side. This is a sample listing: the date, venue and format will be confirmed by Dollop. Register your interest on WhatsApp and we'll let you know when it's on.",
    products: ["kala-khatta-sorbet", "maple-walnut", "popcorn"],
    ctas: [{ type: "wa", label: "Enquire now", text: "Hi Dollop! I'm interested in the tasting afternoon. Please keep me posted." }]
  },
  {
    slug: "weekend-pop-up", cat: "Events & pop-ups", status: "soon", img: "party-hero.png",
    title: "Weekend Pop-Up Stall",
    when: "Date to be announced", where: "Location to be announced",
    short: "Catch us at a local pop-up for scoops, pops and bakes on the go.",
    body: "Pop-up stalls are a fun way to try Dollop without pre-ordering. This is a sample listing: when a pop-up is confirmed, the date and location will appear here and on our Instagram. Want Dollop at your society or office event? Get in touch.",
    products: ["mango-pops", "raspberry-pops"],
    ctas: [{ type: "link", label: "Contact us", href: "#/contact" }, { type: "link", label: "Book Dollop for your event", href: "#/party" }]
  },
  {
    slug: "popcorn-small-batch", cat: "Limited edition", status: "now", img: "popcorn.png",
    title: "Popcorn: Small-Batch Drop",
    when: "Small batches, while stocks last", where: "Delivery & pick-up",
    short: "Buttery caramel popcorn ice cream, made in limited batches.",
    body: "Our Popcorn ice cream is made in small batches only, so it isn't always available. Salty, sweet and made for movie nights. Grab it while it's here.",
    products: ["popcorn"],
    ctas: [{ type: "product", label: "Order now", id: "popcorn" }]
  },
  {
    slug: "celebration-packages", cat: "Celebrations", status: "now", img: "combo-celebration.png",
    title: "Celebration Packages",
    when: "Year-round, with 3 days' notice for bulk", where: "Delivery around Mira Road & Bhayandar",
    short: "Combos and party packs for birthdays, anniversaries and house parties.",
    body: "From the Big Celebration Box (serves 8 to 10) to the Pop Duo Party Pack, our combos make celebrations easy. For 10 to 200+ guests, tell us about your event and we'll quote on WhatsApp.",
    products: ["combo-celebration", "combo-pop-party", "birthday-party"],
    ctas: [{ type: "link", label: "Explore combos", href: "#/combos" }, { type: "link", label: "Plan a party", href: "#/party" }]
  },
  {
    slug: "bake-house-collection", cat: "Bakery", status: "now", img: "mawa-tea-cake.png",
    title: "The Bake House Collection",
    when: "Baked fresh to order", where: "Delivery & pick-up",
    short: "Mawa tea cake, chocolate chip cookies and dark chocolate bark, all eggless.",
    body: "Our bakes are made to order and eggless: a rich mawa tea cake inspired by Irani cafés, brown-butter chocolate chip cookies and dark chocolate cashew coconut bark.",
    products: ["mawa-tea-cake", "chocolate-chip-cookies", "dark-chocolate-bark"],
    ctas: [{ type: "link", label: "Explore the collection", href: "#/menu/bakes" }]
  }
];
const EVENT_CATS = ["All", "Seasonal", "Festive", "Events & pop-ups", "Limited edition", "Celebrations", "Bakery"];
const getEvent = slug => EVENTS.find(e => e.slug === slug);
const events = { cat: "All" };

/* ---------- Shared small templates ---------- */
function miniCardHTML(p) {
  return `<div class="mini-card">
    ${ph(imgPath(p), p.name, p.color, "")}
    <div><a href="#/product/${p.id}">${esc(p.name)}</a><span class="mini-price">${money(p.sizes[0].price)} · ${esc(p.sizes[0].note)}</span></div>
    ${p.avail === "soldout" ? "" : `<button class="add-btn" data-add="${p.id}" aria-label="Add ${esc(p.name)} to order">+</button>`}
  </div>`;
}

const ICONS = {
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>',
  fb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4a20 20 0 0 0-2.3-.1c-2.3 0-3.9 1.4-3.9 4v2.2H7.9v3h2.5V21h3.1z"/></svg>',
  ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.3" cy="6.7" r="1.2" fill="currentColor"/></svg>',
  link: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
  share: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 8l5-5 5 5M5 13v6a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};

// Shareable link for a route (works from a server, a deployed site or a local file)
const shareURL = route => location.href.split("#")[0] + "#/" + route;

function shareBarHTML(route, title) {
  const url = shareURL(route);
  const a = `data-url="${esc(url)}" data-title="${esc(title)}"`;
  return `<div class="share-bar" role="group" aria-label="Share">
    <span>Share:</span>
    <button type="button" class="share-btn" data-share="whatsapp" ${a}>${ICONS.wa}WhatsApp</button>
    <button type="button" class="share-btn" data-share="facebook" ${a}>${ICONS.fb}Facebook</button>
    <button type="button" class="share-btn" data-share="instagram" ${a}>${ICONS.ig}Instagram</button>
    <button type="button" class="share-btn" data-share="copy" ${a}>${ICONS.link}Copy link</button>
    ${navigator.share ? `<button type="button" class="share-btn" data-share="native" ${a}>${ICONS.share}More…</button>` : ""}
  </div>`;
}

async function copyText(text) {
  try { await navigator.clipboard.writeText(text); return true; }
  catch {
    const ta = document.createElement("textarea");
    ta.value = text; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    let ok = false; try { ok = document.execCommand("copy"); } catch { ok = false; }
    ta.remove(); return ok;
  }
}

async function handleShare(btn) {
  const { share, url, title } = btn.dataset;
  if (share === "whatsapp") window.open(`https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`, "_blank", "noopener");
  else if (share === "facebook") window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`, "_blank", "noopener");
  else if (share === "copy") toast(await copyText(url) ? "Link copied ✓" : "Couldn't copy. Please copy it from the address bar.", false);
  else if (share === "instagram") {
    // Instagram has no web "share a link" endpoint: on phones open the share sheet, otherwise copy the link
    if (navigator.share && matchMedia("(pointer: coarse)").matches) { try { await navigator.share({ title, url }); return; } catch { /* fall back to copy */ } }
    toast(await copyText(url) ? "Link copied. Paste it into your Instagram story, bio or DM 📸" : "Couldn't copy the link.", false);
  } else if (share === "native" && navigator.share) {
    try { await navigator.share({ title, text: title, url }); } catch { /* share sheet dismissed */ }
  }
}

/* ---------- Journal renderers ---------- */
function postCardHTML(a) {
  return `<article class="post-card">
    ${ph("images/" + a.img, a.title, "#E8C5CF", a.img)}
    <div class="post-body">
      <div class="post-meta"><span class="cat-pill">${esc(a.cat)}</span><span>${readMins(a)} min read</span></div>
      <h3><a href="#/journal/${a.slug}">${esc(a.title)}</a></h3>
      <p>${esc(a.excerpt)}</p>
      <span class="link-arrow" aria-hidden="true">Read more →</span>
    </div>
  </article>`;
}

function renderJournal() {
  const feat = ARTICLES[0];
  $("#journalFeature").innerHTML = `<a class="journal-feature" href="#/journal/${feat.slug}">
    ${ph("images/" + feat.img, feat.title, "#E8C5CF", feat.img)}
    <div class="journal-feature-body">
      <p class="eyebrow">Featured story</p>
      <h2 class="h2">${esc(feat.title)}</h2>
      <p>${esc(feat.excerpt)}</p>
      <div class="post-meta"><span class="cat-pill">${esc(feat.cat)}</span><span>${readMins(feat)} min read</span></div>
      <span class="btn btn-plum" style="align-self:flex-start">Read the story →</span>
    </div>
  </a>`;
  const cats = ["All", ...new Set(ARTICLES.map(a => a.cat))];
  $("#journalCats").innerHTML = cats.map(c => `<button class="chip chip-toggle" aria-pressed="${c === journal.cat}" data-journal-cat="${esc(c)}">${esc(c)}</button>`).join("");
  const list = ARTICLES.filter(a => journal.cat === "All" || a.cat === journal.cat);
  $("#journalGrid").innerHTML = list.map(postCardHTML).join("");
}

function renderArticle(a) {
  const view = $("#articleView");
  if (!a) {
    view.innerHTML = `<div class="empty-state" style="margin:3rem 0"><p class="hand big">this story melted 🫠</p><p>We couldn't find that article.</p><a class="btn btn-plum" href="#/journal">Back to the Journal</a></div>`;
    return;
  }
  const related = ARTICLES.filter(x => x.slug !== a.slug).sort((x, y) => (y.cat === a.cat) - (x.cat === a.cat)).slice(0, 3);
  const block = ([t, v]) => t === "h" ? `<h2>${esc(v)}</h2>` : t === "ul" ? `<ul>${v.map(i => `<li>${esc(i)}</li>`).join("")}</ul>`
    : t === "quote" ? `<blockquote>${esc(v)}</blockquote>` : `<p>${esc(v)}</p>`;
  view.innerHTML = `
    <article class="article">
      <nav class="crumbs" aria-label="Breadcrumb" style="margin-top:1rem"><a href="#/home">Home</a><span>/</span><a href="#/journal">Journal</a><span>/</span><span aria-current="page">${esc(a.title)}</span></nav>
      <a class="back-link" href="#/journal">← Back to the Journal</a>
      <header class="article-head">
        <span class="cat-pill">${esc(a.cat)}</span>
        <h1 class="h1">${esc(a.title)}</h1>
        <p class="lead-dark" style="margin:0">${esc(a.excerpt)}</p>
        <div class="post-meta"><span>${readMins(a)} min read</span><span>·</span><span>The Dollop Journal</span><span class="demo-pill">Sample article</span></div>
      </header>
      <div class="article-cover ph" style="--ph:#E8C5CF"><span class="ph-label">${esc(a.img)}</span><img src="images/${a.img}" alt="${esc(a.title)}"></div>
      <div class="article-body">${a.body.map(block).join("")}</div>
      ${shareBarHTML("journal/" + a.slug, a.title)}
    </article>
    <section class="section-tight" aria-labelledby="artShopH">
      <div class="section-head split"><div><p class="eyebrow">From the story</p><h2 class="h2" id="artShopH">Treats mentioned here</h2></div><a class="link-arrow" href="#/menu">Full menu →</a></div>
      <div class="grid grid-4">${a.products.map(getP).filter(Boolean).map(cardHTML).join("")}</div>
    </section>
    <section class="section-tight" aria-labelledby="artRelH" style="padding-bottom:4rem">
      <div class="section-head split"><h2 class="h2" id="artRelH">Keep reading</h2><a class="link-arrow" href="#/journal">All articles →</a></div>
      <div class="post-grid">${related.map(postCardHTML).join("")}</div>
    </section>`;
}

/* ---------- Events renderers ---------- */
function eventCtaHTML(c, cls = "btn-plum") {
  if (c.type === "wa") return `<a class="btn ${cls}" href="${waLink(c.text)}" target="_blank" rel="noopener">${esc(c.label)} ↗</a>`;
  if (c.type === "product") return `<a class="btn ${cls}" href="#/product/${c.id}">${esc(c.label)}</a>`;
  return `<a class="btn ${cls}" href="${c.href}">${esc(c.label)}</a>`;
}
const statusHTML = e => `<span class="status-pill ${e.status === "soon" ? "status-soon" : ""}">${e.status === "soon" ? "Coming soon" : "Available now"}</span>`;
const ownLink = (c, e) => c.href === `#/events/${e.slug}`;

function eventCardHTML(e) {
  const cta = e.ctas.find(c => !ownLink(c, e));
  return `<article class="event-card">
    <div class="event-status">${statusHTML(e)}</div>
    ${ph("images/" + e.img, e.title, "#E8C5CF", e.img)}
    <div class="event-body">
      <div class="post-meta"><span class="cat-pill">${esc(e.cat)}</span><span class="demo-pill">Sample</span></div>
      <h3><a href="#/events/${e.slug}">${esc(e.title)}</a></h3>
      <p class="event-when">🗓 ${esc(e.when)}</p>
      <p>${esc(e.short)}</p>
      <div class="event-foot">
        <a class="btn btn-outline" href="#/events/${e.slug}">View details</a>
        ${cta ? eventCtaHTML(cta) : ""}
      </div>
    </div>
  </article>`;
}

function promoHTML(e) {
  const cta = e.ctas.find(c => !ownLink(c, e));
  return `<div class="promo-feature">
    <div>
      <p class="eyebrow">Featured · ${esc(e.cat)}</p>
      <h2 class="h2">${esc(e.title)}</h2>
      <p>${esc(e.short)}</p>
      <ul class="event-facts"><li><b>When</b>${esc(e.when)}</li><li><b>Where</b>${esc(e.where)}</li></ul>
      <span class="cat-pill">Sample listing</span>
      <div class="btn-row">
        <a class="btn btn-plum" href="#/events/${e.slug}">View details</a>
        ${cta ? eventCtaHTML(cta, "btn-outline-light") : ""}
      </div>
    </div>
    ${ph("images/" + e.img, e.title, "#C18C9F", e.img)}
  </div>`;
}

function renderEvents() {
  const featured = EVENTS.find(e => e.featured);
  $("#eventsPromo").innerHTML = promoHTML(featured);
  $("#eventCats").innerHTML = EVENT_CATS.map(c => `<button class="chip chip-toggle" aria-pressed="${c === events.cat}" data-event-cat="${esc(c)}">${esc(c)}</button>`).join("");
  // The featured promo sits above the grid; it only joins the grid when its own category is selected
  const list = EVENTS.filter(e => events.cat === "All" ? !e.featured : e.cat === events.cat);
  $("#eventsGrid").innerHTML = list.map(eventCardHTML).join("");
  $("#eventsEmpty").hidden = list.length > 0;
}

function renderEvent(e) {
  const view = $("#eventView");
  if (!e) {
    view.innerHTML = `<div class="empty-state" style="margin:3rem 0"><p class="hand big">no such scoop 🫠</p><p>We couldn't find that event or promotion.</p><a class="btn btn-plum" href="#/events">See what's scooping</a></div>`;
    return;
  }
  const others = EVENTS.filter(x => x.slug !== e.slug).slice(0, 3);
  view.innerHTML = `
    <nav class="crumbs" aria-label="Breadcrumb" style="margin-top:1.5rem"><a href="#/home">Home</a><span>/</span><a href="#/events">What's Scooping?</a><span>/</span><span aria-current="page">${esc(e.title)}</span></nav>
    <a class="back-link" href="#/events">← All events &amp; promotions</a>
    <div class="event-detail">
      <div class="ph" style="--ph:#E8C5CF"><span class="ph-label">${esc(e.img)}</span><img src="images/${e.img}" alt="${esc(e.title)}"></div>
      <div>
        <div class="post-meta"><span class="cat-pill">${esc(e.cat)}</span>${statusHTML(e)}<span class="demo-pill">Sample listing</span></div>
        <h1 class="h1" style="margin:.6rem 0">${esc(e.title)}</h1>
        <p class="lead-dark">${esc(e.short)}</p>
        <div class="side-card">
          <ul class="event-facts" style="margin:0"><li><b>When</b>${esc(e.when)}</li><li><b>Where</b>${esc(e.where)}</li><li><b>Category</b>${esc(e.cat)}</li></ul>
        </div>
        <p style="margin-top:1rem">${esc(e.body)}</p>
        <p class="small muted">Details on this page are placeholders until confirmed by Dollop.</p>
        <div class="event-ctas">${e.ctas.filter(c => !ownLink(c, e)).map((c, i) => eventCtaHTML(c, i ? "btn-outline" : "btn-plum")).join("")}</div>
        ${shareBarHTML("events/" + e.slug, e.title).replace('class="share-bar"', 'class="share-bar" style="margin:1.4rem 0 0"')}
      </div>
    </div>
    ${e.products.length ? `<section class="section-tight" aria-labelledby="evShopH">
      <div class="section-head"><h2 class="h2" id="evShopH">In this ${e.cat === "Events & pop-ups" ? "event" : "collection"}</h2></div>
      <div class="grid grid-4">${e.products.map(getP).filter(Boolean).map(cardHTML).join("")}</div>
    </section>` : ""}
    <section class="section-tight" aria-labelledby="evMoreH" style="padding-bottom:4rem">
      <div class="section-head split"><h2 class="h2" id="evMoreH">More from What's Scooping?</h2><a class="link-arrow" href="#/events">See all →</a></div>
      <div class="event-grid">${others.map(eventCardHTML).join("")}</div>
    </section>`;
}

/* ---------- Home extras ---------- */
function renderHomeExtras() {
  const featured = EVENTS.find(e => e.featured);
  $("#homePromo").innerHTML = promoHTML(featured);
  $("#homeEvents").innerHTML = EVENTS.filter(e => !e.featured).slice(0, 3).map(eventCardHTML).join("");
  $("#homeJournal").innerHTML = ARTICLES.slice(0, 3).map(postCardHTML).join("");
  const recent = state.recent.map(getP).filter(Boolean);
  $("#recentStrip").hidden = !recent.length;
  $("#recentHome").innerHTML = recent.map(miniCardHTML).join("");
}

/* ---------- Recently viewed ---------- */
state.recent = store.get("dollop_recent", []).filter(id => getP(id));
function pushRecent(id) {
  state.recent = [id, ...state.recent.filter(x => x !== id)].slice(0, 8);
  store.set("dollop_recent", state.recent);
}

/* ---------- Favourites page ---------- */
function updateFavUI() {
  const n = state.favs.length, c = $("#favCount");
  if (!c) return;
  c.textContent = n; c.dataset.zero = n === 0;
  $("#favBtn").setAttribute("aria-label", `Favourites, ${n} saved`);
}
function renderFavourites() {
  const list = state.favs.map(getP).filter(Boolean);
  renderGrid($("#favGrid"), list);
  $("#favEmpty").hidden = list.length > 0;
  $("#favAddAll").hidden = !list.some(p => p.avail !== "soldout");
}

/* ---------- Reviews: sample + demo reviews stored on this device ---------- */
const REVIEW_DIST = [78, 16, 4, 1, 1]; // sample 5★→1★ split behind each product's listing rating
state.myReviews = store.get("dollop_reviews", {}); // { productId: [{ id, name, stars, title, text, date }] }

const localReviews = id => state.myReviews[id] || [];
function ratingOf(p) {
  const mine = localReviews(p.id);
  const count = p.reviews + mine.length;
  const sum = p.rating * p.reviews + mine.reduce((s, r) => s + r.stars, 0);
  return { avg: count ? Math.round((sum / count) * 10) / 10 : 0, count, mine: mine.length };
}
const starsHTML = (r, cls = "") => `<span class="stars ${cls}" style="--r:${r}" aria-hidden="true">★★★★★</span>`;
function ratingHTML(p, long = false) {
  const r = ratingOf(p);
  return `<span class="rating" role="img" aria-label="Rated ${r.avg.toFixed(1)} out of 5 from ${r.count} reviews">${starsHTML(r.avg)} ${r.avg.toFixed(1)} <span>(${r.count}${long ? " reviews" : ""})</span></span>`;
}
function starCounts(p) {
  const base = REVIEW_DIST.map(w => Math.round(w / 100 * p.reviews));
  localReviews(p.id).forEach(r => base[5 - r.stars]++);
  return base;
}
function myReviewHTML(r, pid, withProduct = false) {
  const p = getP(pid);
  return `<figure class="review review-mine">
    <div class="review-stars" role="img" aria-label="${r.stars} out of 5 stars">${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</div>
    ${r.title ? `<p class="review-title">${esc(r.title)}</p>` : ""}
    <blockquote class="review-text" style="margin:.5rem 0 .8rem">"${esc(r.text)}"</blockquote>
    <figcaption class="review-who">${esc(r.name)} <span>· ${new Date(r.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</span>
      ${withProduct && p ? `<div class="review-tag">On <a class="review-product" href="#/product/${p.id}">${esc(p.name)}</a></div>` : ""}
      <div class="review-tag">Demo review · saved only on this device</div>
      <div class="review-actions"><button type="button" class="btn-text" data-del-review="${pid}|${r.id}" style="min-height:36px">Delete my review</button></div>
    </figcaption>
  </figure>`;
}

function productReviewsHTML(p) {
  const r = ratingOf(p), counts = starCounts(p), total = counts.reduce((s, n) => s + n, 0) || 1;
  const samples = REVIEWS.filter(x => x.productId === p.id);
  const mine = localReviews(p.id).slice().reverse();
  const hasText = samples.length || mine.length;
  return `<section class="pd-reviews" id="reviews" aria-labelledby="pdRevH">
    <div class="rev-summary">
      <h2 class="h3" id="pdRevH">Ratings &amp; reviews</h2>
      <p class="score-big">${r.avg.toFixed(1)}</p>
      ${starsHTML(r.avg, "stars-lg")}
      <p class="small muted">${r.count} ratings: ${p.reviews} from sample listing data${r.mine ? ` + ${r.mine} demo review${r.mine === 1 ? "" : "s"} from this device` : ""}</p>
      <div class="bars">${counts.map((n, i) => { const w = Math.round(n / total * 100); return `<div class="bar"><span>${5 - i}★</span><i style="--w:${w}%"></i><span>${w}%</span></div>`; }).join("")}</div>
      <button type="button" class="btn btn-outline btn-sm" data-scroll-to="reviewForm">Write a review</button>
    </div>
    <div class="rev-list">
      ${hasText ? "" : `<div class="empty-state" style="padding:2rem 1rem"><p class="hand big">no written reviews yet</p><p>Tried ${esc(p.name)}? Be the first to say what you think.</p></div>`}
      ${mine.map(x => myReviewHTML(x, p.id)).join("")}
      ${samples.length ? `<p class="sample-note" style="margin:0">Sample reviews</p>${samples.map(reviewHTML).join("")}` : ""}
      <form class="form-card review-form" id="reviewForm" novalidate>
        <h3 class="h4">Write a review</h3>
        <p class="small muted">Demo feature: your review is saved only in this browser on this device. It isn't sent to Dollop or shown to other visitors.</p>
        <fieldset class="field" style="margin-top:.8rem">
          <legend>Your rating *</legend>
          <div class="star-pick" id="rvStars">
            ${[1, 2, 3, 4, 5].map(n => `<input type="radio" name="rvStars" id="rv${n}" value="${n}"><label for="rv${n}" title="${n} star${n > 1 ? "s" : ""}"><span class="sr-only">${n} star${n > 1 ? "s" : ""}</span><span aria-hidden="true">★</span></label>`).join("")}
            <span class="star-hint" id="rvHint" aria-hidden="true"></span>
          </div>
        </fieldset>
        <div class="form-grid">
          <label class="field"><span>Display name *</span><input type="text" id="rvName" maxlength="40" autocomplete="nickname" placeholder="e.g. Riya"></label>
          <label class="field"><span>Review title</span><input type="text" id="rvTitle" maxlength="70" placeholder="Optional"></label>
          <label class="field field-full"><span>Your review * <em class="hint">(at least 10 characters)</em></span><textarea id="rvText" rows="4" maxlength="600" placeholder="What did you love? Would you order it again?"></textarea></label>
        </div>
        <p class="form-error" id="rvError" role="alert" hidden></p>
        <button type="submit" class="btn btn-plum">Post demo review</button>
      </form>
    </div>
  </section>`;
}

function bindReviewForm(p) {
  const form = $("#reviewForm"); if (!form) return;
  const pick = $("#rvStars"), hint = $("#rvHint");
  const words = ["", "Not for me", "It was okay", "Good", "Really good", "Loved it!"];
  const show = v => { pick.dataset.val = v || ""; hint.textContent = words[v] || ""; };
  const checked = () => +($('input[name="rvStars"]:checked', pick)?.value || 0);
  $$('input[name="rvStars"]', pick).forEach(i => i.addEventListener("change", () => { show(+i.value); pick.classList.remove("invalid"); }));
  $$("label", pick).forEach((l, i) => {
    l.addEventListener("mouseenter", () => show(i + 1));
    l.addEventListener("mouseleave", () => show(checked()));
  });
  form.addEventListener("submit", e => {
    e.preventDefault();
    const stars = checked();
    const name = $("#rvName"), title = $("#rvTitle"), text = $("#rvText"), err = $("#rvError");
    const ok = markInvalid([[name, name.value.trim().length > 1], [text, text.value.trim().length >= 10]]);
    pick.classList.toggle("invalid", !stars);
    if (!stars || !ok) {
      err.hidden = false;
      err.textContent = !stars ? "Please choose a star rating." : "Please add your name and a review of at least 10 characters.";
      if (!stars) $("#rv1").focus();
      return;
    }
    const list = state.myReviews[p.id] || (state.myReviews[p.id] = []);
    list.push({ id: Date.now().toString(36), name: name.value.trim(), stars, title: title.value.trim(), text: text.value.trim(), date: Date.now() });
    store.set("dollop_reviews", state.myReviews);
    renderProduct(p);
    requestAnimationFrame(() => document.getElementById("reviews")?.scrollIntoView({ behavior: "smooth", block: "start" }));
    toast("Thanks! Your demo review is saved on this device ✦", false);
  });
}

function deleteReview(pid, rid) {
  state.myReviews[pid] = localReviews(pid).filter(r => r.id !== rid);
  if (!state.myReviews[pid].length) delete state.myReviews[pid];
  store.set("dollop_reviews", state.myReviews);
  toast("Your demo review was deleted", false);
  const { page, param } = currentRoute();
  if (page === "product" && param === pid) renderProduct(getP(pid));
  if (page === "reviews") renderAllReviews();
}

function renderAllReviews() {
  const sel = $("#revFilter");
  const current = sel.value || "all";
  sel.innerHTML = `<option value="all">All treats</option>` + PRODUCTS.map(p => `<option value="${p.id}">${esc(p.name)}</option>`).join("");
  sel.value = current;
  const pick = sel.value;
  const mine = [];
  Object.keys(state.myReviews).forEach(pid => localReviews(pid).forEach(r => { if (pick === "all" || pick === pid) mine.push({ r, pid }); }));
  mine.sort((a, b) => b.r.date - a.r.date);
  const samples = REVIEWS.filter(r => pick === "all" || r.productId === pick);
  const total = mine.length + samples.length;
  $("#allReviews").innerHTML = mine.map(x => myReviewHTML(x.r, x.pid, true)).join("") + samples.map(reviewHTML).join("");
  $("#revEmpty").hidden = total > 0;
  $("#revEmptyLink").href = pick === "all" ? "#/menu" : `#/product/${pick}`;
  const p = getP(pick);
  const reviewed = new Set([...REVIEWS.map(r => r.productId), ...Object.keys(state.myReviews)]).size;
  $("#revCount").textContent = p ? `${ratingOf(p).avg.toFixed(1)}★ from ${ratingOf(p).count} ratings · ${total} written review${total === 1 ? "" : "s"}`
    : `${total} written reviews across ${reviewed} treats`;
}

/* ---------- Demo checkout & payment (simulated, Razorpay-style) ---------- */
const PAY_METHODS = {
  upi: { label: "UPI", ic: "UPI", note: "Simulated UPI collect / QR" },
  card: { label: "Card", ic: "CARD", note: "Simulated test card, no details needed" },
  netbanking: { label: "Netbanking", ic: "BANK", note: "Simulated bank redirect" }
};
const pay = { method: "upi", stage: null, timer: null, notice: null, lastFocus: null };

function checkoutTotals(items) {
  const sub = items.reduce((s, i) => s + getP(i.id).sizes[i.size].price * i.qty, 0), fee = deliveryFee(sub);
  return { sub, fee, total: sub + fee };
}
function recapItemsHTML(items) {
  return `<ul class="recap-list">${items.map(i => {
    const p = getP(i.id), s = p.sizes[i.size];
    return `<li>${ph(imgPath(p), p.name, p.color, "")}<span><strong>${esc(p.name)}</strong><span class="small muted">${esc(s.label)} · ${esc(s.note)} × ${i.qty}</span></span><span><strong>${money(s.price * i.qty)}</strong></span></li>`;
  }).join("")}</ul>`;
}
function recapDetailsHTML(d) {
  return `<dl class="recap-details">
    <div><dt>Name</dt><dd>${esc(d.name)}</dd></div>
    <div><dt>Phone</dt><dd>${esc(d.phone)}</dd></div>
    ${d.email ? `<div><dt>Email</dt><dd>${esc(d.email)}</dd></div>` : ""}
    <div><dt>${d.pickup ? "Pick-up" : "Delivery"}</dt><dd>${niceDate(new Date(d.date + "T00:00"), true)} · ${esc(d.slot)}</dd></div>
    <div><dt>${d.pickup ? "From" : "Address"}</dt><dd>${d.pickup ? "Hatkesh, Mira Road" : esc(d.address)}</dd></div>
    ${d.notes ? `<div><dt>Notes</dt><dd>${esc(d.notes)}</dd></div>` : ""}
  </dl>`;
}
function totalsHTML(t) {
  return `<dl class="summary-lines">
    <div><dt>Subtotal</dt><dd>${money(t.sub)}</dd></div>
    <div><dt>Delivery <small>(free over ${money(FREE_DELIVERY_ABOVE)})</small></dt><dd>${t.fee ? money(t.fee) : "Free 🎉"}</dd></div>
    <div class="summary-total"><dt>Total</dt><dd>${money(t.total)}</dd></div>
  </dl>`;
}

function renderCheckout() {
  const view = $("#checkoutView");
  const d = store.get("dollop_checkout", null);
  if (!state.cart.length) {
    view.innerHTML = `<div class="empty-state"><p class="hand big">nothing to pay for… yet</p><p>Your cart is empty. Add a few treats first.</p><div class="chip-row center-row"><a href="#/menu" class="btn btn-plum">Browse the menu</a><a href="#/cart" class="btn btn-outline">Back to your order</a></div></div>`;
    return;
  }
  const minDate = isoDate(addDays(1));
  if (!d || !d.name || !d.date || d.date < minDate) {
    view.innerHTML = `<div class="empty-state"><p class="hand big">just one more step</p><p>Please add your ${d && d.date && d.date < minDate ? "new delivery date (orders need 24 hours)" : "delivery details"} before paying.</p><a href="#/cart" class="btn btn-plum">Add delivery details</a></div>`;
    return;
  }
  const t = checkoutTotals(state.cart);
  const n = pay.notice;
  view.innerHTML = `<div class="cart-layout">
    <div class="cart-main">
      ${n ? `<div class="pay-status ${n.type === "fail" ? "is-fail" : "is-warn"}" role="alert"><p>${esc(n.text)}</p><button type="button" class="btn btn-plum btn-sm" id="payRetry">Retry payment</button></div>` : ""}
      <div class="form-card">
        <h2 class="h3">Choose a payment method</h2>
        <p class="small muted">All options are simulated for demonstration. You won't be asked for card numbers, CVV, UPI PIN or bank passwords.</p>
        <div class="pay-methods" role="radiogroup" aria-label="Payment method">
          ${Object.entries(PAY_METHODS).map(([k, m]) => `<label class="pay-method"><input type="radio" name="payMethod" value="${k}" ${pay.method === k ? "checked" : ""}>
            <span><span class="pm-ic" aria-hidden="true">${m.ic}</span><strong>${m.label} <span class="demo-pill">Demo</span></strong><small>${m.note}</small></span></label>`).join("")}
        </div>
        <button class="btn btn-plum btn-lg btn-block" id="payNow">Pay ${money(t.total)} <span class="demo-pill" style="background:rgba(255,255,255,.18);color:inherit">Demo</span></button>
        <div class="or-line"><span>or order for real</span></div>
        <button class="btn btn-rasp btn-block" id="payWhatsApp">Place order on WhatsApp instead</button>
        <p class="small center muted" style="margin-top:.5rem">WhatsApp is how Dollop actually receives orders. We confirm, then you pay on UPI.</p>
      </div>
    </div>
    <aside class="cart-side">
      <div class="summary-card">
        <h2 class="h4">Order summary</h2>
        ${recapItemsHTML(state.cart)}
        ${totalsHTML(t)}
        <a class="link-arrow" href="#/cart">← Edit cart</a>
      </div>
      <div class="side-card">
        <h2 class="h4">${d.pickup ? "Pick-up" : "Delivery"} details</h2>
        ${recapDetailsHTML(d)}
        <a class="link-arrow" href="#/cart">Edit details</a>
      </div>
    </aside>
  </div>`;
  $$('input[name="payMethod"]', view).forEach(r => r.addEventListener("change", () => { pay.method = r.value; }));
  $("#payNow").addEventListener("click", openPayModal);
  $("#payRetry")?.addEventListener("click", openPayModal);
  $("#payWhatsApp").addEventListener("click", () => {
    state.lastOrder = { items: state.cart.map(i => ({ ...i })), date: Date.now() };
    store.set("dollop_last", state.lastOrder);
    openWhatsApp(orderMessage(state.cart, d));
    toast("Opening WhatsApp… your order is saved for quick reorder ♥", false);
  });
}

function openPayModal() {
  if (!state.cart.length) return;
  pay.lastFocus = document.activeElement;
  $("#payModal").hidden = false;
  document.body.classList.add("modal-open");
  renderPayStage("init");
  $(".pay-dialog").focus();
}

function closePayModal(silent = false) {
  const m = $("#payModal");
  if (!m || m.hidden) return;
  clearTimeout(pay.timer);
  m.hidden = true; pay.stage = null;
  document.body.classList.remove("modal-open");
  if (!silent && pay.lastFocus && document.contains(pay.lastFocus)) pay.lastFocus.focus();
}

function cancelPayment() {
  if (pay.stage === "processing") return; // can't cancel mid-processing (mirrors real gateways)
  const failed = pay.stage === "failed";
  closePayModal();
  pay.notice = { type: failed ? "fail" : "warn", text: failed ? "Demo payment failed. Nothing was charged and your cart is saved." : "Payment cancelled. Nothing was charged and your cart is saved." };
  if (currentRoute().page === "checkout") renderCheckout();
  toast(failed ? "Demo payment failed. Your cart is safe." : "Payment cancelled. Your cart is safe.", false);
}

function renderPayStage(stage) {
  pay.stage = stage;
  const body = $("#payBody"), t = checkoutTotals(state.cart), m = PAY_METHODS[pay.method];
  if (stage === "init") {
    const mock = pay.method === "upi"
      ? `<div class="mock-qr" role="img" aria-label="Sample QR pattern, not a real payment code"></div><p>Scan with any UPI app <span class="demo-pill">Not a real QR</span></p>`
      : pay.method === "card"
      ? `<div class="mock-card"><span>DEMO TEST CARD</span><b>•••• •••• •••• 1111</b><span>No real card details required</span></div>`
      : `<p><strong>Demo Bank</strong> · simulated redirect</p><p class="small muted">In a real checkout you'd be sent to your bank's site here.</p>`;
    body.innerHTML = `
      <p class="small muted">Paying with ${m.label} <span class="demo-pill">Test mode</span></p>
      <p class="pay-amount">${money(t.total)}</p>
      <div class="pay-mock">${mock}</div>
      <p class="small">Choose what happens next in this demonstration:</p>
      <button type="button" class="btn btn-plum" id="paySucceed">Simulate successful payment</button>
      <button type="button" class="btn btn-outline" id="payFail">Simulate failed payment</button>
      <button type="button" class="btn btn-ghost" data-pay-cancel>Cancel payment</button>`;
    $("#paySucceed").onclick = () => processPayment(true);
    $("#payFail").onclick = () => processPayment(false);
  } else if (stage === "processing") {
    body.innerHTML = `<div class="spinner" aria-hidden="true"></div><p class="pay-amount" style="font-size:1.3rem">Processing demo payment…</p><p class="small muted">Please don't close this window. (Nothing is actually being charged.)</p>`;
  } else if (stage === "failed") {
    body.innerHTML = `<div class="result-ic fail" aria-hidden="true">!</div>
      <p class="pay-amount" style="font-size:1.4rem">Payment failed</p>
      <p class="small">This is a simulated failure: the demo bank declined the test transaction. No money was charged and your cart is saved.</p>
      <button type="button" class="btn btn-plum" id="payRetryModal">Retry payment</button>
      <button type="button" class="btn btn-outline" id="payChange">Choose another method</button>
      <button type="button" class="btn btn-ghost" data-pay-cancel>Cancel</button>`;
    $("#payRetryModal").onclick = () => renderPayStage("init");
    $("#payChange").onclick = () => { cancelPayment(); $('input[name="payMethod"]:checked')?.focus(); };
  }
  $(".pay-close").disabled = stage === "processing";
  if (stage !== "init") $("button:not([disabled])", body)?.focus();
}

function processPayment(success) {
  renderPayStage("processing");
  const delay = matchMedia("(prefers-reduced-motion: reduce)").matches ? 600 : 1800;
  pay.timer = setTimeout(() => success ? completeDemoOrder() : renderPayStage("failed"), delay);
}

function completeDemoOrder() {
  const d = store.get("dollop_checkout", {});
  const items = state.cart.map(i => ({ ...i }));
  const t = checkoutTotals(items);
  const ref = "DLP-DEMO-" + Date.now().toString(36).toUpperCase().slice(-5) + Math.random().toString(36).slice(2, 4).toUpperCase();
  const order = { ref, items, ...t, details: d, method: PAY_METHODS[pay.method].label, date: Date.now(), status: "Demo payment successful" };
  store.set("dollop_demo_orders", [order, ...store.get("dollop_demo_orders", [])].slice(0, 10));
  state.lastOrder = { items, date: Date.now() };
  store.set("dollop_last", state.lastOrder);
  state.cart = []; saveCart();
  pay.notice = null;
  closePayModal(true);
  location.hash = `#/order/${ref}`;
  confetti(innerWidth / 2, innerHeight / 3, 36);
}

function renderOrder(ref) {
  const view = $("#orderView");
  const o = store.get("dollop_demo_orders", []).find(x => x.ref === ref);
  if (!o) {
    view.innerHTML = `<div class="empty-state" style="margin:3rem 0"><p class="hand big">order not found</p><p>We couldn't find that demo order on this device.</p><a class="btn btn-plum" href="#/menu">Continue shopping</a></div>`;
    return;
  }
  const d = o.details;
  view.innerHTML = `
    <div class="order-hero">
      <ol class="checkout-steps" aria-label="Checkout progress"><li class="done">Cart &amp; details</li><li class="done">Payment</li><li class="current">Confirmation</li></ol>
      <div class="result-ic ok" aria-hidden="true">✓</div>
      <p class="eyebrow">Demo payment successful</p>
      <h1 class="h1">Thank you, ${esc(d.name.split(" ")[0])}!</h1>
      <p style="margin:0">Demo order reference</p>
      <span class="order-ref">${esc(o.ref)}</span>
      <p class="demo-banner" style="text-align:left">This was a simulated payment. <strong>No money was charged and Dollop has not received this order.</strong> To place it for real, send it to Dollop on WhatsApp below.</p>
    </div>
    <div class="order-grid" style="padding-bottom:4rem">
      <div class="summary-card">
        <h2 class="h4">Order summary</h2>
        ${recapItemsHTML(o.items)}
        ${totalsHTML(o)}
        <dl class="recap-details">
          <div><dt>Payment</dt><dd>${esc(o.method)} · <span class="demo-pill">Paid (demo)</span></dd></div>
          <div><dt>Status</dt><dd>${esc(o.status)}</dd></div>
          <div><dt>Placed</dt><dd>${new Date(o.date).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</dd></div>
        </dl>
      </div>
      <div class="cart-side" style="position:static">
        <div class="side-card">
          <h2 class="h4">${d.pickup ? "Pick-up" : "Delivery"}</h2>
          ${recapDetailsHTML(d)}
        </div>
        <a class="btn btn-rasp btn-block" target="_blank" rel="noopener" href="${waLink(orderMessage(o.items, d, `Hi Dollop! 🍨 I'd like to place this order (website demo ref ${o.ref}):`))}">Send this order to Dollop on WhatsApp</a>
        <a class="btn btn-plum btn-block" href="#/menu">Continue shopping</a>
      </div>
    </div>`;
}

/* ---------- Fulfilment toggle (delivery / pick-up) kept in sync with the existing slot select ---------- */
function syncFulfil(from) {
  const slot = $("#oSlot"), pickupRadio = $('input[name="fulfil"][value="pickup"]');
  if (from === "radio") {
    if (pickupRadio.checked) slot.value = "Self pick-up";
    else if (slot.value === "Self pick-up") slot.value = "3 PM – 6 PM";
  } else {
    pickupRadio.checked = slot.value === "Self pick-up";
    $('input[name="fulfil"][value="delivery"]').checked = !pickupRadio.checked;
  }
  const pickup = slot.value === "Self pick-up";
  $("#oAddressField").hidden = pickup;
  $("#oAddress").required = !pickup;
}

function prefillCheckoutForm() {
  const d = store.get("dollop_checkout", null);
  if (!d) return;
  $("#oName").value = d.name || ""; $("#oPhone").value = d.phone || ""; $("#oEmail").value = d.email || "";
  $("#oAddress").value = d.address || ""; $("#oNotes").value = d.notes || "";
  if (d.slot) $("#oSlot").value = d.slot;
  if (d.date && d.date >= isoDate(addDays(1))) $("#oDate").value = d.date;
  syncFulfil("slot");
}

/* ---------- Wiring ---------- */
function setupEnhancements() {
  prefillCheckoutForm();
  $("#oFulfil").addEventListener("change", () => syncFulfil("radio"));
  $("#oSlot").addEventListener("change", () => syncFulfil("slot"));
  $("#payOnline").addEventListener("click", () => {
    if (!state.cart.length) return;
    if (validateCheckout()) { pay.notice = null; location.hash = "#/checkout"; }
  });

  document.addEventListener("click", e => {
    const t = e.target;
    const share = t.closest("[data-share]");
    if (share) { e.preventDefault(); handleShare(share); return; }
    const del = t.closest("[data-del-review]");
    if (del) { const [pid, rid] = del.dataset.delReview.split("|"); deleteReview(pid, rid); return; }
    const jc = t.closest("[data-journal-cat]");
    if (jc) { journal.cat = jc.dataset.journalCat; renderJournal(); return; }
    const ec = t.closest("[data-event-cat]");
    if (ec) { events.cat = ec.dataset.eventCat === "all" ? "All" : ec.dataset.eventCat; renderEvents(); return; }
    if (t.closest("[data-pay-cancel]")) { cancelPayment(); return; }
  });

  $("#revFilter").addEventListener("change", renderAllReviews);
  $("#recentClear").addEventListener("click", () => { state.recent = []; store.set("dollop_recent", []); renderHomeExtras(); toast("Recently viewed cleared", false); });
  $("#favAddAll").addEventListener("click", e => {
    const avail = state.favs.map(getP).filter(p => p && p.avail !== "soldout");
    avail.forEach(p => addToCart(p.id, 0, 1));
    toast(`Added ${avail.length} favourite${avail.length === 1 ? "" : "s"} to your order ✦`);
    const r = e.currentTarget.getBoundingClientRect(); confetti(r.left + r.width / 2, r.top, 20);
  });

  // Payment dialog: Escape cancels, Tab stays inside the dialog
  document.addEventListener("keydown", e => {
    if ($("#payModal").hidden) return;
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); cancelPayment(); return; }
    if (e.key !== "Tab") return;
    const f = $$("button:not([disabled]), a[href], input", $(".pay-dialog")).filter(x => x.offsetParent !== null);
    if (!f.length) { e.preventDefault(); return; }
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === $(".pay-dialog"))) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  // Keep this tab in sync if cart / favourites / reviews change in another tab
  window.addEventListener("storage", e => {
    if (!["dollop_cart", "dollop_favs", "dollop_reviews"].includes(e.key)) return;
    state.cart = store.get("dollop_cart", []); state.favs = store.get("dollop_favs", []); state.myReviews = store.get("dollop_reviews", {});
    updateCartUI();
  });
  updateFavUI();
}
