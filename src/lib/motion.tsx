import { createContext, useContext, useEffect, useLayoutEffect, useState, type ReactNode, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger, SplitText);
gsap.defaults({ ease: "expo.out", duration: 1.2 });

export { gsap };

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------------ */
/* Smooth scroll: Lenis driven by the GSAP ticker so ScrollTrigger and  */
/* the scroll position never drift apart.                              */
/* ------------------------------------------------------------------ */

const LenisContext = createContext<Lenis | null>(null);
export const useLenis = () => useContext(LenisContext);

export function SmoothScroll({ children }: { children: ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    document.documentElement.classList.add("fx", "fx-ready");
    const instance = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.4,
    });
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(instance);
    return () => {
      gsap.ticker.remove(tick);
      instance.destroy();
      setLenis(null);
    };
  }, []);

  return <LenisContext.Provider value={lenis}>{children}</LenisContext.Provider>;
}

/* ------------------------------------------------------------------ */
/* Scroll effects, wired through data attributes                       */
/*                                                                     */
/*  data-parallax-img="0.94"  photo drifts inside its frame            */
/*  data-parallax="1.12"      the element itself drifts upwards        */
/*  data-split                heading lines rise out of a mask         */
/*  data-reveal               fade and rise on enter (data-delay in s) */
/*  data-stagger              children reveal one after another         */
/*  data-rule                 section line draws right to left behind  */
/*                            a small eight-point star                 */
/*  data-khatam               star pattern draws itself, then turns    */
/*                            an eighth of a circle with the scroll    */
/*  data-fill                 bar fills from the right                 */
/* ------------------------------------------------------------------ */

const num = (v: string | undefined, d: number) => (v && !Number.isNaN(parseFloat(v)) ? parseFloat(v) : d);
const all = (root: HTMLElement, selector: string) => Array.from(root.querySelectorAll<HTMLElement>(selector));

function setupParallax(root: HTMLElement) {
  all(root, "[data-parallax-img]").forEach((frame) => {
    const img = frame.querySelector<HTMLElement>("[data-parallax-target]") ?? frame.querySelector("img");
    if (!img) return;
    const speed = num(frame.dataset.parallaxImg, 0.94);
    const travel = () => Math.round((1 - speed) * frame.offsetHeight * 0.2);
    const apply = () => gsap.set(img, { top: -travel(), height: frame.offsetHeight + travel() * 2 });
    apply();
    // A photo that is on screen before any scrolling starts from its resting crop.
    const onFirstScreen = frame.getBoundingClientRect().top + window.scrollY < window.innerHeight * 0.5;
    gsap.fromTo(
      img,
      { y: () => (onFirstScreen ? 0 : -travel()) },
      {
        y: () => travel(),
        ease: "none",
        scrollTrigger: { trigger: frame, start: "clamp(top bottom)", end: "bottom top", scrub: true, invalidateOnRefresh: true, onRefreshInit: apply },
      },
    );
  });

  all(root, "[data-parallax]").forEach((el) => {
    const drift = Math.abs(1 - num(el.dataset.parallax, 1.1)) * 800;
    gsap.fromTo(el, { y: 0 }, { y: -drift, ease: "none", scrollTrigger: { trigger: el, start: "clamp(top bottom)", end: "bottom top", scrub: true } });
  });
}

function setupSplits(root: HTMLElement) {
  all(root, "[data-split]").forEach((el) => {
    // Lines only: Arabic letters join, so text is never cut into characters.
    SplitText.create(el, {
      type: "lines",
      mask: "lines",
      linesClass: "split-line",
      autoSplit: true,
      onSplit(self) {
        gsap.set(el, { visibility: "visible" });
        return gsap.from(self.lines, {
          yPercent: 130,
          duration: 1.3,
          stagger: 0.1,
          delay: num(el.dataset.delay, 0),
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      },
    });
  });
}

function setupReveals(root: HTMLElement) {
  all(root, "[data-reveal]").forEach((el) => {
    gsap.from(el, { y: 36, opacity: 0, delay: num(el.dataset.delay, 0), scrollTrigger: { trigger: el, start: "top 92%", once: true } });
  });

  all(root, "[data-stagger]").forEach((el) => {
    // A swipe rail would clip anything pushed below it, so its cards slide in from the reading side.
    const rail = /auto|scroll/.test(getComputedStyle(el).overflowX);
    gsap.from(Array.from(el.children), {
      ...(rail ? { x: -48 } : { y: 48 }),
      opacity: 0,
      stagger: num(el.dataset.stagger, 0.12),
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
    });
  });

  all(root, "[data-fill]").forEach((el) => {
    gsap.from(el, { scaleX: 0, transformOrigin: "right center", duration: 1.6, ease: "expo.inOut", scrollTrigger: { trigger: el, start: "top 92%", once: true } });
  });
}

function setupRules(root: HTMLElement) {
  all(root, "[data-rule]").forEach((el) => {
    const line = el.querySelector("[data-rule-line]");
    const star = el.querySelector("[data-rule-star]");
    if (!line || !star) return;
    const width = () => (line as HTMLElement).offsetWidth;
    gsap
      .timeline({ defaults: { duration: 1.8, ease: "expo.inOut" }, scrollTrigger: { trigger: el, start: "top 90%", once: true } })
      .from(line, { scaleX: 0, transformOrigin: "right center" }, 0)
      .fromTo(star, { x: width, rotate: 0 }, { x: 0, rotate: -270 }, 0)
      .fromTo(star, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "none" }, 0.1)
      .to(star, { opacity: 0, scale: 0.4, duration: 0.5, ease: "power2.in" }, 1.6);
  });
}

function setupKhatams(root: HTMLElement) {
  root.querySelectorAll<SVGSVGElement>("[data-khatam]").forEach((svg) => {
    gsap.fromTo(
      svg.querySelectorAll("path"),
      { strokeDasharray: 1, strokeDashoffset: 1 },
      { strokeDashoffset: 0, duration: 2.4, stagger: 0.18, ease: "power2.inOut", scrollTrigger: { trigger: svg, start: "top 95%", once: true } },
    );
    gsap.fromTo(
      svg.querySelector("g"),
      { rotate: 0, svgOrigin: "0 0" },
      { rotate: -45, ease: "none", scrollTrigger: { trigger: svg, start: "clamp(top bottom)", end: "bottom top", scrub: 0.8 } },
    );
  });
}

/** Wires every data-attribute effect inside `root`. Runs again when `key` changes (route). */
export function useScrollFx(rootRef: RefObject<HTMLElement | null>, key: string) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    let ctx: gsap.Context | null = null;
    let cancelled = false;

    // Line breaks need the real font metrics.
    document.fonts.ready.then(() => {
      if (cancelled) return;
      ctx = gsap.context(() => {
        setupParallax(root);
        setupSplits(root);
        setupReveals(root);
        setupRules(root);
        setupKhatams(root);
      }, root);
      ScrollTrigger.refresh();
    });

    // Images and opened panels change the layout: refresh once the height settles.
    let timer = 0;
    const observer = new ResizeObserver(() => {
      clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
    });
    observer.observe(root);

    return () => {
      cancelled = true;
      clearTimeout(timer);
      observer.disconnect();
      ctx?.revert();
    };
  }, [rootRef, key]);
}

/** Runs a one-off GSAP timeline for a component and cleans it up. Skipped when motion is reduced. */
export function useTimeline(ref: RefObject<HTMLElement | null>, build: (el: HTMLElement) => void) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const ctx = gsap.context(() => build(el), el);
    return () => ctx.revert();
  }, []);
}
