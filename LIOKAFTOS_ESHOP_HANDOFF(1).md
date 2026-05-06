# LIOKAFTOS HAIR STUDIO — E-SHOP DESIGN HANDOFF
> Source of truth για νέο chat. Διάβασε πλήρως πριν αγγίξεις οτιδήποτε.

---

## BRAND DNA (ΙΕΡΟΣ ΚΑΝΟΝΑΣ)

| Token | Value | Σημείωση |
|-------|-------|----------|
| Background | `#000000` | Pure black, ποτέ gray |
| Surface 1 | `#0a0a0a` (`--s1`) | Cards, header |
| Surface 2 | `#111111` (`--s2`) | Inputs, elevated surfaces |
| Orange primary | `#E8660A` (`--orange`) | ΙΕΡΟΣ — δεν αλλάζει ποτέ |
| Orange border | `rgba(232,102,10,.22)` (`--ob`) | |
| Orange dim bg | `rgba(232,102,10,.07)` (`--od`) | |
| Text primary | `#f0f0f0` | |
| Text secondary | `#888` | |
| Text muted | `#444` | |
| Border | `rgba(255,255,255,.07)` | |

**Fonts:** `Barlow Condensed` (display/headings, weight 700-800) + `Barlow` (body)  
**Border radius:** ΜΗΔΕΝ παντού — zero-radius είναι brand rule  
**Geometric motif:** Διαγώνιες γραμμές, triangles — χρησιμοποιούνται με μέτρο  

---

## LOGO ASSETS

Τα assets είναι PNG με διαφανές background, white/orange:

| File | Χρήση |
|------|-------|
| `Logo_Mark.png` | Orange triangles mark — το κύριο σύμβολο |
| `LIOKAFTOS.png` | Wordmark — white text |
| `HAIR_STUDIO.png` | Subtitle wordmark — white text |

**Header:** Mark (αριστερά) + LIOKAFTOS + HAIR STUDIO (δεξιά, stacked), aligned ίδιο ύψος  
**Hero:** Mark + wordmarks κεντραρισμένα πάνω στη φωτογραφία, με λεπτή orange γραμμή κάτω

---

## ΑΡΧΙΤΕΚΤΟΝΙΚΗ SITE

### Prototype file
`liokaftos-eshop-v3.html` — single HTML file, ~1.9MB λόγω embedded base64 images  
Production: Next.js + headless CMS (Φώτης / Codex)

### Views (SPA routing μέσω `nav()` function)

| View ID | Σελίδα | Trigger |
|---------|--------|---------|
| `home` | Homepage | Default |
| `shop` | Product listing | Brand filter tabs |
| `product` | Product detail | Click σε product card |
| `cart-page` | Καλάθι (full page) | "Δείτε καλάθι" από drawer |
| `checkout` | Single-page checkout | Από cart page |
| `confirm` | Order confirmation | Μετά checkout submit |
| `contact` | Επικοινωνία | Footer / menu |
| `returns` | Πολιτική Επιστροφών | Footer / menu |
| `terms` | Όροι Χρήσης | Footer / menu |

### Navigation function
```js
function nav(page) {
  // Removes 'active' from all .view elements
  // Adds 'active' to #view-{page}
  // Calls renderCartPage() / renderShop() / updateCheckoutTotals() as needed
  // ONLY ONE nav() function — never wrap/override it (causes recursion)
}
```
**CRITICAL:** Ποτέ μην φτιάξεις δεύτερο `function nav()` ή `var _origNav = nav` — προκαλεί infinite recursion σε mobile.

---

## STRUCTURE ΑΝΑ ΣΕΛΙΔΑ

### HOME
1. **Header** (sticky, 60px) — logo left, search + cart + hamburger right
2. **Hero** (85dvh) — studio photo + logo stamp πάνω + headline κάτω + 2 CTAs
3. **Trust strip** — 3 icons (Ποιότητα / Αποστολή / Γνησιότητα)
4. **Category tiles** — 2×2 grid (Ψαλίδια / Styling / Περιποίηση / Αξεσουάρ), κλικ → shop με filter
5. **Featured** — 4 product cards (2-col grid)
6. **Deals carousel** — swipe-only (ΟΧΙ auto-rotate), 4 κάρτες με left accent bar
7. **Bee Keeper editorial** — brand section με φωτό studio
8. **Footer** — logo + nav links + copyright

### SHOP
- Sticky brand filter bar: Όλα / Bee Keeper / Mizutani / Poppin Yang / Styling / Αξεσουάρ
- 2-col product grid, live filter
- `filterBrand(name)` → updates tabs + re-renders grid

### PRODUCT DETAIL
- Full-width image carousel (dots indicator)
- Brand label, name, price, description, specs table
- Variant selector (sizes)
- Sticky bottom bar: qty +/− + "ΠΡΟΣΘΗΚΗ ΣΤΟ ΚΑΛΑΘΙ"

### CART (drawer + full page)
- **Drawer:** slide-in from right, mini summary, "Δείτε καλάθι" + "Ολοκλήρωση"
- **Full page:** items με qty controls, subtotal, shipping calc (δωρεάν ≥80€)

### CHECKOUT (single-page, Fireblood-style)
Δομή από πάνω:
1. Order summary collapsible + discount code field
2. Επικοινωνία (email + newsletter checkbox)
3. Διεύθυνση αποστολής (με toggle "διαφορετική διεύθυνση")
4. Σημειώσεις παραγγελίας (optional)
5. Τρόπος αποστολής (Courier 3.50€ / Παραλαβή 0€)
6. Τρόπος πληρωμής (tabs: Κάρτα / Τράπεζα / Αντικαταβολή)
7. Totals block
8. Legal note + Privacy link
9. CTA "ΟΛΟΚΛΗΡΩΣΗ" (πορτοκαλί, 52px)
10. SSL secure badge + card logos

