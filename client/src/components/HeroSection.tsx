import React, { useRef, useEffect } from "react";
import {
  motion,
  useMotionValue,
  animate,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from "framer-motion";
import HeroBackground from "./HeroBackground";
import DesignKnotLayer from "./DesignKnotLayer";

// Module-level flag to avoid replaying the full reveal when returning from case studies via client routing
let hasHeroAnimated = false;

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // ───────────────────────────────────────────────────────────────────────────
  // 1. HERO ENTRANCE ANIMATION
  // Preserves the staged entrance choreography and smooth deceleration curves.
  // ───────────────────────────────────────────────────────────────────────────
  const initialEntrance = hasHeroAnimated || shouldReduceMotion ? 1 : 0;
  const entranceProgress = useMotionValue(initialEntrance);

  useEffect(() => {
    if (hasHeroAnimated || shouldReduceMotion) {
      entranceProgress.set(1);
      return;
    }

    let isMounted = true;
    let timer: ReturnType<typeof setTimeout> | null = null;
    let controls: { stop: () => void } | null = null;

    const startReveal = () => {
      if (!isMounted) return;
      timer = setTimeout(() => {
        if (!isMounted) return;
        controls = animate(entranceProgress, 1, {
          duration: 1.45,
          ease: "linear",
          onComplete: () => {
            if (isMounted) {
              hasHeroAnimated = true;
            }
          },
        });
      }, 120);
    };

    if (typeof document !== "undefined" && document.fonts && document.fonts.ready) {
      document.fonts.ready
        .then(() => {
          if (isMounted) startReveal();
        })
        .catch(() => {
          if (isMounted) startReveal();
        });
    } else {
      startReveal();
    }

    // Safety fallback: ensure final hero state is 100% visible even if animation is interrupted
    const safetyTimer = setTimeout(() => {
      if (isMounted && entranceProgress.get() < 1) {
        entranceProgress.set(1);
        hasHeroAnimated = true;
      }
    }, 2500);

    return () => {
      isMounted = false;
      if (timer) clearTimeout(timer);
      if (safetyTimer) clearTimeout(safetyTimer);
      if (controls) controls.stop();
    };
  }, [shouldReduceMotion, entranceProgress]);

  // Deliberately Staged Entrance Choreography:
  // Phase 1 (0.00 - 0.45): Eyebrow & Name emerge with smooth deceleration.
  // Phase 2 (0.25 - 0.68): Headline settles in after name begins to settle.
  // Phase 3 (0.48 - 0.88): CTA button emerges beneath headline.
  // Phase 4 (0.38 - 0.96): Design Knot glides into place beneath hero content.
  const nameOpacity = useTransform(entranceProgress, [0.0, 0.45], [0, 1]);
  const nameY = useTransform(entranceProgress, [0.0, 0.22, 0.45], [24, 6, 0]);
  const nameScale = useTransform(entranceProgress, [0.0, 0.22, 0.45], [0.96, 0.99, 1]);

  const headlineOpacity = useTransform(entranceProgress, [0.25, 0.68], [0, 1]);
  const headlineY = useTransform(entranceProgress, [0.25, 0.46, 0.68], [20, 5, 0]);

  const ctaOpacity = useTransform(entranceProgress, [0.48, 0.88], [0, 1]);
  const ctaY = useTransform(entranceProgress, [0.48, 0.68, 0.88], [16, 4, 0]);

  const knotEntranceOpacity = useTransform(entranceProgress, [0.38, 0.96], [0, 1]);
  const knotEntranceY = useTransform(entranceProgress, [0.38, 0.67, 0.96], [20, 5, 0]);

  // ───────────────────────────────────────────────────────────────────────────
  // 2. SCROLL-DRIVEN FOCUS SHIFT & KNOT TRANSITION
  // 1. User initially sees the hero introduction + unclipped knot beneath it.
  // 2. As user scrolls, hero typography gradually moves out of visual focus.
  // 3. The Design Knot becomes the primary visual focus and untangles.
  // 4. Selected Work enters naturally as the knot resolves into clarity.
  // ───────────────────────────────────────────────────────────────────────────
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end 0.45"],
  });

  const smoothScrollProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    restDelta: 0.001,
  });

  // Hero text gently recedes in focus as scroll shifts attention to the untangling knot
  const heroScrollOpacity = useTransform(
    smoothScrollProgress,
    [0, 0.42, 0.82],
    shouldReduceMotion ? [1, 1, 1] : [1, 0.38, 0.1]
  );
  const heroScrollY = useTransform(
    smoothScrollProgress,
    [0, 1],
    shouldReduceMotion ? [0, 0] : [0, -16]
  );

  const handleScrollToProjects = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const lenis = (window as unknown as { lenis?: { scrollTo: (target: string) => void } }).lenis;
    if (lenis) {
      lenis.scrollTo("#projects");
    } else {
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative bg-[#181719] text-[#F5F4F6] overflow-hidden pt-28 sm:pt-28 md:pt-32 lg:pt-[5.5rem] pb-32 sm:pb-24 md:pb-24 lg:pb-16 flex flex-col justify-between"
    >
      <HeroBackground />

      {/* =====================================================================
          HERO TYPOGRAPHY & COMPOSITION
          Cohesive editorial introduction positioned slightly left of centre.
          - Eyebrow: Understated in secondary colour (#AAA7AE)
          - Name: Dominant 2-line display (slightly reduced by ~6-8% for balance)
          - Headline: Brought closer to the name with increased prominence
          - CTA: Immediately below the headline with deliberate spacing
          ===================================================================== */}
      <motion.div
        style={{
          opacity: heroScrollOpacity,
          y: heroScrollY,
        }}
        className="container mx-auto px-6 sm:px-8 md:px-12 relative z-20 max-w-6xl"
      >
        <div className="md:pl-4 lg:pl-10 xl:pl-14 max-w-4xl flex flex-col items-start text-left">
          
          {/* Identity Lockup: Understated Eyebrow + Dominant 2-Line Name */}
          <motion.div
            style={{
              opacity: nameOpacity,
              y: nameY,
              scale: nameScale,
            }}
            className="mb-3.5 sm:mb-4 lg:mb-5"
          >
            {/* Eyebrow: Understated in existing secondary colour (#AAA7AE) */}
            <p className="font-sans text-xs sm:text-sm md:text-[15px] lg:text-base font-normal text-[#AAA7AE] tracking-[0.02em] mb-2 sm:mb-2.5 select-none">
              Product Designer
            </p>

            {/* Name: Dominant visual element on two lines (~6-8% refined scale) */}
            <h1 className="font-display font-bold uppercase tracking-[-0.038em] text-[#F5F4F6] text-[2.85rem] sm:text-[3.85rem] md:text-[4.65rem] lg:text-[5.65rem] xl:text-[6.2rem] leading-[0.88] select-none">
              <span className="block text-[#F5F4F6]">
                VEDANSH
              </span>
              <span className="block text-[#F5F4F6]">
                WANDAL<span className="text-blush">KAR</span>
              </span>
            </h1>
          </motion.div>

          {/* Headline: Brought closer to name with increased prominence & manga red accent */}
          <motion.h2
            style={{
              opacity: headlineOpacity,
              y: headlineY,
            }}
            className="font-display font-medium text-[#F5F4F6] text-[1.8rem] sm:text-[2.2rem] md:text-[2.55rem] lg:text-[2.95rem] xl:text-[3.15rem] tracking-[-0.028em] leading-[1.13] max-w-[345px] sm:max-w-[560px] md:max-w-[660px] lg:max-w-[780px] mb-5 sm:mb-6 lg:mb-6"
          >
            <span className="block">Designing products that</span>
            <span className="block text-[#da4942]">reduce uncertainty.</span>
          </motion.h2>

          {/* CTA: Immediately below the headline with deliberate spacing */}
          <motion.div
            style={{
              opacity: ctaOpacity,
              y: ctaY,
            }}
          >
            <a
              href="#projects"
              onClick={handleScrollToProjects}
              className="btn-tactile inline-flex items-center gap-2.5 bg-blush text-ink font-medium text-xs sm:text-sm lg:text-[14.5px] px-5 sm:px-6 py-2.5 sm:py-3 rounded-[6px] hover:bg-[#edd8d1] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blush group"
            >
              <span>Explore selected work</span>
              <span className="text-sm leading-none transition-transform duration-200 group-hover:translate-y-0.5">↓</span>
            </a>
          </motion.div>

        </div>
      </motion.div>

      {/* =====================================================================
          CENTRAL SCROLL-DRIVEN DESIGN KNOT
          Positioned centrally beneath the hero content with reduced gap,
          scaled up by ~24%, and unclipped within the initial viewport.
          ===================================================================== */}
      <div className="w-full mt-8 sm:mt-5 md:mt-3 lg:-mt-2 relative z-20">
        <DesignKnotLayer
          progress={smoothScrollProgress}
          entranceOpacity={knotEntranceOpacity}
          entranceY={knotEntranceY}
          reducedMotion={!!shouldReduceMotion}
        />
      </div>
    </section>
  );
}
