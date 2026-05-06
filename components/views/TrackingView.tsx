"use client";

import { useState } from "react";
import { useNav } from "../../context/NavContext";

const MOCK_STATUSES = [
  {
    key: "received",
    label: "Παραγγελία Ελήφθη",
    sub: "Η παραγγελία σας καταχωρήθηκε επιτυχώς",
    done: true,
  },
  {
    key: "processing",
    label: "Σε Επεξεργασία",
    sub: "Ετοιμάζουμε την παραγγελία σας",
    done: true,
  },
  {
    key: "shipped",
    label: "Απεστάλη",
    sub: "Η παραγγελία είναι καθ' οδόν",
    done: false,
  },
  {
    key: "delivered",
    label: "Παραδόθηκε",
    sub: "Η παραγγελία παραδόθηκε",
    done: false,
  },
];

export function TrackingView() {
  const { nav } = useNav();
  const [query, setQuery] = useState("");
  const [searched, setSearched] = useState(false);
  const [orderNum, setOrderNum] = useState("");

  const handleSearch = () => {
    if (!query.trim()) return;
    setOrderNum(query.trim().toUpperCase());
    setSearched(true);
  };

  return (
    <>
      <button className="pd-back" onClick={() => nav("home")} type="button">
        <svg fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <polyline points="15 18 9 12 15 6" />
        </svg>
        Πίσω
      </button>

      <div className="info-page">
        <div className="info-page-eyebrow">LIOKAFTOS HAIR STUDIO</div>
        <h2 className="info-page-title">
          Παρακολούθηση
          <br />
          Παραγγελίας
        </h2>

        <div className="trk-search-wrap">
          <input
            className="trk-input"
            placeholder="Αριθμός παραγγελίας (π.χ. LKF-2025-0847)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSearch();
            }}
          />
          <button className="trk-btn" onClick={handleSearch} type="button">
            ΑΝΑΖΗΤΗΣΗ
          </button>
        </div>

        {searched && (
          <div className="trk-result">
            <div className="trk-order-num">
              Παραγγελία <span>#{orderNum}</span>
            </div>

            <div className="trk-timeline">
              {MOCK_STATUSES.map((status, index) => (
                <div
                  key={status.key}
                  className={`trk-step ${status.done ? "trk-step--done" : ""} ${
                    !status.done && MOCK_STATUSES[index - 1]?.done ? "trk-step--active" : ""
                  }`}
                >
                  <div className="trk-step-indicator">
                    <div className="trk-step-dot">
                      {status.done && (
                        <svg fill="none" viewBox="0 0 12 10" width="12" height="10">
                          <path
                            d="M1 5L4.5 8.5L11 1"
                            stroke="white"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </div>
                    {index < MOCK_STATUSES.length - 1 && <div className="trk-step-line" />}
                  </div>
                  <div className="trk-step-content">
                    <div className="trk-step-label">{status.label}</div>
                    <div className="trk-step-sub">{status.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="trk-note">
              Για περισσότερες πληροφορίες επικοινωνήστε μαζί μας στο{" "}
              <a href="mailto:info@liokaftos.gr" style={{ color: "var(--orange)" }}>
                info@liokaftos.gr
              </a>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
