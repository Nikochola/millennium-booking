import { useEffect, useState } from "react";

export function useRoute() {
  const [path, setPath] = useState(() => window.location.pathname);

  useEffect(() => {
    function onPop() {
      setPath(window.location.pathname);
    }
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  function navigate(next) {
    if (next === path) return;
    window.history.pushState({}, "", next);
    setPath(next);
  }

  function replace(next) {
    window.history.replaceState({}, "", next);
    setPath(next);
  }

  return { path, navigate, replace };
}
