import { useRef } from "react";
import { ShieldCheckOutline18, StarGlyph18 } from "../components/icons";
import { Img } from "../components/Img";
import { StarMark } from "../components/Khatam";
import { PhoneForm } from "../components/PhoneForm";
import { hero } from "../data/home";
import { gsap, useTimeline } from "../lib/motion";
import { SavingsCard } from "./SavingsCard";

const avatars = [
  { name: "mariam", position: "object-[50%_12%]" },
  { name: "noura-cafe", position: "object-[50%_30%]" },
  { name: "khalid-promenade", position: "object-[50%_25%]" },
] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);

  // The two halves open from the centre line behind an eight-point star.
  useTimeline(ref, (el) => {
    const q = (s: string) => el.querySelectorAll(s);
    const wide = window.matchMedia("(min-width: 1024px)").matches;
    gsap
      .timeline()
      .fromTo(q("[data-hero-photo]"), { clipPath: "inset(0 0 0 100%)" }, { clipPath: "inset(0 0 0 0%)", duration: 1.4, ease: "expo.inOut" }, 0)
      .from(q("[data-hero-in]"), { x: wide ? -48 : 0, y: wide ? 0 : 24, opacity: 0, duration: 1.1, stagger: 0.08 }, 0.1)
      .fromTo(q("[data-seam]"), { opacity: 0, scale: 0.2, rotate: 0 }, { opacity: 1, scale: 1, rotate: -180, duration: 1, ease: "power3.out" }, 0)
      .to(q("[data-seam]"), { opacity: 0, scale: 1.8, duration: 0.6, ease: "power2.in" }, 0.8);
  });

  return (
    <section ref={ref} data-section="01" aria-labelledby="hero-title" className="relative grid bg-mist lg:min-h-[880px] lg:grid-cols-2">
      <div className="half-start relative flex flex-col pe-5 pt-26 pb-12 md:pe-8 lg:pe-18 lg:pt-[62px] lg:pb-14 desk:pe-20">
        <div className="lg:my-auto lg:pt-6 desk:pt-[38px]">
          <p data-hero-in className="inline-flex items-center gap-2 rounded-card bg-white px-3 py-1.5 text-[13px] font-medium leading-normal sm:text-sm">
            <ShieldCheckOutline18 className="size-4 shrink-0 text-iris" />
            {hero.tag}
          </p>
          <h1 id="hero-title" data-hero-in className="type-display mt-6 max-w-[580px] lg:mt-7 desk:max-w-[530px]">
            {hero.title}
          </h1>
          <p data-hero-in className="type-lead mt-5 max-w-[460px] lg:mt-7">
            {hero.lead}
          </p>
          <div data-hero-in>
            <PhoneForm action="حمّل التطبيق" tone="primary" className="mt-7" />
          </div>
        </div>
        <div data-hero-in className="mt-10 flex items-center gap-4">
          <div className="flex shrink-0">
            {avatars.map((a) => (
              <span key={a.name} className="size-10 overflow-hidden rounded-full border-2 border-mist not-first:-ms-3">
                <Img name={a.name} alt="" sizes="60px" className={`size-full object-cover ${a.position}`} />
              </span>
            ))}
          </div>
          <div>
            <div role="img" aria-label="4.8 من 5 نجوم" className="flex gap-0.5">
              {Array.from({ length: 5 }, (_, i) => (
                <StarGlyph18 key={i} className="size-3.5" />
              ))}
            </div>
            <p className="mt-0.5 text-sm font-medium leading-normal text-slate">{hero.proof}</p>
          </div>
        </div>
      </div>

      <div className="relative">
        <div data-hero-photo className="relative h-[110vw] max-h-[720px] overflow-hidden lg:absolute lg:inset-0 lg:h-auto lg:max-h-none">
          <div data-parallax-img="0.9" className="absolute inset-0 overflow-hidden">
            <Img
              name="hero-aisha"
              alt="أم إماراتية وابنتها تبتسمان وهما تنظران إلى الهاتف في منزلهما، وبرج خليفة خلف النافذة"
              sizes="(min-width: 1024px) 50vw, 100vw"
              priority
              className="absolute inset-0 size-full object-cover object-[50%_30%] desk:object-[50%_43%] min-[1800px]:object-[50%_36%] min-[2200px]:object-[50%_30%]"
            />
          </div>
        </div>
        <div className="half-end pointer-events-none absolute inset-x-0 top-4 flex justify-end ps-5 md:ps-8 lg:top-auto lg:bottom-14 lg:ps-0">
          <p className="rounded-card bg-white/92 px-3 py-1.5 text-sm font-medium leading-normal">{hero.caption}</p>
        </div>
        <SavingsCard />
        <span data-seam className="pointer-events-none absolute -right-14 top-[40%] hidden size-28 text-iris opacity-0 lg:block">
          <StarMark className="size-28" />
        </span>
      </div>
    </section>
  );
}
