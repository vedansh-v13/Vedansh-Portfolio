import { useEffect, useRef, useCallback } from "react";
import { Link } from "wouter";
import { PRODUCT_WORK_CARDS, type ProductWorkCard } from "./productPortfolioData";

function SherlockCardArtwork() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        background:
          "radial-gradient(circle at 65% 28%, rgba(201,166,106,0.22), rgba(24,24,28,0.92) 60%, #0b0b0e 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <svg
        width="260"
        height="260"
        viewBox="0 0 260 260"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ opacity: 0.72, transform: "translateY(-14%)" }}
      >
        <circle cx="130" cy="130" r="96" stroke="#c9a66a" strokeOpacity="0.28" strokeDasharray="4 6" />
        <circle cx="130" cy="130" r="64" stroke="#e2c48d" strokeOpacity="0.45" />
        <circle cx="130" cy="130" r="28" stroke="#f4f0e8" strokeOpacity="0.55" />
        <path d="M130 22V238M22 130H238" stroke="#f4f0e8" strokeOpacity="0.16" />
        <circle cx="176" cy="84" r="4" fill="#e2c48d" />
        <circle cx="88" cy="156" r="3" fill="#c9a66a" />
      </svg>
    </div>
  );
}

export function ProductWorkCarousel({
  cards = PRODUCT_WORK_CARDS,
  label = "Selected product design case studies",
}: {
  cards?: ProductWorkCard[];
  label?: string;
}) {
  const railRef = useRef<HTMLDivElement>(null);
  const progRef = useRef<HTMLElement>(null);
  const dragState = useRef({
    down: false,
    sx: 0,
    sl: 0,
    moved: false,
  });

  const updateProgress = useCallback(() => {
    const rail = railRef.current;
    const prog = progRef.current;
    if (!rail || !prog) return;
    const max = rail.scrollWidth - rail.clientWidth;
    const w = Math.max(0.12, rail.clientWidth / (rail.scrollWidth || 1));
    prog.style.width = `${w * 100}%`;
    prog.style.transform = `translateX(${
      max > 0 ? (rail.scrollLeft / max) * (100 / w - 100) : 0
    }%)`;
  }, []);

  useEffect(() => {
    const rail = railRef.current;
    if (!rail) return;

    updateProgress();
    rail.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);

    const onPointerMove = (e: PointerEvent) => {
      if (!dragState.current.down) return;
      const dx = e.clientX - dragState.current.sx;
      if (Math.abs(dx) > 4) {
        dragState.current.moved = true;
      }
      rail.scrollLeft = dragState.current.sl - dx;
    };

    const onPointerUp = () => {
      if (!dragState.current.down) return;
      dragState.current.down = false;
      rail.classList.remove("drag");
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);

    return () => {
      rail.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
    };
  }, [updateProgress]);

  const getStep = () => {
    const rail = railRef.current;
    if (!rail) return 400;
    const card = rail.querySelector(".card");
    return card ? card.getBoundingClientRect().width + 20 : 400;
  };

  const handlePrev = () => {
    railRef.current?.scrollBy({ left: -getStep(), behavior: "smooth" });
  };

  const handleNext = () => {
    railRef.current?.scrollBy({ left: getStep(), behavior: "smooth" });
  };

  return (
    <div className="caro" role="region" aria-label={label}>
      <div
        ref={railRef}
        className="rail"
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse") return;
          const rail = railRef.current;
          if (!rail) return;
          dragState.current.down = true;
          dragState.current.moved = false;
          dragState.current.sx = e.clientX;
          dragState.current.sl = rail.scrollLeft;
          rail.classList.add("drag");
        }}
        onClickCapture={(e) => {
          if (dragState.current.moved) {
            e.preventDefault();
            e.stopPropagation();
            dragState.current.moved = false;
          }
        }}
      >
        {cards.map((card) => {
          const inner = (
            <>
              {card.image ? (
                <img
                  src={card.image}
                  alt={card.alt}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  width={card.width ?? 900}
                  height={card.height ?? 1230}
                />
              ) : (
                <SherlockCardArtwork />
              )}
              <span className="idx">{card.idx}</span>
              <span className="yr">{card.yr}</span>
              <div className="cap">
                <div>
                  <h3 className="name">{card.name}</h3>
                  <div className="sub">{card.sub}</div>
                  <div className="tags">
                    {card.tags.map((tag) => (
                      <span key={tag} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                {card.href && (
                  <span className="arrow" aria-hidden="true">
                    <svg
                      aria-hidden="true"
                      focusable="false"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                )}
              </div>
            </>
          );

          return card.href ? (
            <Link
              key={card.idx}
              className="card rv"
              href={card.href}
              draggable={false}
            >
              {inner}
            </Link>
          ) : (
            <div key={card.idx} className="card rv" aria-label={card.name}>
              {inner}
            </div>
          );
        })}
      </div>

      <div className="prog" aria-hidden="true">
        <i ref={progRef} />
      </div>

      <div className="nav">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous project"
        >
          <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M19 12H5M11 18l-6-6 6-6" />
          </svg>
        </button>
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next project"
        >
          <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
