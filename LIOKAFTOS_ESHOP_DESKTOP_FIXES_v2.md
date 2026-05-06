# LIOKAFTOS E-SHOP — Desktop Fix Handoff v2
> Δώσε αυτό στο Codex. Διάβασε πλήρως πριν αγγίξεις κώδικα.
> Αρχείο στόχος: `liokaftos-eshop-v3.html` — single-file SPA, ~5MB.

---

## ΚΑΝΟΝΕΣ (ΑΜΕΤΑΒΛΗΤΟΙ)

- ΜΗΔΕΝ border-radius παντού
- ΠΟΤΕ μην αλλάξεις: `nav()`, `updateCheckoutTotals()`, `selectShip()`, `selectPayTab()`, `renderShop()`, `filterBrand()`
- ΜΟΝΗ `nav()` function — ποτέ override/wrap
- Mobile-first — desktop μέσω `@media (min-width: 768px)` / `(min-width: 1024px)`
- Orange: αποκλειστικά `#E8660A`
- Fonts: `Barlow Condensed` (display) + `Barlow` (body)

---

## FIX 1 — Brands Dropdown: Hover Gap Bug

**Πρόβλημα:** Το dropdown κλείνει πριν ο χρήστης φτάσει σε επιλογή — υπάρχει gap μεταξύ nav link και dropdown που "σπάει" το hover state.

**Fix:**

```css
/* Γεφυρώνουμε το gap με padding + negative margin */
.nav-dropdown {
  position: absolute;
  top: 100%;
  left: 0;
  padding-top: 8px;        /* ← κλειδί: γεφυρώνει το κενό */
  margin-top: -8px;        /* ← ώστε να μην αλλάξει visual position */
  min-width: 180px;
  background: var(--s1);
  border: 1px solid rgba(255,255,255,.08);
  z-index: 1000;
  opacity: 0;
  pointer-events: none;
  transition: opacity 150ms ease;
}

.nav-brands:hover .nav-dropdown,
.nav-dropdown:hover {
  opacity: 1;
  pointer-events: all;
}
```

**Αν το dropdown τρέχει με JS (mouseenter/mouseleave):** Πρόσθεσε `delay` 120ms στο mouseleave ώστε ο χρήστης να έχει χρόνο να φτάσει στο menu:

```js
let dropdownTimeout;
navBrandsEl.addEventListener('mouseleave', () => {
  dropdownTimeout = setTimeout(() => closeDropdown(), 120);
});
dropdownEl.addEventListener('mouseenter', () => {
  clearTimeout(dropdownTimeout);
});
dropdownEl.addEventListener('mouseleave', () => {
  closeDropdown();
});
```

**Validation:** Hover στο "BRANDS" → κινήσου αργά προς τα κάτω → το dropdown παραμένει ανοιχτό → μπορείς να κλικάρεις οποιαδήποτε επιλογή.

---

## FIX 2 — "ΠΡΟΣΘΗΚΗ +" Buttons: Conversion Redesign

**Πρόβλημα:** Τα κουμπιά εμφανίζονται σαν flat orange bar — δεν φαίνονται κλικάρισμα, δεν έχουν ορατό hover state, το κείμενο χάνεται.

**Νέο design:**

```css
/* Αντικατάσταση του υπάρχοντος .pc-btn ή .add-btn style */
.pc-btn,
.product-add-btn,
button[onclick*="quickAdd"],
button[onclick*="addToCart"] {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  width: 100%;
  padding: 13px 20px;
  
  background: transparent;
  border: 1px solid var(--ob);           /* orange border, όχι fill */
  color: var(--orange);
  
  font-family: var(--fn-d);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 2px;
  text-transform: uppercase;
  
  cursor: pointer;
  transition: background 180ms ease, border-color 180ms ease, color 180ms ease;
  position: relative;
  overflow: hidden;
}

/* Hover: fill orange, text white */
.pc-btn:hover,
.product-add-btn:hover,
button[onclick*="quickAdd"]:hover,
button[onclick*="addToCart"]:hover {
  background: var(--orange);
  border-color: var(--orange);
  color: #ffffff;
}

/* Active press feedback */
.pc-btn:active,
.product-add-btn:active {
  transform: scale(0.98);
  transition: transform 80ms ease;
}
```

