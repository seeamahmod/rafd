import { Suspense, useEffect, useRef } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { metaFor } from "./data/seo";
import { headerBackdrop, pagesWithoutCta } from "./data/site";
import { useLenis, useScrollFx } from "./lib/motion";
import { RoutePage, routes } from "./routes";

/** Starts each page at the top, or at the anchor in the link. */
function useScrollRestoration(pathname: string, hash: string) {
  const lenis = useLenis();
  const first = useRef(true);
  useEffect(() => {
    const target = hash ? document.getElementById(decodeURIComponent(hash.slice(1))) : null;
    const top = target ? target.getBoundingClientRect().top + window.scrollY - 100 : 0;
    if (first.current && !hash) {
      first.current = false;
      return;
    }
    first.current = false;
    if (lenis) lenis.scrollTo(top, { immediate: true, force: true });
    else window.scrollTo(0, top);
  }, [pathname, hash, lenis]);
}

function Site() {
  const { pathname, hash } = useLocation();
  const page = useRef<HTMLDivElement>(null);
  const meta = metaFor(pathname);

  useScrollRestoration(pathname, hash);
  useScrollFx(page, pathname);
  useEffect(() => {
    document.title = meta.title;
  }, [meta]);

  return (
    <>
      <a href="#main" className="fixed right-4 top-4 z-60 -translate-y-24 rounded-card bg-ink px-5 py-3 font-semibold text-white focus:translate-y-0">
        انتقل إلى المحتوى
      </a>
      <Header key={`header-${pathname}`} backdrop={headerBackdrop[meta.path]} />
      <div ref={page} key={pathname}>
        <main id="main" className={meta.path === "/" ? undefined : "inner"}>
          <Routes>
            {routes.map((route) => (
              <Route key={route.path} path={route.path} element={<RoutePage route={route} />} />
            ))}
          </Routes>
        </main>
        <Footer cta={!pagesWithoutCta.includes(meta.path)} />
      </div>
    </>
  );
}

export const App = () => (
  <Suspense>
    <Site />
  </Suspense>
);
