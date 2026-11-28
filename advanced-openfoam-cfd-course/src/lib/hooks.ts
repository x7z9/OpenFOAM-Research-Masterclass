import { useCallback, useEffect, useState } from "react";

export function useRoute() {
  const read = () => {
    const h = window.location.hash.replace(/^#\/?/, "");
    return h.split("/").filter(Boolean);
  };
  const [parts, setParts] = useState<string[]>(read());
  useEffect(() => {
    const on = () => {
      setParts(read());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return parts;
}

export function useLocalState<T>(key: string, init: T): [T, (v: T | ((p: T) => T)) => void] {
  const [val, setVal] = useState<T>(() => {
    try {
      const s = localStorage.getItem(key);
      return s ? { ...(typeof init === "object" && init !== null ? init : {}), ...JSON.parse(s) } : init;
    } catch {
      return init;
    }
  });
  const set = useCallback(
    (v: T | ((p: T) => T)) => {
      setVal((prev) => {
        const nv = typeof v === "function" ? (v as (p: T) => T)(prev) : v;
        try {
          localStorage.setItem(key, JSON.stringify(nv));
        } catch {
          /* ignore */
        }
        return nv;
      });
    },
    [key],
  );
  return [val, set];
}

export function download(name: string, content: string | Blob, type = "text/plain") {
  const blob = content instanceof Blob ? content : new Blob([content], { type });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
