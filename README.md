# Dollop Icecreams & Bake House: website (2026 refresh)

A static, single-page website (HTML + CSS + vanilla JavaScript, no build step, no dependencies).
This version builds on the original. The same architecture, files, product data, images, logo, fonts, WhatsApp ordering and hash routing are kept.

## Run it locally

Any static file server works. From inside this folder:

```
npx serve .            # Node.js
python -m http.server  # Python 3
```

Then open the printed address (for example http://localhost:3000).
You can also double-click `index.html`. Everything works from `file://`, but shared links will then point to a local file path.

## What changed

### Visual refresh: Blackberry & Berry Cream
- The original CSS token names were kept and remapped to the new palette. Every existing component picks it up automatically: yellow, mint and olive accents become berry cream, lilac and velvet; text becomes deep plum; the background becomes vanilla ivory.
- Four gradients are used selectively: hero (primary), deep purple (Our Story / Explore heroes, plum banners), berry-purple (featured promotions), soft berry cream (Journal, Events, quiz, pre-order section, other light heroes).
- Refined shadows, borders, buttons, badges, chips, forms and the footer. Partial-fill star ratings, redesigned empty states, and a subtle dot texture on the page background.
- New styles live in section 16 at the end of `style.css`. Original rules are still in place above it.

### New pages and features (all on the existing hash router)
| Route | What it is |
|---|---|
| `#/journal`, `#/journal/<slug>` | The Dollop Journal: 6 sample articles, category filter, read time, related articles, product recommendations, sharing (WhatsApp, Facebook, Instagram copy-link, copy link, native share where supported) |
| `#/events`, `#/events/<slug>` | What's Scooping?: featured promotion, 7 sample listings, category filter, detail pages, CTAs to products, WhatsApp enquiry, contact and party pages |
| `#/reviews` | All reviews, filterable by product |
| `#/favourites` | Dedicated favourites page with "Add all to order" (header ♥ shows the count) |
| `#/checkout` | Demo (simulated, Razorpay-style) payment: UPI, card or netbanking, with success, failure, cancel and retry |
| `#/order/<ref>` | Demo order confirmation with reference, summary and a "Send this order on WhatsApp" button |
| `#/faq` | Full FAQ (ordering, delivery, storage, custom orders, payment, contact) |
| unknown routes | 404 page (previously these fell back to the homepage silently) |

### Improvements to existing features
- **Ratings & reviews:** the existing `rating` / `reviews` values on each product are kept. The site adds a review form (1–5 stars, name, optional title, text, with validation) and stores those reviews in `localStorage`. Averages, counts and star bars now update from real data. Sample reviews are now linked to products by `productId` (they used to be matched by first word, which showed unrelated reviews). Products without written reviews show an empty state.
- **Cart:** adds a delivery / pick-up toggle (kept in sync with the existing time-slot select), an optional email, and a "Pay online (Demo)" option. **WhatsApp ordering is unchanged** and still the main way to order. Details are remembered for next time.
- **Quiz:** the result is saved, recommends matching products (by shared flavour moods), shows "Last time you were…", and marks "your match" on the homepage personalities.
- **Recently viewed:** shown on the homepage and on product pages.
- **Product pages:** related products are ranked by shared moods and rating.
- **Homepage:** adds Recently viewed, What's Scooping? and Journal previews. All original sections are kept.
- **Navigation:** adds Events and Journal to the header, mobile menu and footer. The header is compacted on mid-size screens.
- **Fixes:** mobile overflow on Our Story, Cart, Checkout and the Party form at 320 px. Invalid routes now show a 404 page.

### Structural changes (and why)
- `script.js`: `placeOrder()` was split into `validateCheckout()` and `orderMessage()`, so the demo checkout and the confirmation page can reuse exactly the same validation, 24-hour rule and WhatsApp message. The WhatsApp message is the same as before, plus an email line when one is given.
- `script.js`: `router()` now maps `journal/<slug>` and `events/<slug>` to detail views and sends unknown routes to `not-found`.
- `script.js`: `REVIEWS` entries gained a `productId` field. No product IDs, names, prices or descriptions were changed.
- New `localStorage` keys: `dollop_reviews`, `dollop_recent`, `dollop_quiz`, `dollop_checkout`, `dollop_demo_orders`. The existing keys (`dollop_cart`, `dollop_favs`, `dollop_last`) are unchanged and stay compatible.

## Testing checklist (what was tested in a browser)
- [x] All 26 routes render (including bad product, article, event and order IDs and unknown routes), with the correct page titles
- [x] Browser back/forward and refreshing on any route keep the right page
- [x] Add to cart, quantity +/−, totals (e.g. 2×₹249 + ₹299 = ₹797 + ₹40 delivery = ₹837)
- [x] Checkout validation (empty fields, bad email, 24-hour date) and the pick-up toggle hiding the address
- [x] WhatsApp order opens with the full pre-filled message
- [x] Demo payment: cancel (cart kept), fail, retry, success, confirmation page (survives a refresh), cart cleared after success
- [x] Escape closes the payment dialog; focus stays inside the dialog
- [x] Review form validation, submit, rating/count update, persistence after reload, delete
- [x] Reviews page filter and its empty state
- [x] Favourites page, its empty state, "Add all" (skips sold-out items), header count
- [x] Quiz → result, recommendations, saved result, "your match" on the homepage
- [x] Events category filter and its empty state; journal category filter
- [x] Share buttons: WhatsApp and Facebook URLs point to the correct article; Copy link works
- [x] No horizontal overflow at 320, 375, 390, 768 and 1024 px on every page
- [x] No JavaScript errors in the console (the only 404s are the optional `-2/-3.png` gallery photos, which the original code hides when missing)

Not verified: real-device touch testing, screen-reader testing, native share sheets on phones, Facebook link previews (these need a public URL), and 1440 px (checked at 1024 px; the layout uses a max 1200 px container).

## Limitations and sample content to replace before launch
- **Payment is a simulation.** No real money moves, and orders are not sent to Dollop. Real Razorpay needs a backend to create orders and verify signatures, so it can't be done safely in a frontend-only site. Never put API secrets in `script.js`.
- **Reviews you write are demo data**, stored only in that browser. They aren't shared between visitors or devices. A real review system needs a backend.
- **Journal articles, events, dates, locations and offers are samples.** They're labelled on the site, and none of them invents dates, discounts or partnerships. Replace them in the `ARTICLES` and `EVENTS` arrays in `script.js`.
- Prices, kitchen hours, the bulk advance-payment policy and order-change policy are still marked as sample / to be confirmed (unchanged from the original).
- `ZOMATO_URL` in `script.js` is still a placeholder (unchanged from the original).
- The delivery fee is still added for self pick-up orders. This is the original pricing logic, left unchanged on purpose; please confirm the rule you want.
- **Performance:** the original PNG photos are 1.3–2.5 MB each (about 50 MB in total). They're unchanged, as requested. Converting them to WebP or compressed JPG at around 1200 px would make the site load much faster. Keep the same file names, or update `imgPath()`.
- The homepage rating badges (5.0 local listing, 4.0 Zomato) are unchanged from the original.
