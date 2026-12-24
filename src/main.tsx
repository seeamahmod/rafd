import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { App } from "./App";
import { SmoothScroll } from "./lib/motion";
import { preloadPath } from "./routes";
import "./styles.css";

if ("scrollRestoration" in history) history.scrollRestoration = "manual";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <SmoothScroll>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </SmoothScroll>
  </StrictMode>
);

// Built pages arrive with their HTML already rendered; the dev server starts empty.
preloadPath(window.location.pathname).then(() => {
  if (root.firstElementChild) hydrateRoot(root, app);
  else createRoot(root).render(app);
});
