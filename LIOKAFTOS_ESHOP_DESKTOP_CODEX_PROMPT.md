# LIOKAFTOS E-SHOP — Codex Handoff: Desktop Improvements
> Δώσε αυτό στο Codex ως source of truth. Διάβασε πλήρως πριν αγγίξεις κώδικα.

---

## ΑΡΧΕΙΟ ΣΤΟΧΟΣ
`liokaftos-eshop-v3.html` — single-file SPA, ~5MB λόγω embedded base64 images.

---

## BRAND DNA (ΑΜΕΤΑΒΛΗΤΟ — ποτέ μην το αλλάξεις)

```css
--bg:     #000000;
--s1:     #0a0a0a;
--s2:     #111111;
--s3:     #1a1a1a;
--orange: #E8660A;
--ob:     rgba(232,102,10,.22);
--od:     rgba(232,102,10,.07);
--txt:    #f0f0f0;
--txt2:   #888;
--txt3:   #444;
--fn-d:   'Barlow Condensed', sans-serif;
--fn-b:   'Barlow', sans-serif;
```

**ΚΑΝΟΝΕΣ:**
- ΜΗΔΕΝ border-radius παντού — είναι brand rule
- ΠΟΤΕ μην αλλάξεις `nav()`, `updateCheckoutTotals()`, `selectShip()`, `selectPayTab()`, `renderShop()`, `filterBrand()`
- ΜΟΝΑΔΙΚΗ `nav()` function — ΠΟΤΕ override/wrap (προκαλεί infinite recursion σε mobile)
- Mobile-first, desktop με `@media (min-width: 768px)` και `@media (min-width: 1024px)`

---

## ΤΡΕΧΟΥΣΑ ΚΑΤΑΣΤΑΣΗ

Το αρχείο έχει ήδη:
- SPA routing μέσω `nav()` function
- Responsive `@media` blocks για 768px και 1024px (υπάρχουν ήδη)
- Fireblood-style dark checkout redesign
- Desktop header με horizontal nav links (Αρχική / Κατάστημα / Brands dropdown / Επικοινωνία)
- Hamburger κρυμμένο σε ≥768px
- Product cards με SVG placeholders σε λευκό background

---

## ΕΡΓΑΣΙΕΣ ΜΕ ΣΕΙΡΑ ΕΚΤΕΛΕΣΗΣ

### STEP 1 — Product Cards Image Fix (Desktop)

**Πρόβλημα:** Τα product card images/SVG placeholders δεν scale σωστά σε desktop — φαίνονται πολύ μεγάλα ή stretch.

**Fix:** Στο `@media (min-width: 768px)` πρόσθεσε / ενημέρωσε:

```css
@media (min-width: 768px) {
  .pc-img-wrap {
    max-height: 260px;
  }
  .pc-img-inner {
    padding: 20px;
    background: var(--s1);
  }
  .pc-img-inner img,
  .pc-img-inner svg {
    max-width: 200px;
    max-height: 200px;
    width: auto;
    height: auto;
    margin: 0 auto;
    display: block;
  }
}
```

**Validation:** Σε 1280px viewport, τα product images να εμφανίζονται centered με padding, να μην stretch, να έχουν consistent ύψος μεταξύ τους.

---

### STEP 2 — Checkout 2-Column Desktop Layout (Phase 3)

**Τρέχουσα κατάσταση:** Το `#view-checkout` είναι single-column σε όλα τα viewports.

**Στόχος:** Σε `≥1024px` → 2-column layout:
- **Αριστερά (60%):** Η φόρμα (επικοινωνία, διεύθυνση, σημειώσεις, αποστολή, πληρωμή)
- **Δεξιά (40%):** Order summary sticky (παραμένει ορατό καθώς ο χρήστης scrollάρει τη φόρμα)

**Υλοποίηση:**

Στο HTML του `#view-checkout`, wrap το περιεχόμενο ως εξής:

