"use client";

import { useNav } from "../../context/NavContext";

export function TermsView() {
  const { nav } = useNav();

  return (
    <>
      <button className="pd-back" onClick={() => nav("home")} type="button">
        <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <polyline points="15 18 9 12 15 6" />
        </svg>
        Πίσω
      </button>
      <div className="info-page">
        <div className="info-page-eyebrow">ΝΟΜΙΚΑ</div>
        <h2 className="info-page-title">Όροι Χρήσης</h2>

        <div className="info-text-block">
          <div className="info-text-section">
            <h3>1. Γενικά</h3>
            <p>
              Η χρήση του παρόντος e-shop προϋποθέτει την πλήρη αποδοχή των παρόντων όρων. Η
              LIOKAFTOS Hair Studio διατηρεί το δικαίωμα τροποποίησης των όρων χωρίς προηγούμενη
              ειδοποίηση.
            </p>
          </div>
          <div className="info-text-section">
            <h3>2. Προϊόντα &amp; Τιμές</h3>
            <p>
              Οι τιμές εμφανίζονται σε Ευρώ και συμπεριλαμβάνουν ΦΠΑ. Διατηρούμε το δικαίωμα
              τροποποίησης τιμών χωρίς προειδοποίηση. Η τιμή που ισχύει είναι αυτή κατά τη στιγμή της
              παραγγελίας.
            </p>
          </div>
          <div className="info-text-section">
            <h3>3. Παραγγελίες</h3>
            <p>
              Κάθε παραγγελία αποτελεί δέσμευση αγοράς. Επιβεβαίωση παραγγελίας αποστέλλεται στο email
              σας. Διατηρούμε το δικαίωμα ακύρωσης παραγγελίας σε περίπτωση μη διαθεσιμότητας.
            </p>
          </div>
          <div className="info-text-section">
            <h3>4. Αποστολή</h3>
            <p>
              Οι παραγγελίες αποστέλλονται εντός 1–3 εργάσιμων ημερών. Δωρεάν αποστολή για παραγγελίες
              άνω των 80€. Για παραγγελίες κάτω των 80€, κόστος αποστολής 3.50€.
            </p>
          </div>
          <div className="info-text-section">
            <h3>5. Προστασία Δεδομένων</h3>
            <p>
              Τα προσωπικά σας δεδομένα χρησιμοποιούνται αποκλειστικά για την εκτέλεση της παραγγελίας
              σας, σύμφωνα με τον ΓΚΠΔ (GDPR). Δεν διαβιβάζονται σε τρίτους.
            </p>
          </div>
          <div className="info-text-section">
            <h3>6. Εφαρμοστέο Δίκαιο</h3>
            <p>
              Οι παρόντες όροι διέπονται από το Ελληνικό Δίκαιο. Αρμόδια δικαστήρια ορίζονται τα
              δικαστήρια Αθηνών.
            </p>
          </div>
        </div>
        <p style={{ fontSize: "10px", color: "var(--txt3)", padding: "0 20px", marginTop: "8px" }}>
          Τελευταία ενημέρωση: Απρίλιος 2025
        </p>
      </div>
    </>
  );
}
