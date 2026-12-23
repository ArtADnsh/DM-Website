import { useEffect, useRef, useState } from "react";
import { getScrollBehavior } from "../utils/motion";

interface BrowserLocation {
  pathname: string;
  hash: string;
}

function normalizePath(pathname: string) {
  return pathname.replace(/\/+$/, "") || "/";
}

function getLocation(): BrowserLocation {
  return {
    pathname: normalizePath(window.location.pathname),
    hash: window.location.hash,
  };
}

export function useLocation() {
  const [location, setLocation] = useState(getLocation);

  useEffect(() => {
    const handlePopState = () => setLocation(getLocation());

    window.addEventListener("popstate", handlePopState);

    return () => {
      window.removeEventListener("popstate", handlePopState);
    };
  }, []);

  useEffect(() => {
    const handleInternalNavigation = (event: MouseEvent) => {
      const link =
        event.target instanceof Element
          ? event.target.closest<HTMLAnchorElement>("a[data-internal-link]")
          : null;

      if (
        !link ||
        link.hasAttribute("download") ||
        (link.target && link.target !== "_self") ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const url = new URL(link.href, window.location.origin);

      if (url.origin !== window.location.origin) {
        return;
      }

      event.preventDefault();

      const destination = `${url.pathname}${url.search}${url.hash}`;
      const current =
        `${window.location.pathname}` +
        `${window.location.search}` +
        `${window.location.hash}`;

      if (destination !== current) {
        window.history.pushState({}, "", destination);
      }

      // A new object also triggers scrolling when the URL hasn't changed.
      setLocation(getLocation());
    };

    document.addEventListener("click", handleInternalNavigation);

    return () => {
      document.removeEventListener("click", handleInternalNavigation);
    };
  }, []);

  const isFirstRender = useRef(true);

  useEffect(() => {
    // Keep the browser's own scroll restoration on reload.
    if (isFirstRender.current) {
      isFirstRender.current = false;
      if (!location.hash) return;
    }

    const { hash } = location;
    let targetId = hash.slice(1);

    try {
      targetId = decodeURIComponent(targetId);
    } catch {
      // Keep malformed hashes literal.
    }

    const target = hash ? document.getElementById(targetId) : null;

    if (target) {
      target.scrollIntoView({ behavior: getScrollBehavior() });
    } else {
      // A new page should start at the top immediately, not scroll up through it.
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [location]);

  return location;
}
