import { useState, useId, type CSSProperties } from "react";
import { PRODUCT_CAPABILITIES } from "./productPortfolioData";

export function ProductCapabilitiesAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();

  return (
    <div className="acc">
      {PRODUCT_CAPABILITIES.map((cap, idx) => {
        const isOpen = openIndex === idx;
        const headerId = `${baseId}-hd-${cap.i}`;
        const panelId = `${baseId}-bd-${cap.i}`;

        return (
          <div
            key={cap.i}
            className="rv"
            style={{ "--c": cap.colorVar } as CSSProperties}
          >
            <div className={`row${isOpen ? " open" : ""}`}>
              <h3 className="acc-h">
                <button
                  type="button"
                  id={headerId}
                  className="hd"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() =>
                    setOpenIndex((prev) => (prev === idx ? null : idx))
                  }
                >
                  <span className="i">{cap.i}</span>
                  <span className="t">{cap.t}</span>
                  <span className="m">{cap.m}</span>
                  <span className="x" aria-hidden="true">
                    <svg
                      aria-hidden="true"
                      focusable="false"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </span>
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={headerId}
                aria-hidden={!isOpen}
                className="bd"
              >
                <div>
                  <p>{cap.p}</p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
