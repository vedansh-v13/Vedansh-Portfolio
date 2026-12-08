import { useEffect } from "react";

export function EditorialShell({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll(".editorial-home .rv:not(.in)"));
    const isInInitialView = (el: Element) => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || document.documentElement.clientHeight;
      return rect.top < vh * 0.96 && rect.bottom > 0;
    };

    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px 40px 0px", threshold: 0.02 }
    );

    els.forEach((el) => {
      if (isInInitialView(el)) {
        el.classList.add("in");
      } else {
        io.observe(el);
      }
    });

    return () => io.disconnect();
  }, []);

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
    <div className="editorial-home">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <header className="topbar">
        <a
          className="brand"
          href="#hero"
          onClick={(e) => scrollToSection(e, "hero")}
          aria-label="Vedansh Wandalkar — Home"
        >
          Vedansh<i>.</i>
        </a>
        <a className="cta" href={mailtoHref}>
          Get in touch
        </a>
      </header>

      <nav className="dock" aria-label="Primary navigation">
        <a href="#hero" onClick={(e) => scrollToSection(e, "hero")}>
          Home
        </a>
        <a href="#work" onClick={(e) => scrollToSection(e, "work")}>
          Work
        </a>
        <a href="#decisions" onClick={(e) => scrollToSection(e, "decisions")}>
          Decisions
        </a>
        <a href="#about" onClick={(e) => scrollToSection(e, "about")}>
          About
        </a>
        <a href="#cv" onClick={(e) => scrollToSection(e, "cv")}>
          CV
        </a>
        <a className="go" href={mailtoHref} aria-label="Contact Vedansh Wandalkar">
          <span>Contact</span>
          <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </a>
      </nav>

      <main id="main-content">{children}</main>
    </div>
  );
}