**Το "+" icon:** Αντικατάστησε το plain "+" με SVG για consistency:

```html
<!-- Μέσα στο κουμπί, πριν το text -->
<svg width="14" height="14" viewBox="0 0 14 14" fill="none" style="flex-shrink:0">
  <line x1="7" y1="1" x2="7" y2="13" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/>
  <line x1="1" y1="7" x2="13" y2="7" stroke="currentColor" stroke-width="1.5" stroke-linecap="square"/>
</svg>
ΠΡΟΣΘΗΚΗ
```

**Validation:** 
- Default: outline orange button, text orange
- Hover: solid orange fill, text white — αμέσως ορατή αλλαγή
- Active: slight scale down
- Mobile (375px): ίδιο behavior, touch-friendly height (min 48px)

---

## FIX 3 — Product Images: White Background Removal

**Πρόβλημα:** Τα product photos/SVG placeholders έχουν λευκό background που "σπάει" το dark theme.

**Fix — CSS μόνο, χωρίς αλλαγή HTML:**

```css
/* Image wrap container */
.pc-img-wrap,
.product-img-wrap {
  background: var(--s1);           /* dark, όχι λευκό */
  position: relative;
  overflow: hidden;
}

/* Τα ίδια τα images */
.pc-img-wrap img,
.pc-img-inner img,
.product-img-wrap img {
  mix-blend-mode: multiply;        /* ← αφαιρεί το λευκό background των PNG */
  background: transparent;
  display: block;
  width: 100%;
}
```

**Σημείωση `mix-blend-mode: multiply`:** Λειτουργεί αν τα images έχουν λευκό background (όχι transparent). Αφαιρεί το λευκό οπτικά — το προϊόν "αιωρείται" πάνω στο dark surface. Test σε Chrome + Safari.

**Αν το mix-blend-mode δεν δουλεύει (π.χ. SVG placeholders):**

```css
.pc-img-inner {
  background: var(--s2);
  padding: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.pc-img-inner svg,
.pc-img-inner img {
  max-width: 160px;
  max-height: 160px;
  width: auto;
  height: auto;
  filter: brightness(0.9);
}
```

**Desktop override (≥768px):**

```css
@media (min-width: 768px) {
  .pc-img-wrap {
    max-height: 260px;
  }
  .pc-img-inner {
    padding: 20px;
  }
  .pc-img-inner img,
  .pc-img-inner svg {
    max-width: 200px;
    max-height: 200px;
    margin: 0 auto;
  }
}
```

---

## FIX 4 — Logo: Size & Weight στο Header

**Πρόβλημα:** Το logo είναι πολύ μικρό σε desktop — χάνει brand authority.

**Fix:**

```css
/* Mobile: υπάρχον size (μην αλλάξεις) */
.header-logo,
.logo-wrap {
  display: flex;
  align-items: center;
  gap: 10px;
}

/* Desktop */
@media (min-width: 1024px) {
  .logo-mark,
  .logo-wrap img:first-child,
  .header-logo svg {
    width: 44px;      /* από ~24px */
    height: 44px;
  }
  
  .logo-wordmark,
  .logo-wrap img:last-child {
    height: 22px;     /* από ~14px */
    width: auto;
  }

  .header-logo {
    gap: 12px;
  }
}
```

**Αν το logo είναι inline SVG:** Πρόσθεσε στο header style σε desktop:

```css
@media (min-width: 1024px) {
  header .logo svg,
  header .logo-container {
    transform: scale(1.35);
    transform-origin: left center;
  }
}
```

---

## FIX 5 — Deals Carousel: Χρώματα

**Πρόβλημα:** Τα carousel cards (μωβ, πράσινο, μπλε) είναι ξένα με το brand — αλλάζουν ξαφνικά τον χαρακτήρα του site.

**Fix:** Αντικατάσταση όλων των colored card backgrounds με brand palette:

