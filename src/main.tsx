import { StrictMode, useState, useEffect } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { MotionConfig } from "framer-motion";
import "./index.css";
import LandingPage from "./LandingPage";
import DecisionFlow from "./DecisionFlow";
import Collaborator from "./Collaborator";
import Notification from "./Notification";
import UserManagement from "./UserManagement";
import Studios from "./Studios";
import BuildingWithAI from "./BuildingWithAI";
import ClaudeCli from "./ClaudeCli";
import Bolt from "./Bolt";
import Lovable from "./Lovable";
import ClaudeDesktop from "./ClaudeDesktop";
import Scavvy from "./Scavvy";

/** Each case study answers to its own slug, in the path, query or hash. */
const PAGES = [
  { slug: "decision-flow", page: <DecisionFlow /> },
  { slug: "collaborator", page: <Collaborator /> },
  { slug: "notification", page: <Notification /> },
  { slug: "user-management", page: <UserManagement /> },
  { slug: "studios", page: <Studios /> },
  { slug: "building-with-ai", page: <BuildingWithAI /> },
  { slug: "claude-cli", page: <ClaudeCli /> },
  { slug: "bolt", page: <Bolt /> },
  { slug: "lovable", page: <Lovable /> },
  { slug: "claude-desktop", page: <ClaudeDesktop /> },
  { slug: "scavvy", page: <Scavvy /> },
];

function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname);
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const { search, hash } = window.location;
  const match = PAGES.find(
    ({ slug }) => pathname.includes(slug) || search.includes(`page=${slug}`) || hash.includes(slug)
  );

  return match ? match.page : <LandingPage />;
}

// Always open at the top of the page. Browsers restore the previous scroll
// offset on reload, which on a page this tall drops you into the middle of a
// section. The prerendered pages do the same thing with an inline script; this
// covers the dev server and the client build, which have no such script.
try {
  history.scrollRestoration = "manual";
} catch {
  /* not supported; the resets below still apply */
}
const scrollToTop = () => window.scrollTo({ top: 0, left: 0, behavior: "instant" });
scrollToTop();

// Images finishing late can shift the layout and pull the page down with them,
// so reset once more on load — but not if the visitor has already gone
// somewhere themselves in the meantime.
let moved = false;
const markMoved = () => {
  moved = true;
};
window.addEventListener("wheel", markMoved, { once: true, passive: true });
window.addEventListener("touchstart", markMoved, { once: true, passive: true });
window.addEventListener("keydown", markMoved, { once: true });
window.addEventListener("click", markMoved, { once: true });
window.addEventListener("load", () => {
  if (!moved) scrollToTop();
});

const root = document.getElementById("root")!;

/**
 * `reducedMotion="user"` is set once here rather than per animation: it drops
 * the transform and layout animations for anyone who has asked for less
 * motion, while leaving opacity crossfades alone.
 */
const app = (
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <App />
    </MotionConfig>
  </StrictMode>
);

// A prerendered page arrives with its markup already in place and only needs
// React attached to it; the dev server and the plain client build hand over an
// empty root, which has to be rendered from scratch.
if (root.hasChildNodes()) {
  hydrateRoot(root, app);
} else {
  createRoot(root).render(app);
}
