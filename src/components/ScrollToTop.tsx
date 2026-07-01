import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Scrolls to the top of the page on every route change (except in-page anchors). */
export function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname, hash]);
  return null;
}
