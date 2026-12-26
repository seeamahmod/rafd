# Rafd

Arabic, right-to-left website for Rafd (رفد), a concept digital Islamic family bank in the UAE, built from the Rafd Figma design. Rafd is not a real bank and is not licensed by the Central Bank of the UAE.

**Stack:** React 19 · TypeScript · Vite · Tailwind CSS v4 · GSAP (ScrollTrigger + SplitText) · Lenis smooth scroll · React Router · Nucleo icons

## Motion

- The hero opens from its centre line behind an eight-point star
- November's profit drops as a coin into the family goal, and the bar and balance take it in
- An eight-point star pattern draws itself and turns slowly with scroll
- Section rules are drawn from right to left with a small star at their tip
- Headings rise line by line. Arabic words are never split into letters
- When `prefers-reduced-motion` is set, all of this is turned off

## Pages

`/` · `/accounts` · `/savings` · `/hajj-umrah-savings` · `/home-finance` · `/products` · `/car-finance` · `/education-savings` · `/family-takaful` · `/family-sadaqah` · `/zakat` · `/plans` · `/sharia-board` · `/stories` · `/stories/:slug` · `/guides` · `/guides/:slug` · `/help` · `/about` · `/contact` · `/careers` · `/security` · `/open-account` · `/login` · `/complaints` · `/privacy` · `/terms`

There are eight family products, eight customer stories and eight guides. Products and stories sit in swipeable rows on the home page.

Every page is pre-rendered to static HTML. Calculators run in the browser and forms are demos: nothing is sent or stored.

The zakat calculator takes 2.5% of zakatable wealth minus debts due once it reaches the nisab of 85 g of gold. The gold price is an editable default (AED 316 per gram), not a live price.

## Scripts

```bash
npm install
npm run dev              # http://localhost:5173
npm run build            # type check, build and pre-render into dist
npm run optimize:images -- <folder>  # new originals to WebP in src/assets/img
```

## License

MIT © 2026 Seeam Ahmod
