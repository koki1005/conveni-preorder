import { useEffect, useState, useCallback } from "react";

const ROUTE_EVENT = "app:route-change";

export function navigate(to: string) {
  if (typeof window === "undefined") return;
  if (window.location.pathname === to) return;
  window.history.pushState({}, "", to);
  window.dispatchEvent(new Event(ROUTE_EVENT));
}

export function useRoute() {
  const [path, setPath] = useState<string>(
    typeof window === "undefined" ? "/" : window.location.pathname,
  );

  useEffect(() => {
    const sync = () => setPath(window.location.pathname);
    window.addEventListener("popstate", sync);
    window.addEventListener(ROUTE_EVENT, sync);
    return () => {
      window.removeEventListener("popstate", sync);
      window.removeEventListener(ROUTE_EVENT, sync);
    };
  }, []);

  const go = useCallback((to: string) => navigate(to), []);

  return { path, navigate: go };
}
