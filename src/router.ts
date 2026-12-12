import { useEffect, useState } from "react";

// Tiny hash router so the site works on GitHub Pages without server rewrites.
// "#/work/<slug>" opens a case study; any other hash is an in-page anchor.
export type Route = { name: "home"; anchor?: string } | { name: "work"; slug: string };

function parse(): Route {
  const h = window.location.hash;
  const m = h.match(/^#\/work\/([\w-]+)/);
  if (m) return { name: "work", slug: m[1] };
  return { name: "home", anchor: h.startsWith("#") && !h.startsWith("#/") ? h.slice(1) : undefined };
}

export function useRoute() {
  const [route, setRoute] = useState<Route>(parse);
  useEffect(() => {
    const on = () => setRoute(parse());
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return route;
}

export const workHref = (slug: string) => `#/work/${slug}`;

/** Scroll to a section on the home page, navigating back home first if needed. */
export function goToSection(id: string) {
  if (window.location.hash.startsWith("#/")) {
    window.location.hash = id;
    return;
  }
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    history.replaceState(null, "", `#${id}`);
  }
}
