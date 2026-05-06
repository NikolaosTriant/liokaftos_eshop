"use client";

import { useNav } from "../../context/NavContext";

export function ReturnsView() {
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
        <div className="info-page-eyebrow">ΠΟΛΙΤΙΚΗ</div>
        <h2 className="info-page-title">Επιστροφές &amp; Ανταλλαγές</h2>

        <div className="info-text-block">
          <div className="info-text-section">
            <h3>Δικαίωμα Επιστροφής</h3>
            <p>
              Έχετε δικαίωμα επιστροφής εντός <strong>14 ημερών</strong> από την παραλαβή της παραγγελίας
              σας, χωρίς να χρειάζεται να δώσετε αιτιολόγηση.
            </p>
          </div>
          <div className="info-text-section">
            <h3>Προϋποθέσεις</h3>
            <p>
              Τα προϊόντα πρέπει να επιστρέφονται στην αρχική τους κατάσταση, αχρησιμοποίητα και με
              την αρχική τους συσκευασία. Προϊόντα περιποίησης που έχουν ανοιχτεί δεν γίνονται δεκτά
              προς επιστροφή για λόγους υγιεινής.
            </p>
          </div>
          <div className="info-text-section">
            <h3>Διαδικασία</h3>
            <p>
              Επικοινωνήστε μαζί μας στο{" "}
              <a href="mailto:info@liokaftos.gr" style={{ color: "var(--orange)" }}>
                info@liokaftos.gr
              </a>{" "}
              αναφέροντας τον αριθμό παραγγελίας σας. Θα σας στείλουμε οδηγίες για την αποστολή εντός
              24 ωρών.
            </p>
          </div>
          <div className="info-text-section">
            <h3>Επιστροφή Χρημάτων</h3>
            <p>
              Η επιστροφή χρημάτων πραγματοποιείται εντός <strong>5–10 εργάσιμων ημερών</strong> από
              την παραλαβή του προϊόντος, στον αρχικό τρόπο πληρωμής.
            </p>
          </div>
          <div className="info-text-section">
            <h3>Ελαττωματικά Προϊόντα</h3>
            <p>
              Σε περίπτωση ελαττωματικού προϊόντος, το κόστος αποστολής επιστροφής καλύπτεται από
              εμάς και σας αποστέλλεται νέο προϊόν χωρίς χρέωση.
            </p>
          </div>
        </div>
        <button
          className="btn btn-orange-outline"
          onClick={() => nav("contact")}
          style={{ width: "100%", marginTop: "8px" }}
          type="button"
        >
          ΕΠΙΚΟΙΝΩΝΗΣΤΕ ΜΑΖΙ ΜΑΣ
        </button>
      </div>
    </>
  );
}
