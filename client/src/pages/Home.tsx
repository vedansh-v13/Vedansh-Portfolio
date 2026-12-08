import { Helmet } from "react-helmet-async";
import "../styles/editorial.css";
import { EditorialShell } from "../components/editorial/EditorialShell";
import { Aurora } from "../components/editorial/Aurora";
import { ProductWorkCarousel } from "../components/editorial/ProductWorkCarousel";
import { ProductCapabilitiesAccordion } from "../components/editorial/ProductCapabilitiesAccordion";
import {
  PRODUCT_CV_TIMELINE,
  PRODUCT_DECISIONS,
  PRODUCT_MARKS,
  PRODUCT_PROOF,
  PRODUCT_WORDMARKS,
} from "../components/editorial/productPortfolioData";

export default function Home() {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    const lenis = (window as unknown as { lenis?: { scrollTo: (target: string | HTMLElement) => void } }).lenis;
    if (lenis) {
      lenis.scrollTo(el);
    } else {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const mailtoHref =
    "mailto:vedansh.wandalkar@gmail.com?subject=Product%20Design%20Enquiry%20%E2%80%94%20Vedansh%20Wandalkar";

  return (
    <EditorialShell>
      <Helmet>
        <title>Vedansh Wandalkar — Product Designer</title>
        <meta
          name="description"
          content="Product designer working across fintech, enterprise software, operational systems, and AI-native products. Designing products that reduce uncertainty."
        />
        <meta property="og:title" content="Vedansh Wandalkar — Product Designer" />
        <meta
          property="og:description"
          content="Product designer working across fintech, enterprise software, operational systems, and AI-native products. Designing products that reduce uncertainty."
        />
        <meta property="og:image" content="https://vedanshwandalkar.com/og-image.png" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://vedanshwandalkar.com" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Vedansh Wandalkar — Product Designer" />
        <meta
          name="twitter:description"
          content="Product designer working across fintech, enterprise software, operational systems, and AI-native products. Designing products that reduce uncertainty."
        />
        <meta name="twitter:image" content="https://vedanshwandalkar.com/og-image.png" />
      </Helmet>

      {/* =====================================================================
          HERO
          ===================================================================== */}
      <section className="hero" id="hero">
        <div className="veil" />
        <Aurora />
        <div className="wrap inner">
          <div className="eyebrow">Product Design · Systems · AI Workflows</div>
          <h1 className="h1">
            Designing products that reduce <em>uncertainty.</em>
          </h1>
          <p className="lede">
            I’m Vedansh Wandalkar, a product designer working across fintech,
            enterprise software, operational systems, and AI-native products.
          </p>
          <div className="actions">
            <a
              className="btn primary"
              href="#work"
              onClick={(e) => scrollToSection(e, "work")}
            >
              Explore selected work{" "}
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
            </a>
            <a
              className="btn ghost"
              href="#about"
              onClick={(e) => scrollToSection(e, "about")}
            >
              About &amp; CV
            </a>
          </div>
        </div>
        <div className="side">
          <span>Product Designer · 6+ Yrs</span>
        </div>
      </section>

      {/* =====================================================================
          MARKS MARQUEE
          ===================================================================== */}
      <section className="marks" aria-label="Selected product teams and clients">
        <div className="wrap">
          <div className="lbl">Selected work</div>
          <div className="rail">
            <div className="track">
              {PRODUCT_MARKS.map((mark) => (
                <img
                  key={mark.alt}
                  src={mark.src}
                  alt={mark.alt}
                  width={mark.width}
                  height={mark.height}
                  loading="eager"
                  decoding="async"
                  style={{
                    height: `${mark.height}px`,
                    width: `${mark.width}px`,
                    transform: mark.offsetY
                      ? `translateY(${mark.offsetY}px)`
                      : undefined,
                  }}
                />
              ))}
              {PRODUCT_WORDMARKS.map((wm) => (
                <span key={wm}>{wm}</span>
              ))}
            </div>
            <div className="track" aria-hidden="true">
              {PRODUCT_MARKS.map((mark) => (
                <img
                  key={`dup-${mark.alt}`}
                  src={mark.src}
                  alt=""
                  width={mark.width}
                  height={mark.height}
                  loading="eager"
                  decoding="async"
                  style={{
                    height: `${mark.height}px`,
                    width: `${mark.width}px`,
                    transform: mark.offsetY
                      ? `translateY(${mark.offsetY}px)`
                      : undefined,
                  }}
                />
              ))}
              {PRODUCT_WORDMARKS.map((wm) => (
                <span key={`dup-${wm}`}>{wm}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          PROOF METRICS ROW
          ===================================================================== */}
      <section className="proof dark" aria-label="Key product outcomes">
        <div className="wrap">
          <div className="row">
            {PRODUCT_PROOF.map((item) => (
              <div
                key={item.n}
                className={`cell rv${item.delayClass ? ` ${item.delayClass}` : ""}`}
              >
                <div className="n">{item.n}</div>
                <div className="d">{item.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          SELECTED PRODUCT WORK
          ===================================================================== */}
      <section className="section dark" id="work">
        <div className="wrap">
          <div className="work-head">
            <div>
              <div className="eyebrow rv">01 — Selected Work</div>
              <h2
                className="h2 rv d1"
                style={{ marginTop: "18px", maxWidth: "16ch" }}
              >
                Product experiences &amp; digital <em>platforms.</em>
              </h2>
              <p className="lede rv d2" style={{ marginTop: "16px" }}>
                Research-driven product experiences, enterprise platforms and
                operational systems designed to solve real problems.
              </p>
            </div>
            <a
              className="link rv d2"
              href="#decisions"
              onClick={(e) => scrollToSection(e, "decisions")}
            >
              Decisions in practice{" "}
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
                <path d="M7 17L17 7M8 7h9v9" />
              </svg>
            </a>
          </div>
          <ProductWorkCarousel />
        </div>
      </section>

      {/* =====================================================================
          PRODUCT DECISIONS (CREAM LIGHT SECTION)
          ===================================================================== */}
      <section className="section light" id="decisions">
        <div className="wrap">
          <div
            className="grid g5-7"
            style={{ marginBottom: "48px", alignItems: "end" }}
          >
            <div>
              <div className="eyebrow rv">02 — Principles in Action</div>
              <h2 className="h2 rv d1" style={{ marginTop: "18px" }}>
                How I actually <em>decide.</em>
              </h2>
            </div>
            <p className="lede rv d2">
              Four real product trade-offs from shipped work—not a list of
              buzzwords. Each decision shows the friction we found and the
              measurable shift it created.
            </p>
          </div>
          <div className="decisions-grid">
            {PRODUCT_DECISIONS.map((dec, idx) => (
              <article
                key={dec.num}
                className={`decision-card rv${idx > 0 ? ` d${Math.min(idx, 4)}` : ""}`}
              >
                <div className="k">
                  Decision {dec.num} · {dec.project}
                </div>
                <h3 className="t">{dec.title}</h3>
                <p>{dec.desc}</p>
                <div className="metric">
                  <div className="val">
                    <del>{dec.before}</del>
                    <span aria-hidden="true">→</span>
                    <strong>{dec.after}</strong>
                  </div>
                  <span className="lbl">{dec.metricLabel}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          ABOUT SECTION
          ===================================================================== */}
      <section className="section dark" id="about">
        <div className="wrap grid g5-7" style={{ alignItems: "center" }}>
          <div className="portrait rv">
            <img
              src="/assets/portrait-plate.webp"
              alt="Portrait of Vedansh Wandalkar, Product Designer"
              width={488}
              height={610}
              loading="lazy"
              decoding="async"
            />
          </div>
          <div>
            <div className="eyebrow rv">About</div>
            <h2 className="h2 rv d1" style={{ marginTop: "18px" }}>
              Turning complex workflows into clear <em>decisions.</em>
            </h2>
            <p className="lede rv d2" style={{ marginTop: "24px" }}>
              I’m a product designer with six+ years of experience across
              fintech, enterprise SaaS, operational field platforms, and
              AI-native tools—pairing research-backed product thinking with
              scalable design systems.
            </p>
            <div className="facts rv d3">
              <div>
                <div className="k">Role</div>
                <div className="v">Product Designer</div>
              </div>
              <div>
                <div className="k">Positioning</div>
                <div className="v">
                  Fintech · Enterprise SaaS · Operational Systems · AI
                </div>
              </div>
              <div>
                <div className="k">Focus</div>
                <div className="v">
                  End-to-End UX · Design Systems · Decision Architecture
                </div>
              </div>
              <div>
                <div className="k">Education</div>
                <div className="v">
                  BCA · Himalayan University (2018 – 2021)
                </div>
              </div>
            </div>
            <div
              style={{
                marginTop: "34px",
                display: "flex",
                gap: "12px",
                flexWrap: "wrap",
              }}
              className="rv d4"
            >
              <a
                className="btn primary"
                href="/assets/Vedansh-Wandalkar-CV.pdf"
                download="Vedansh-Wandalkar-CV.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Download CV{" "}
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
                  <path d="M12 4v12M6 10l6 6 6-6M4 20h16" />
                </svg>
              </a>
              <a
                className="btn ghost"
                href="#contact"
                onClick={(e) => scrollToSection(e, "contact")}
              >
                Get in touch
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          CAPABILITIES ACCORDION (CREAM LIGHT SECTION)
          ===================================================================== */}
      <section className="section light" id="capabilities">
        <div className="wrap">
          <div
            className="grid g5-7"
            style={{ marginBottom: "48px", alignItems: "end" }}
          >
            <div>
              <div className="eyebrow rv">How I work</div>
              <h2 className="h2 rv d1" style={{ marginTop: "18px" }}>
                Six capabilities, one <em>practice.</em>
              </h2>
            </div>
            <p className="lede rv d2">
              Spanning product discovery, decision architecture, cross-platform
              design systems, field operations, and AI-native workflows. Open a
              row to explore each area.
            </p>
          </div>
          <ProductCapabilitiesAccordion />
        </div>
      </section>

      {/* =====================================================================
          CURRICULUM VITAE (CREAM LIGHT SECTION CONTINUATION)
          ===================================================================== */}
      <section
        className="section light"
        id="cv"
        style={{ paddingTop: 0, scrollMarginTop: "24px" }}
      >
        <div className="wrap">
          <div className="work-head">
            <div>
              <div className="eyebrow rv">Curriculum vitae</div>
              <h2 className="h2 rv d1" style={{ marginTop: "18px" }}>
                Six+ years shaping digital <em>products.</em>
              </h2>
            </div>
            <a
              className="btn primary rv d2"
              href="/assets/Vedansh-Wandalkar-CV.pdf"
              download="Vedansh-Wandalkar-CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download CV (PDF){" "}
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
                <path d="M12 4v12M6 10l6 6 6-6M4 20h16" />
              </svg>
            </a>
          </div>
          <div className="timeline">
            {PRODUCT_CV_TIMELINE.map((item) => (
              <div key={item.yr} className="row rv">
                <div className="yr">{item.yr}</div>
                <div>
                  <h3 className="role">{item.role}</h3>
                  <div className="org">{item.org}</div>
                </div>
                <div className="desc">{item.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =====================================================================
          CONTACT & FOOTER
          ===================================================================== */}
      <section className="section dark contact" id="contact">
        <Aurora />
        <div className="wrap">
          <div className="eyebrow rv">Contact</div>
          <h2 className="h1 rv d1" style={{ marginTop: "22px" }}>
            Have a product worth <em>shaping?</em>
          </h2>
          <p className="lede rv d2" style={{ marginTop: "24px" }}>
            Open to product design roles and select collaborations across
            fintech, enterprise software, operational platforms and AI-native
            products.
          </p>
          <div className="lines rv d3">
            <a href={mailtoHref}>vedansh.wandalkar@gmail.com</a>
            <a
              href="https://www.linkedin.com/in/vedansh-wandalkar/"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>
            <a
              href="/assets/Vedansh-Wandalkar-CV.pdf"
              download="Vedansh-Wandalkar-CV.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              Download CV ↗
            </a>
          </div>
        </div>
      </section>

      <div className="dark">
        <footer className="wrap footer">
          <span>
            © {currentYear} Vedansh Wandalkar — Product Design &amp; Systems
          </span>
          <a href="#hero" onClick={(e) => scrollToSection(e, "hero")}>
            Back to top ↑
          </a>
        </footer>
      </div>
    </EditorialShell>
  );
}