---

## PRODUCT DATA STRUCTURE

```js
{
  id: Number,
  brand: String,      // 'Bee Keeper' | 'Mizutani' | 'Poppin Yang' | 'Styling' | 'Αξεσουάρ'
  cat: String,        // 'Ψαλίδια' | 'Styling' | 'Περιποίηση' | 'Αξεσουάρ'
  name: String,
  sub: String,        // subtitle/tagline
  price: Number,      // EUR
  badge: String|undefined,  // 'NEW' | 'TOP SELLER' | 'PREMIUM' κλπ
  desc: String,
  specs: [[key, val], ...],
  variants: [String], // π.χ. ['5.5"', '6.0"', '6.5"']
  color: String,      // hex — background του SVG placeholder
  icon: String,       // single char για SVG fallback
}
```

**Τρέχοντα προϊόντα:** 12 items — Bee Keeper (×4), Mizutani (×2), Poppin Yang (×3), Styling (×1), Αξεσουάρ (×2)

**Εικόνες:** Προς το παρόν stock photos embedded ως base64. Production → real product photos από Νίκο (shoot με κινητό σε λευκό/μαύρο φόντο).

---

## CSS DESIGN TOKENS

```css
:root {
  --bg:     #000;
  --s1:     #0a0a0a;
  --s2:     #111;
  --s3:     #1a1a1a;
  --orange: #E8660A;
  --ob:     rgba(232,102,10,.22);
  --od:     rgba(232,102,10,.07);
  --txt:    #f0f0f0;
  --txt2:   #888;
  --txt3:   #444;
  --border: rgba(255,255,255,.07);
  --borderlt: rgba(255,255,255,.12);
  --fn-d: 'Barlow Condensed', sans-serif;
  --fn-b: 'Barlow', sans-serif;
}
```

---

## KEY JAVASCRIPT FUNCTIONS

```js
nav(page)              // SPA routing — ΜΟΝΑΔΙΚΗ, ποτέ override
renderHomeGrid()       // Renders 4 featured products
renderShop()           // Renders brand tabs + filtered grid
filterBrand(brand)     // Sets currentBrand + calls renderShop()
openProduct(id)        // Opens product detail view
addToCart()            // Adds currentProduct × currentQty to cart
quickAdd(id)           // Adds 1 unit without opening detail
updateCart()           // Updates badge + drawer content
renderCartPage()       // Renders full cart page
updateCheckoutTotals() // Updates all totals in checkout
toggleCart()           // Opens/closes cart drawer
openMenu() / closeMenu()
openSearch() / closeSearch()
renderSearch()         // Live search in overlay
selectShip(el, cost)   // Shipping method selection in checkout
selectPayTab(el, type) // Payment tab selection
```

---

## ΤΙ ΕΧΕΙ ΓΙΝΕΙ — ΤΙ ΜΕΝΕΙ

### ✅ Ολοκληρωμένο
- Homepage με hero, category tiles, featured, deals carousel, editorial
- Shop με brand filters, 2-col grid, live search
- Product detail με specs, variants, sticky add-to-cart
- Cart drawer + full cart page με qty controls
- Single-page checkout (Fireblood-style)
- Order confirmation page
- Επικοινωνία, Πολιτική Επιστροφών, Όροι Χρήσης
- 7 design improvements (typography, cards, buttons, hero, trust strip, footer)
- Mobile-first responsive
- Grain overlay, zero border-radius, brand DNA

### 🔜 Επόμενα βήματα (κατά προτεραιότητα)
1. **Add-to-cart popup** — impactful animation όταν προστίθεται προϊόν (συμφωνημένο, δεν υλοποιήθηκε ακόμα)
2. **Hero photo** — αντικατάσταση με πραγματική φωτογραφία studio
3. **Product photos** — πραγματικές φωτογραφίες από Νίκο
4. **Desktop layout** — responsive breakpoints για ≥768px (desktop nav, 3-4 col grid)
5. **Handoff σε Φώτη** — μετατροπή σε Next.js, backend integration

### 💡 Design decisions που έχουν παγωθεί
- Hero space: **μένει ως hero photo** — δεν γεμίζει με extra content
- Carousel: **swipe-only, ΟΧΙ auto-rotate** — καλύτερο conversion
- Theme: **Nero only** (dark) για το e-shop — καμία light mode
- Triangles/geometric: **minimal** — μόνο ως subtle accents, όχι dominant

---

## ΠΛΗΡΟΦΟΡΙΕΣ STUDIO

```
Νίκος Λιόκαυτος — LIOKAFTOS Hair Studio
Διεύθυνση: Αγωνιστών Στρατοπέδου Χαϊδαρίου 87-89, Χαϊδάρι 124 61
Τηλ: 210 532 6096
Email: info@liokaftos.gr
Instagram: @liokaftos_hairstudio
Ώρες: Δε-Πα 09:00-20:00 / Σα 09:00-17:00
```

---

## WORKFLOW

Claude builds HTML prototype → screenshots → client review (Νίκος, ελληνικά) →  
Nick (intermediary) → verbal feedback → Claude iterates → values baked in  
→ handoff MD → Φώτης implements σε Next.js via Codex

**Σχέση με app:** Το e-shop είναι standalone site (π.χ. `shop.liokaftos.gr`).  
Το app κάνει redirect εδώ. Κοινό brand DNA αλλά ανεξάρτητος codebase.