```css
/* Αντικατάστησε οποιοδήποτε hardcoded χρώμα σε deal cards */
.deal-card,
.promo-card,
.carousel-card {
  background: var(--s1) !important;
  border-left: 3px solid var(--orange);
  border-top: 1px solid rgba(255,255,255,.06);
  border-right: 1px solid rgba(255,255,255,.06);
  border-bottom: 1px solid rgba(255,255,255,.06);
}

/* Badges (ΕΚΠΤΩΣΗ, NEW ARRIVAL κτλ) — μένουν orange */
.deal-badge,
.promo-badge {
  background: var(--orange);
  color: #fff;
  font-family: var(--fn-d);
  font-weight: 700;
  font-size: 11px;
  letter-spacing: 1.5px;
  padding: 3px 8px;
}

/* Αν τα χρώματα είναι inline style στο HTML, αντικατάστησέ τα: */
/* background: #3a1f7a → var(--s1) */
/* background: #1a4a2a → var(--s1) */
/* background: #1a2a4a → var(--s1) */
/* background: #4a2a1a → var(--s1) */
```

---

## FIX 6 — Footer: Desktop Layout

**Πρόβλημα:** Τα footer links είναι stacked vertically σαν mobile menu — σε desktop δείχνει αδειανό και ημιτελές.

**Fix:**

```css
@media (min-width: 1024px) {
  footer .footer-inner,
  footer > div {
    display: grid;
    grid-template-columns: 200px 1fr;
    gap: 60px;
    align-items: start;
    max-width: 1200px;
    margin: 0 auto;
    padding: 48px 48px 32px;
  }

  /* Logo col: αριστερά */
  footer .footer-logo-col {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  /* Links col: horizontal */
  footer .footer-links,
  footer nav {
    display: flex;
    flex-direction: row;
    flex-wrap: wrap;
    gap: 8px 32px;
    align-items: flex-start;
  }

  footer .footer-links a,
  footer nav a {
    font-size: 12px;
    letter-spacing: 1.5px;
    text-transform: uppercase;
    color: var(--txt2);
    font-family: var(--fn-d);
    font-weight: 700;
    text-decoration: none;
    transition: color 150ms;
  }

  footer .footer-links a:hover,
  footer nav a:hover {
    color: var(--orange);
  }

  /* Copyright: full width bottom */
  footer .footer-copyright {
    grid-column: 1 / -1;
    border-top: 1px solid rgba(255,255,255,.05);
    padding-top: 20px;
    font-size: 11px;
    color: var(--txt3);
    text-align: left;
  }
}
```

---

## FIX 7 — Contact Page: Κενός Χώρος

**Πρόβλημα:** Μεγάλο κενό μεταξύ του CTA button και του footer στη σελίδα Επικοινωνία.

**Fix:**

```css
#view-contact {
  min-height: auto;          /* αφαίρεσε αν έχει min-height: 100vh */
  padding-bottom: 0;
}

@media (min-width: 1024px) {
  #view-contact .contact-inner,
  #view-contact > div {
    max-width: 680px;
    margin: 0 auto;
    padding: 48px 0 64px;
  }
}
```

---

## ΣΕΙΡΑ ΕΚΤΕΛΕΣΗΣ

```
1. FIX 1  — Dropdown bug         (functional, αμέσως ορατό)
2. FIX 2  — Buttons              (conversion, αμέσως ορατό)
3. FIX 3  — Product images       (visual quality)
4. FIX 4  — Logo size            (brand authority)
5. FIX 5  — Carousel colors      (brand consistency)
6. FIX 6  — Footer layout        (polish)
7. FIX 7  — Contact spacing      (polish)
```

---

## VALIDATION CHECKLIST

- [ ] Brands dropdown: hover → κινήσου αργά → παραμένει ανοιχτό → επιλογές κλικάρισμα
- [ ] ΠΡΟΣΘΗΚΗ κουμπί: default = outline orange, hover = solid orange fill
- [ ] Product images: κανένα λευκό background ορατό σε dark surface
- [ ] Logo: αισθητά μεγαλύτερο σε ≥1024px, δεν αλλάζει σε mobile
- [ ] Deals cards: μόνο black/dark surfaces + orange accent, zero μωβ/πράσινο/μπλε
- [ ] Footer desktop: horizontal links, όχι vertical stack
- [ ] Contact page: κανένα υπερβολικό κενό πριν footer
- [ ] Mobile (375px): ΜΗΔΕΝ visual regression σε κανένα από τα παραπάνω
- [ ] `nav()`: αμετάβλητη
- [ ] Zero border-radius παντού
