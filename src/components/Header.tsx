import { useEffect, useRef, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { mainNav, menuExtra } from "../data/site";
import { useLenis } from "../lib/motion";
import { Button } from "./Button";
import { MenuOutline18, XmarkOutline18 } from "./icons";
import { Logo } from "./Logo";

/** Transparent at the top of the page, hidden while reading down, solid white when scrolling back up. */
function useHeaderState() {
  const [state, setState] = useState<"top" | "hidden" | "solid">("top");
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (y < 80) setState("top");
      else if (Math.abs(y - last) > 4) setState(y > last ? "hidden" : "solid");
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return state;
}

export function Header({ backdrop }: { backdrop?: "photo" | "night" }) {
  const state = useHeaderState();
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const close = () => {
    setOpen(false);
    opener.current?.focus();
  };
  const top = state === "top";
  const onImage = top && Boolean(backdrop);
  const onNight = top && backdrop === "night";

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-[translate,background-color,box-shadow] duration-500 ease-out-soft focus-within:translate-y-0 ${
          state === "hidden" ? "-translate-y-full" : ""
        } ${state === "solid" ? "bg-white shadow-[0_1px_0_var(--color-line)]" : ""}`}
      >
        <div className={`wrap flex items-center justify-between transition-[padding] duration-500 ${state === "solid" ? "py-3" : "py-4 lg:py-7"}`}>
          <div className="flex items-center gap-5 desk:gap-12">
            <Logo onDark={onNight} />
            <nav aria-label="القائمة الرئيسية" className={`hidden lg:block ${onNight ? "text-white" : ""}`}>
              <ul className="flex gap-5 desk:gap-8">
                {mainNav.map((l) => (
                  <li key={l.to}>
                    <NavLink
                      to={l.to}
                      className="relative block py-2.5 font-medium leading-normal after:absolute after:inset-x-0 after:bottom-1.5 after:h-0.5 after:origin-right after:scale-x-0 after:bg-current after:transition-transform after:duration-500 after:ease-out-soft hover:after:scale-x-100 aria-[current=page]:after:scale-x-100"
                    >
                      {l.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
          <div className="hidden gap-2 lg:flex">
            <Button to="/login" tone={onImage ? "ghost" : "outline"} arrow={false}>
              تسجيل الدخول
            </Button>
            <Button to="/open-account" tone={onImage ? "light" : "primary"}>
              افتح حساباً
            </Button>
          </div>
          <button
            ref={opener}
            type="button"
            aria-label="افتح القائمة"
            aria-expanded={open}
            onClick={() => setOpen(true)}
            className={`grid size-11 place-items-center rounded-card lg:hidden ${onNight ? "bg-white text-ink" : "bg-ink text-white"}`}
          >
            <MenuOutline18 className="size-5" />
          </button>
        </div>
      </header>
      {open && <Menu onClose={close} />}
    </>
  );
}

function Menu({ onClose }: { onClose: () => void }) {
  const panel = useRef<HTMLDivElement>(null);
  const lenis = useLenis();

  useEffect(() => {
    const root = panel.current!;
    const focusable = () => Array.from(root.querySelectorAll<HTMLElement>("a, button"));
    focusable()[0]?.focus();
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") return onClose();
      if (e.key !== "Tab") return;
      const items = focusable();
      const edge = e.shiftKey ? items[0] : items[items.length - 1];
      if (document.activeElement !== edge) return;
      e.preventDefault();
      (e.shiftKey ? items[items.length - 1] : items[0]).focus();
    };
    // The menu exists only below the desktop navigation.
    const wide = window.matchMedia("(min-width: 1024px)");
    wide.addEventListener("change", onClose);
    document.addEventListener("keydown", onKey);
    return () => {
      wide.removeEventListener("change", onClose);
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      lenis?.start();
    };
    // onClose only touches state and a ref, so the first one stays valid.
  }, [lenis]);

  return (
    <div ref={panel} role="dialog" aria-modal="true" aria-label="القائمة" data-lenis-prevent className="on-dark menu-open fixed inset-0 z-50 flex flex-col overflow-y-auto overscroll-contain bg-night text-white">
      <div className="wrap flex shrink-0 items-center justify-between py-4">
        <Logo onDark />
        <button type="button" aria-label="أغلق القائمة" onClick={onClose} className="grid size-11 place-items-center rounded-card bg-white text-ink">
          <XmarkOutline18 className="size-5" />
        </button>
      </div>
      <nav aria-label="قائمة الجوال" className="wrap flex grow flex-col py-6">
        <ul>
          {mainNav.map((l) => (
            <li key={l.to} className="border-b border-white/15">
              <Link to={l.to} onClick={onClose} className="block py-4 font-display text-[28px] font-semibold leading-[1.3]">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <ul className="mt-6 grid grid-cols-2 gap-x-4">
          {menuExtra.map((l) => (
            <li key={l.to}>
              <Link to={l.to} onClick={onClose} className="block py-2.5 leading-normal text-haze">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-auto grid gap-2 pt-8 min-[480px]:grid-cols-2">
          <Button to="/open-account" tone="light" onNavigate={onClose}>
            افتح حساباً
          </Button>
          <Button to="/login" tone="ghost" arrow={false} onNavigate={onClose} className="border border-white/30">
            تسجيل الدخول
          </Button>
        </div>
      </nav>
    </div>
  );
}