```html
<div class="checkout-layout">
  <div class="checkout-form-col">
    <!-- Όλη η υπάρχουσα φόρμα: επικοινωνία, διεύθυνση, σημειώσεις, αποστολή, πληρωμή, CTA -->
  </div>
  <div class="checkout-summary-col">
    <!-- Order summary: collapsible summary + discount code + totals block -->
    <!-- Αυτό ΑΝΤΙΓΡΑΦΕΤΑΙ εδώ — δεν αφαιρείται από τη mobile θέση του -->
    <!-- Σε mobile: hidden (κρύβεται, το mobile έχει τη δική του summary) -->
    <!-- Σε desktop: sticky -->
  </div>
</div>
```

**CSS:**

```css
.checkout-layout {
  display: block; /* mobile: single column */
}

.checkout-summary-col {
  display: none; /* hidden on mobile — mobile uses inline summary */
}

@media (min-width: 1024px) {
  .checkout-layout {
    display: grid;
    grid-template-columns: 60fr 40fr;
    gap: 48px;
    align-items: start;
    max-width: 1200px;
    margin: 0 auto;
    padding: 40px 48px;
  }

  .checkout-form-col {
    min-width: 0;
  }

  .checkout-summary-col {
    display: block;
    position: sticky;
    top: 80px; /* κάτω από το header */
    background: var(--s1);
    border: 1px solid var(--border, rgba(255,255,255,.07));
    padding: 24px;
  }

  /* Κρύψε το inline mobile summary σε desktop */
  .checkout-mobile-summary {
    display: none;
  }
}
```

**Desktop order summary περιεχόμενο (sticky col):**
- Τίτλος "ΠΕΡΙΛΗΨΗ ΠΑΡΑΓΓΕΛΙΑΣ" (Barlow Condensed, uppercase, orange)
- List με items (εικόνα thumbnail 48px + όνομα + τιμή), από cart state
- Divider
- Subtotal / Αποστολή / Σύνολο rows
- Discount code field (ίδιο με αυτό της φόρμας — ή αφαιρείται από φόρμα και μένει μόνο εδώ σε desktop)

**Validation:**
- Σε `<1024px`: single column, ίδιο με πριν, κανένα visual regression
- Σε `≥1024px`: 2 columns, summary sticky, φόρμα scrollable ανεξάρτητα
- `updateCheckoutTotals()` πρέπει να ενημερώνει ΚΑΙ τα desktop summary totals — έλεγξε τα selectors

---

## VALIDATION CHECKLIST (πριν παραδώσεις)

- [ ] Mobile (375px): ΟΧΙ visual regression σε καμία σελίδα
- [ ] Tablet (768px): Nav links ορατά, hamburger κρυμμένο
- [ ] Desktop (1280px): Product cards centered, consistent height
- [ ] Desktop (1280px): Checkout 2-column, summary sticky
- [ ] `nav()` function: ΑΜΕΤΑΒΛΗΤΗ — zero changes
- [ ] `updateCheckoutTotals()`: ενημερώνει totals και στις 2 στήλες (mobile + desktop summary)
- [ ] Zero border-radius παντού
- [ ] Orange: αποκλειστικά `#E8660A`

---

## ΜΗΝ ΚΑΝΕΙΣ

- Μην αλλάξεις τη δομή του header (ήδη έχει desktop nav)
- Μην προσθέσεις border-radius πουθενά
- Μην φτιάξεις νέο `nav()` function ή override του υπάρχοντος
- Μην αγγίξεις `selectShip()`, `selectPayTab()`, `filterBrand()`, `renderShop()`
- Μην αφαιρέσεις mobile layout — desktop είναι additive μέσω media queries

---

## ΠΑΡΑΔΟΤΕΟ

Το ίδιο αρχείο `liokaftos-eshop-v3.html` με τις αλλαγές applied.  
Κανένα νέο αρχείο, κανένα external dependency.
