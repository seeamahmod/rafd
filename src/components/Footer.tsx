import { Link } from "react-router-dom";
import { footerColumns, footerMore, legal, socials } from "../data/site";
import { InstagramGlyph32, LinkedinGlyph32, YoutubeGlyph32 } from "./icons";
import { Photo } from "./Img";
import { Khatam } from "./Khatam";
import { Logo } from "./Logo";
import { PhoneForm } from "./PhoneForm";

const socialIcons = { instagram: InstagramGlyph32, linkedin: LinkedinGlyph32, youtube: YoutubeGlyph32 };

function ClosingInvitation() {
  return (
    <section aria-labelledby="cta-title" className="wrap relative">
      <div className="flex flex-col gap-12 lg:flex-row lg:items-end lg:justify-between">
        <div className="relative z-10 lg:max-w-[560px] desk:max-w-[700px]">
          <h2 id="cta-title" data-split className="type-cta max-w-[600px]">
            افتح حسابك الحلال في 8 دقائق
          </h2>
          <PhoneForm action="أرسل لي رابط التطبيق" tone="light" className="mt-8 max-w-[560px] lg:mt-10" />
        </div>
        <div className="relative lg:shrink-0">
          <Khatam className="absolute -right-24 top-1/2 size-[520px] -translate-y-1/2 text-white/10 lg:-right-[300px] lg:size-[640px]" />
          <Photo
            name="khalid-promenade"
            alt="شاب يبتسم وهو ينظر إلى هاتفه على ممشى دبي عند الغروب"
            speed={0.9}
            sizes="(min-width: 1024px) 360px, 100vw"
            position="object-[50%_35%]"
            className="aspect-[4/5] w-full sm:aspect-[3/2] lg:aspect-auto lg:h-[440px] lg:w-[360px]"
          />
        </div>
      </div>
      <hr className="mt-16 border-t-2 border-white/20 lg:mt-24" />
    </section>
  );
}

export function Footer({ cta }: { cta: boolean }) {
  return (
    <footer data-section="08" className={`on-dark overflow-x-clip bg-night pb-12 text-white ${cta ? "pt-18 md:pt-24 lg:pt-[120px]" : "pt-18 lg:pt-24"}`}>
      {cta && <ClosingInvitation />}
      <div className={`wrap flex flex-col gap-12 lg:flex-row lg:justify-between ${cta ? "mt-16 lg:mt-24" : ""}`}>
        <div className="max-w-[340px]">
          <Logo onDark />
          <p className="mt-3.5 text-haze">مصرفية إسلامية رقمية للعائلات في دولة الإمارات العربية المتحدة.</p>
          <ul className="-ms-2.5 mt-2.5 flex">
            {socials.map(({ name, label, href }) => {
              const Icon = socialIcons[name];
              return (
                <li key={name}>
                  <a href={href} target="_blank" rel="noopener noreferrer" aria-label={`${label} (يفتح الصفحة العامة للمنصة)`} className="grid h-11 w-10 place-items-center transition-colors hover:text-haze">
                    <Icon className="size-5" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
        <nav aria-label="روابط التذييل" className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:gap-x-16">
          {footerColumns.map((col) => (
            <div key={col.title} className="lg:w-40">
              <h2 className="text-sm font-semibold leading-normal text-haze">{col.title}</h2>
              <ul className="mt-1.5">
                {col.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="inline-block py-1.5 font-medium leading-normal transition-colors hover:text-haze">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
      </div>
      <div className="wrap mt-14 text-sm leading-relaxed text-haze lg:mt-[84px]">
        <ul className="mb-4 flex flex-wrap gap-x-6 gap-y-1">
          {footerMore.map((l) => (
            <li key={l.to}>
              <Link to={l.to} className="inline-block py-1.5 transition-colors hover:text-white">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <p>{legal.copyright}</p>
        <p className="mt-2">
          {legal.concept} <bdi dir="ltr">{legal.credit}</bdi>.
        </p>
      </div>
    </footer>
  );
}
