import { use, type ComponentType } from "react";
import { matchPath } from "react-router-dom";

type PageModule = { default: ComponentType };
type PageRoute = { path: string; load: () => Promise<PageModule> };

export const routes: PageRoute[] = [
  { path: "/", load: () => import("./pages/Home") },
  { path: "/accounts", load: () => import("./pages/Accounts") },
  { path: "/savings", load: () => import("./pages/Savings") },
  { path: "/hajj-umrah-savings", load: () => import("./pages/HajjSavings") },
  { path: "/home-finance", load: () => import("./pages/HomeFinance") },
  { path: "/zakat", load: () => import("./pages/Zakat") },
  { path: "/products", load: () => import("./pages/Products") },
  { path: "/car-finance", load: () => import("./pages/CarFinance") },
  { path: "/education-savings", load: () => import("./pages/EducationSavings") },
  { path: "/family-takaful", load: () => import("./pages/FamilyTakaful") },
  { path: "/family-sadaqah", load: () => import("./pages/FamilySadaqah") },
  { path: "/plans", load: () => import("./pages/Plans") },
  { path: "/sharia-board", load: () => import("./pages/ShariaBoard") },
  { path: "/stories", load: () => import("./pages/Stories") },
  { path: "/stories/:slug", load: () => import("./pages/Story") },
  { path: "/guides", load: () => import("./pages/Guides") },
  { path: "/guides/:slug", load: () => import("./pages/Guide") },
  { path: "/help", load: () => import("./pages/Help") },
  { path: "/about", load: () => import("./pages/About") },
  { path: "/contact", load: () => import("./pages/Contact") },
  { path: "/careers", load: () => import("./pages/Careers") },
  { path: "/security", load: () => import("./pages/Security") },
  { path: "/open-account", load: () => import("./pages/OpenAccount") },
  { path: "/login", load: () => import("./pages/Login") },
  { path: "/complaints", load: () => import("./pages/Complaints") },
  { path: "/privacy", load: () => import("./pages/Privacy") },
  { path: "/terms", load: () => import("./pages/Terms") },
  { path: "*", load: () => import("./pages/NotFound") },
];

const ready = new Map<string, ComponentType>();
const pending = new Map<string, Promise<ComponentType>>();

function load(route: PageRoute) {
  let promise = pending.get(route.path);
  if (!promise) {
    promise = route.load().then((module) => {
      ready.set(route.path, module.default);
      return module.default;
    });
    pending.set(route.path, promise);
  }
  return promise;
}

/** Loads the code of one page before hydration, so the first render matches the server HTML. */
export const preloadPath = (pathname: string) => load(routes.find((r) => matchPath(r.path, pathname)) ?? routes[routes.length - 1]);

/** Used by the build, which renders every page. */
export const preloadAll = () => Promise.all(routes.map(load));

/** Suspends while the code loads. The boundary sits around the whole app, so the old page stays until the new one is ready. */
export function RoutePage({ route }: { route: PageRoute }) {
  const Page = ready.get(route.path) ?? use(load(route));
  return <Page />;
}
