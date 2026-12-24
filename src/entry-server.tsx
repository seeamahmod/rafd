import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import { App } from "./App";
import { schemaFor } from "./data/schema";
import { notFound as notFoundMeta, pages as pageList, site } from "./data/seo";
import { SmoothScroll } from "./lib/motion";
import { preloadAll } from "./routes";

export { site };
export const notFound = notFoundMeta;
export const pages = pageList.map((page) => ({ ...page, jsonLd: schemaFor(page.path) }));

await preloadAll();

export const render = (url: string) =>
  renderToString(
    <StrictMode>
      <SmoothScroll>
        <StaticRouter location={url}>
          <App />
        </StaticRouter>
      </SmoothScroll>
    </StrictMode>,
  );
