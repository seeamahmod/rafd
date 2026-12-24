import { useRef } from "react";
import { PlusOutline18 } from "../components/icons";
import { savingsCard as data } from "../data/home";
import { formatNumber } from "../lib/format";
import { gsap, useTimeline } from "../lib/motion";

const percent = (data.saved / data.goal) * 100;

/** Floating card. This month's profit drops as a coin into the family goal, and the bar and balance take it in. */
export function SavingsCard() {
  const ref = useRef<HTMLDivElement>(null);

  useTimeline(ref, (el) => {
    const q = <T extends Element>(name: string) => el.querySelector<T>(`[data-card="${name}"]`)!;
    const balance = q<HTMLElement>("balance");
    const saved = q<HTMLElement>("saved");
    const coin = q<HTMLElement>("coin");
    const bar = q<HTMLElement>("bar");
    const icon = q<HTMLElement>("icon");
    const before = (data.saved - data.profit) / data.saved;
    const amounts = { balance: data.balance - data.profit, saved: data.saved - data.profit };
    const write = () => {
      balance.textContent = formatNumber(amounts.balance);
      saved.textContent = formatNumber(amounts.saved);
    };
    write();

    // Offsets ignore transforms, so the path holds while the card drifts.
    const box = (node: HTMLElement) => {
      let [x, y] = [0, 0];
      for (let n: HTMLElement | null = node; n && n !== el; n = n.offsetParent as HTMLElement | null) {
        x += n.offsetLeft;
        y += n.offsetTop;
      }
      return { x, y, w: node.offsetWidth, h: node.offsetHeight };
    };
    const from = box(icon);
    const track = box(bar.parentElement!);
    const end = track.x + track.w * (1 - percent / 100);
    gsap.set(coin, { left: from.x + from.w / 2 - 8, top: from.y + from.h / 2 - 8 });

    gsap
      .timeline({ delay: 0.7 })
      .from(el, { opacity: 0, duration: 0.8, ease: "power2.out" }, 0)
      .from(q("inner"), { y: 40, duration: 1.2 }, 0)
      .fromTo(bar, { scaleX: 0 }, { scaleX: before * 0.94, transformOrigin: "right center", duration: 1, ease: "power3.out" }, 0.4)
      .fromTo(icon, { rotate: 0 }, { rotate: 90, duration: 0.7, ease: "back.out(2)" }, 1)
      .fromTo(coin, { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.25, ease: "none" }, 1.1)
      .to(coin, { x: end - from.x - from.w / 2 + 6, duration: 0.9, ease: "power1.inOut" }, 1.2)
      .to(coin, { y: track.y + track.h / 2 - from.y - from.h / 2, duration: 0.9, ease: "bounce.out" }, 1.2)
      .to(coin, { opacity: 0, scale: 0.4, duration: 0.3, ease: "none" }, 2)
      .to(bar, { scaleX: 1, duration: 0.7, ease: "back.out(2.4)" }, 2)
      .to(amounts, { balance: data.balance, saved: data.saved, duration: 0.9, ease: "power2.out", onUpdate: write }, 2);
  });

  return (
    <div
      ref={ref}
      data-parallax="1.12"
      className="relative mx-auto -mt-32 mb-12 w-[320px] max-w-[calc(100%-40px)] lg:absolute lg:-right-14 lg:bottom-14 lg:m-0"
    >
      <div data-card="inner" className="relative rounded-card bg-white p-6 shadow-[0_24px_56px_rgb(14_18_48/0.22)]">
        <p className="text-sm font-medium leading-normal text-slate">حساب التوفير بالمضاربة</p>
        <p className="mt-1 font-display text-4xl font-semibold leading-[1.2]">
          <span data-card="balance">{formatNumber(data.balance)}</span> د.إ
        </p>
        <div className="mt-4.5 flex items-center gap-3 rounded-card bg-mist p-3">
          <span data-card="icon" className="grid size-9 shrink-0 place-items-center rounded-card bg-iris text-white">
            <PlusOutline18 className="size-4.5" />
          </span>
          <div className="grow leading-normal">
            <p className="text-sm font-semibold leading-normal">أرباح نوفمبر</p>
            <p className="text-xs leading-normal text-slate">وُزّعت اليوم</p>
          </div>
          <p className="text-sm font-semibold leading-normal text-profit">
            <bdi dir="ltr">+{data.profit}</bdi> د.إ
          </p>
        </div>
        <div className="mt-4.5 flex justify-between text-sm leading-normal">
          <p className="font-medium leading-normal">هدف العمرة 2027</p>
          <p className="leading-normal text-slate">
            <span data-card="saved">{formatNumber(data.saved)}</span> من {formatNumber(data.goal)}
          </p>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-card bg-mist">
          <div data-card="bar" className="h-full rounded-card bg-iris" style={{ width: `${percent}%` }} />
        </div>
        <span data-card="coin" aria-hidden="true" className="absolute size-4 rounded-full border-2 border-white bg-iris opacity-0 shadow" />
      </div>
    </div>
  );
}
